"use client";

import React, { useEffect, useRef } from "react";

export interface ReportPanelFrameBridgeProps {
  status: "ready" | "error";
  allowedOrigins: string[];
  children: React.ReactNode;
}

export interface GrowbReportFrameMessage {
  type: "growb-report";
  status: "ready" | "error";
  height: number;
}

function resolveTargetOrigin(allowedOrigins: string[]): string {
  if (typeof document !== "undefined" && document.referrer) {
    try {
      const refOrigin = new URL(document.referrer).origin;
      if (allowedOrigins.includes(refOrigin)) {
        return refOrigin;
      }
    } catch {
      // Ignore malformed referrer
    }
  }

  if (allowedOrigins.length === 1 && allowedOrigins[0]) {
    return allowedOrigins[0];
  }

  return "*";
}

export const ReportPanelFrameBridge: React.FC<ReportPanelFrameBridgeProps> = ({
  status,
  allowedOrigins,
  children,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const lastSentRef = useRef<{ status: "ready" | "error"; height: number } | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || typeof window === "undefined") return;

    const targetOrigin = resolveTargetOrigin(allowedOrigins);

    const measureAndPost = () => {
      if (!window.parent || window.parent === window) return;

      const rectHeight = container.getBoundingClientRect().height;
      const height = Math.max(0, Math.ceil(rectHeight || container.scrollHeight || 0));

      const prev = lastSentRef.current;
      if (prev && prev.status === status && prev.height === height) {
        return;
      }

      lastSentRef.current = { status, height };
      const message: GrowbReportFrameMessage = {
        type: "growb-report",
        status,
        height,
      };
      window.parent.postMessage(message, targetOrigin);
    };

    measureAndPost();
    const rafId = window.requestAnimationFrame(measureAndPost);

    let observer: ResizeObserver | null = null;
    if (typeof ResizeObserver !== "undefined") {
      observer = new ResizeObserver(() => {
        measureAndPost();
      });
      observer.observe(container);
    }

    window.addEventListener("resize", measureAndPost);
    window.addEventListener("load", measureAndPost);

    let cancelled = false;
    if (typeof document !== "undefined" && "fonts" in document && document.fonts?.ready) {
      void document.fonts.ready.then(() => {
        if (!cancelled) {
          measureAndPost();
        }
      });
    }

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(rafId);
      observer?.disconnect();
      window.removeEventListener("resize", measureAndPost);
      window.removeEventListener("load", measureAndPost);
    };
  }, [status, allowedOrigins]);

  return (
    <>
      <style>{`
        html, body {
          height: auto !important;
          min-height: 0 !important;
        }
      `}</style>
      <div
        ref={containerRef}
        data-testid="report-panel-root"
        className="w-full bg-[#0A0A0A] text-[#FFFDF5]"
      >
        {children}
      </div>
    </>
  );
};
