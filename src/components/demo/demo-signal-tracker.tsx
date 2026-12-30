"use client";

import React, { useEffect, useRef } from "react";
import {
  DEMO_SIGNAL_MAX_SEQ,
  DEMO_SIGNAL_MAX_VISIBLE_MS,
  DEMO_SIGNAL_PROGRESS_INTERVAL_MS,
  DEMO_SIGNAL_WALL_LIMIT_MS,
  isDemoPreviewSearchParams,
  isDemoSignalSectionId,
  isValidDemoSignalToken,
  type DemoOpenSignal,
  type DemoProgressSignal,
  type DemoSignalDevice,
  type DemoSignalPayload,
  type DemoSignalSectionId,
  type DemoSignalTapTarget,
  type DemoTapSignal,
} from "@/lib/demo-signals";

export interface DemoSignalTrackerProps {
  token: string;
  isPreview?: boolean;
  children: React.ReactNode;
}

const OPEN_RETRY_DELAYS_MS = [2_000, 5_000] as const;

function generateUuidV4(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  const bytes = new Uint8Array(16);
  if (typeof crypto !== "undefined" && typeof crypto.getRandomValues === "function") {
    crypto.getRandomValues(bytes);
  } else {
    for (let i = 0; i < bytes.length; i += 1) {
      bytes[i] = Math.floor(Math.random() * 256);
    }
  }
  bytes[6] = ((bytes[6] ?? 0) & 0x0f) | 0x40;
  bytes[8] = ((bytes[8] ?? 0) & 0x3f) | 0x80;
  const hex = Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
}

function detectDevice(): DemoSignalDevice {
  if (typeof window !== "undefined" && typeof window.matchMedia === "function") {
    try {
      if (window.matchMedia("(pointer: coarse)").matches) {
        return "phone";
      }
    } catch {
      // Fallback to computer
    }
  }
  return "computer";
}

function isDocumentVisible(): boolean {
  if (typeof document === "undefined") {
    return false;
  }
  const docWithPrerender = document as Document & { prerendering?: boolean };
  if (docWithPrerender.prerendering) {
    return false;
  }
  return document.visibilityState === "visible";
}

function computeScrollPct(): number {
  if (typeof window === "undefined" || typeof document === "undefined") {
    return 0;
  }
  const docEl = document.documentElement;
  const scrollHeight = Math.max(docEl.scrollHeight, document.body?.scrollHeight ?? 0);
  const viewportHeight = window.innerHeight || docEl.clientHeight || 0;
  const scrollableDistance = scrollHeight - viewportHeight;
  if (scrollableDistance <= 0) {
    return 100;
  }
  const scrollOffset = Math.max(0, window.scrollY || window.pageYOffset || docEl.scrollTop || 0);
  return Math.min(100, Math.max(0, Math.floor((100 * scrollOffset) / scrollableDistance)));
}

export function resolveTapTargetFromElement(
  target: EventTarget | null
): DemoSignalTapTarget | null {
  if (!target || !(target instanceof Element)) {
    return null;
  }

  const explicitEl = target.closest("[data-demo-signal-tap]");
  if (explicitEl) {
    const raw = explicitEl.getAttribute("data-demo-signal-tap");
    if (raw === "publish" || raw === "call" || raw === "whatsapp") {
      return raw;
    }
  }

  const anchor = target.closest("a[href]");
  if (!anchor) {
    return null;
  }

  const href = (anchor.getAttribute("href") ?? "").trim().toLowerCase();
  if (href.startsWith("tel:")) {
    return "call";
  }
  if (href.startsWith("https://wa.me/") || href.startsWith("https://api.whatsapp.com/")) {
    return "whatsapp";
  }

  return null;
}

class DemoSignalController {
  readonly token: string;
  private container: HTMLElement | null = null;
  private mounted = false;
  private started = false;
  private stopped = false;

  private viewId: string | null = null;
  private openPayload: DemoOpenSignal | null = null;
  private openState: "idle" | "sending" | "confirmed" = "idle";
  private openRetryAttempt = 0;
  private openRetryTimer: ReturnType<typeof setTimeout> | null = null;

  private nextSeq = 1;
  private startedAtWallMs = 0;
  private accumulatedVisibleMs = 0;
  private visibleSinceMs: number | null = null;
  private lastTimerCheckpointVisibleMs = 0;
  private maxScrollPct = 0;
  private readonly seenSections = new Set<DemoSignalSectionId>();

  private lastSentProgress: {
    visibleMs: number;
    scrollPct: number;
    sectionsCount: number;
  } | null = null;

  private pendingTaps: DemoSignalTapTarget[] = [];
  private hasPendingProgress = false;

  private progressTimer: ReturnType<typeof setTimeout> | null = null;
  private wallCutoffTimer: ReturnType<typeof setTimeout> | null = null;
  private intersectionObserver: IntersectionObserver | null = null;

  constructor(token: string) {
    this.token = token;
  }

  attach(container: HTMLElement): void {
    this.container = container;
    if (this.stopped) {
      return;
    }

    if (!this.mounted) {
      this.mounted = true;
      document.addEventListener("visibilitychange", this.handleVisibilityChange);
      document.addEventListener("prerenderingchange", this.handleVisibilityChange);
      window.addEventListener("pagehide", this.handlePageHide);
      window.addEventListener("pageshow", this.handlePageShow);
      window.addEventListener("scroll", this.handleScrollOrResize, { passive: true });
      window.addEventListener("resize", this.handleScrollOrResize, { passive: true });
    }

    this.setupSectionObserver();

    if (!this.started) {
      if (isDocumentVisible()) {
        this.startView();
      }
    } else if (isDocumentVisible()) {
      this.checkWallCutoff();
      if (!this.stopped) {
        this.sampleScroll();
        this.scanVisibleSections();
        this.resumeVisibleTimer();
      }
    }
  }

  detach(): void {
    if (this.intersectionObserver) {
      this.intersectionObserver.disconnect();
      this.intersectionObserver = null;
    }
    this.container = null;
    if (this.mounted) {
      this.mounted = false;
      document.removeEventListener("visibilitychange", this.handleVisibilityChange);
      document.removeEventListener("prerenderingchange", this.handleVisibilityChange);
      window.removeEventListener("pagehide", this.handlePageHide);
      window.removeEventListener("pageshow", this.handlePageShow);
      window.removeEventListener("scroll", this.handleScrollOrResize);
      window.removeEventListener("resize", this.handleScrollOrResize);
    }
    this.clearTimers();
  }

  destroy(): void {
    this.stopped = true;
    this.detach();
  }

  handleClick = (event: React.MouseEvent<HTMLDivElement>): void => {
    if (this.stopped) {
      return;
    }

    const tapTarget = resolveTapTargetFromElement(event.target);
    if (!tapTarget) {
      return;
    }

    if (!this.started) {
      if (!isDocumentVisible()) {
        return;
      }
      this.startView();
    }

    this.checkWallCutoff();
    if (this.stopped) {
      return;
    }

    if (this.openState !== "confirmed") {
      this.pendingTaps.push(tapTarget);
      if (this.openState === "idle") {
        this.sendOpen();
      }
      return;
    }

    this.sendTap(tapTarget);
  };

  private startView(): void {
    if (this.started || this.stopped) {
      return;
    }
    this.started = true;
    this.viewId = generateUuidV4();
    const device = detectDevice();
    this.openPayload = {
      viewId: this.viewId,
      seq: 0,
      type: "open",
      device,
    };

    const now = performance.now();
    this.startedAtWallMs = now;
    this.visibleSinceMs = now;
    this.accumulatedVisibleMs = 0;
    this.lastTimerCheckpointVisibleMs = 0;

    this.sampleScroll();
    this.scanVisibleSections();

    this.wallCutoffTimer = setTimeout(() => {
      this.stopTracking();
    }, DEMO_SIGNAL_WALL_LIMIT_MS);

    this.scheduleNextProgressTimer();
    this.sendOpen();
  }

  private stopTracking(): void {
    if (this.stopped) {
      return;
    }
    this.stopped = true;
    this.pauseVisibleTimer();
    this.pendingTaps = [];
    this.hasPendingProgress = false;
    this.detach();
  }

  private checkWallCutoff(): void {
    if (!this.started || this.stopped) {
      return;
    }
    if (performance.now() - this.startedAtWallMs >= DEMO_SIGNAL_WALL_LIMIT_MS) {
      this.stopTracking();
    }
  }

  private getVisibleMs(): number {
    const runningMs =
      this.visibleSinceMs !== null ? Math.max(0, performance.now() - this.visibleSinceMs) : 0;
    return Math.min(DEMO_SIGNAL_MAX_VISIBLE_MS, Math.floor(this.accumulatedVisibleMs + runningMs));
  }

  private pauseVisibleTimer(): void {
    if (this.visibleSinceMs !== null) {
      this.accumulatedVisibleMs += Math.max(0, performance.now() - this.visibleSinceMs);
      this.visibleSinceMs = null;
    }
    if (this.progressTimer !== null) {
      clearTimeout(this.progressTimer);
      this.progressTimer = null;
    }
  }

  private resumeVisibleTimer(): void {
    if (this.stopped || !this.started) {
      return;
    }
    if (this.visibleSinceMs === null) {
      this.visibleSinceMs = performance.now();
    }
    this.scheduleNextProgressTimer();
  }

  private scheduleNextProgressTimer(): void {
    if (this.stopped || !this.started || this.visibleSinceMs === null) {
      return;
    }
    if (this.progressTimer !== null) {
      clearTimeout(this.progressTimer);
      this.progressTimer = null;
    }
    const elapsedSinceCheckpoint = this.getVisibleMs() - this.lastTimerCheckpointVisibleMs;
    const delay = Math.max(1_000, DEMO_SIGNAL_PROGRESS_INTERVAL_MS - elapsedSinceCheckpoint);
    this.progressTimer = setTimeout(() => {
      this.progressTimer = null;
      this.checkWallCutoff();
      if (this.stopped || !isDocumentVisible()) {
        return;
      }
      this.sampleScroll();
      this.scanVisibleSections();
      this.lastTimerCheckpointVisibleMs = this.getVisibleMs();
      this.emitProgressIfChanged();
      if (!this.stopped) {
        this.scheduleNextProgressTimer();
      }
    }, delay);
  }

  private clearTimers(): void {
    if (this.progressTimer !== null) {
      clearTimeout(this.progressTimer);
      this.progressTimer = null;
    }
    if (this.wallCutoffTimer !== null) {
      clearTimeout(this.wallCutoffTimer);
      this.wallCutoffTimer = null;
    }
    if (this.openRetryTimer !== null) {
      clearTimeout(this.openRetryTimer);
      this.openRetryTimer = null;
    }
  }

  private sampleScroll(): void {
    if (!isDocumentVisible()) {
      return;
    }
    const current = computeScrollPct();
    if (current > this.maxScrollPct) {
      this.maxScrollPct = current;
    }
  }

  private setupSectionObserver(): void {
    if (this.intersectionObserver) {
      this.intersectionObserver.disconnect();
      this.intersectionObserver = null;
    }
    if (!this.container || typeof IntersectionObserver === "undefined") {
      return;
    }
    const elements = this.container.querySelectorAll("[data-demo-section]");
    if (elements.length === 0) {
      return;
    }

    this.intersectionObserver = new IntersectionObserver(
      (entries) => {
        if (this.stopped || !isDocumentVisible()) {
          return;
        }
        for (const entry of entries) {
          if (entry.isIntersecting || entry.intersectionRatio > 0) {
            const rawId = entry.target.getAttribute("data-demo-section");
            if (isDemoSignalSectionId(rawId)) {
              this.seenSections.add(rawId);
            }
          }
        }
      },
      { threshold: 0 }
    );

    elements.forEach((el) => {
      this.intersectionObserver?.observe(el);
    });
  }

  private scanVisibleSections(): void {
    if (!this.container || !isDocumentVisible()) {
      return;
    }
    const viewportHeight = window.innerHeight || document.documentElement.clientHeight || 0;
    const viewportWidth = window.innerWidth || document.documentElement.clientWidth || 0;
    if (viewportHeight <= 0 || viewportWidth <= 0) {
      return;
    }

    const elements = this.container.querySelectorAll("[data-demo-section]");
    elements.forEach((el) => {
      const rawId = el.getAttribute("data-demo-section");
      if (!isDemoSignalSectionId(rawId) || this.seenSections.has(rawId)) {
        return;
      }
      const rect = el.getBoundingClientRect();
      if (
        rect.width > 0 &&
        rect.height > 0 &&
        rect.bottom > 0 &&
        rect.top < viewportHeight &&
        rect.right > 0 &&
        rect.left < viewportWidth
      ) {
        this.seenSections.add(rawId);
      }
    });
  }

  private handleScrollOrResize = (): void => {
    if (this.stopped || !this.started) {
      return;
    }
    this.sampleScroll();
  };

  private handleVisibilityChange = (): void => {
    if (this.stopped) {
      return;
    }
    if (isDocumentVisible()) {
      if (!this.started) {
        this.startView();
        return;
      }
      this.checkWallCutoff();
      if (!this.stopped) {
        this.sampleScroll();
        this.scanVisibleSections();
        this.resumeVisibleTimer();
      }
      return;
    }

    if (this.started) {
      this.pauseVisibleTimer();
      this.checkWallCutoff();
      if (!this.stopped) {
        this.emitProgressIfChanged();
      }
    }
  };

  private handlePageHide = (): void => {
    if (this.stopped || !this.started) {
      return;
    }
    this.pauseVisibleTimer();
    this.checkWallCutoff();
    if (!this.stopped) {
      this.emitProgressIfChanged();
    }
  };

  private handlePageShow = (): void => {
    if (this.stopped) {
      return;
    }
    if (isDocumentVisible()) {
      if (!this.started) {
        this.startView();
        return;
      }
      this.checkWallCutoff();
      if (!this.stopped) {
        this.sampleScroll();
        this.scanVisibleSections();
        this.resumeVisibleTimer();
      }
    }
  };

  private allocateSeq(): number | null {
    if (this.nextSeq > DEMO_SIGNAL_MAX_SEQ) {
      this.stopTracking();
      return null;
    }
    const seq = this.nextSeq;
    this.nextSeq += 1;
    if (this.nextSeq > DEMO_SIGNAL_MAX_SEQ) {
      // Allow this final seq (119) to be sent; subsequent events will stop.
    }
    return seq;
  }

  private hasProgressChanged(visibleMs: number, scrollPct: number, sectionsCount: number): boolean {
    if (!this.lastSentProgress) {
      return visibleMs > 0 || scrollPct > 0 || sectionsCount > 0;
    }
    return (
      visibleMs > this.lastSentProgress.visibleMs ||
      scrollPct > this.lastSentProgress.scrollPct ||
      sectionsCount > this.lastSentProgress.sectionsCount
    );
  }

  private emitProgressIfChanged(): void {
    if (!this.started || this.stopped || !this.viewId) {
      return;
    }
    const visibleMs = this.getVisibleMs();
    const scrollPct = this.maxScrollPct;
    const sections = Array.from(this.seenSections);

    if (!this.hasProgressChanged(visibleMs, scrollPct, sections.length)) {
      return;
    }

    if (this.openState !== "confirmed") {
      this.hasPendingProgress = true;
      return;
    }

    const seq = this.allocateSeq();
    if (seq === null) {
      return;
    }

    this.lastSentProgress = {
      visibleMs,
      scrollPct,
      sectionsCount: sections.length,
    };

    const payload: DemoProgressSignal = {
      viewId: this.viewId,
      seq,
      type: "progress",
      visibleMs,
      scrollPct,
      sections,
    };

    void this.postSignal(payload);
  }

  private sendTap(target: DemoSignalTapTarget): void {
    if (!this.started || this.stopped || !this.viewId) {
      return;
    }
    const seq = this.allocateSeq();
    if (seq === null) {
      return;
    }
    const payload: DemoTapSignal = {
      viewId: this.viewId,
      seq,
      type: "tap",
      target,
    };
    void this.postSignal(payload);
  }

  private sendOpen(): void {
    if (!this.openPayload || this.stopped || this.openState === "confirmed") {
      return;
    }
    if (this.openState === "sending") {
      return;
    }
    this.openState = "sending";
    const exactPayload = this.openPayload;

    void this.postSignal(exactPayload).then((status) => {
      if (this.stopped) {
        return;
      }
      if (status === 204) {
        this.openState = "confirmed";
        this.flushPendingQueue();
        return;
      }

      this.openState = "idle";
      const retryDelay = OPEN_RETRY_DELAYS_MS[this.openRetryAttempt];
      if (retryDelay !== undefined) {
        this.openRetryAttempt += 1;
        this.openRetryTimer = setTimeout(() => {
          this.openRetryTimer = null;
          this.checkWallCutoff();
          if (!this.stopped && this.openState === "idle") {
            this.sendOpen();
          }
        }, retryDelay);
      }
    });
  }

  private flushPendingQueue(): void {
    if (this.stopped || this.openState !== "confirmed") {
      return;
    }
    const tapsToSend = this.pendingTaps;
    this.pendingTaps = [];
    for (const target of tapsToSend) {
      if (this.stopped) {
        return;
      }
      this.sendTap(target);
    }

    if (this.hasPendingProgress) {
      this.hasPendingProgress = false;
      this.emitProgressIfChanged();
    }
  }

  private async postSignal(payload: DemoSignalPayload): Promise<number | null> {
    try {
      const response = await fetch(`/api/demos/${encodeURIComponent(this.token)}/signals`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
        credentials: "omit",
        referrerPolicy: "no-referrer",
        keepalive: true,
      });
      return response.status;
    } catch {
      return null;
    }
  }
}

let activeController: DemoSignalController | null = null;

export function resetDemoSignalTrackerForTests(): void {
  if (activeController) {
    activeController.destroy();
    activeController = null;
  }
}

export function DemoSignalTracker({ token, isPreview = false, children }: DemoSignalTrackerProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const controllerRef = useRef<DemoSignalController | null>(null);

  const canTrack = !isPreview && isValidDemoSignalToken(token);

  useEffect(() => {
    if (!canTrack || typeof window === "undefined") {
      return;
    }

    // Belt-and-suspenders check against page query (never referrer, frame, or preview bar).
    try {
      const searchParams = new URLSearchParams(window.location.search);
      if (isDemoPreviewSearchParams(searchParams)) {
        return;
      }
    } catch {
      // Proceed if URLSearchParams fails in non-standard env
    }

    if (activeController && activeController.token !== token) {
      activeController.destroy();
      activeController = null;
    }
    if (!activeController) {
      activeController = new DemoSignalController(token);
    }

    const controller = activeController;
    controllerRef.current = controller;

    if (containerRef.current) {
      controller.attach(containerRef.current);
    }

    return () => {
      controller.detach();
    };
  }, [canTrack, token]);

  if (!canTrack) {
    return <>{children}</>;
  }

  return (
    <div
      ref={containerRef}
      onClick={(event) => {
        controllerRef.current?.handleClick(event);
      }}
    >
      {children}
    </div>
  );
}
