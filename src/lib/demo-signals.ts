export const DEMO_SIGNAL_TOKEN_REGEX = /^[A-Za-z0-9_-]{22}$/;
export const DEMO_SIGNAL_UUID_V4_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export const DEMO_SIGNAL_MAX_BYTES = 1024;
export const DEMO_SIGNAL_MAX_SEQ = 119;
export const DEMO_SIGNAL_MAX_VISIBLE_MS = 1_800_000;
export const DEMO_SIGNAL_WALL_LIMIT_MS = 1_800_000;
export const DEMO_SIGNAL_PROGRESS_INTERVAL_MS = 30_000;
export const DEMO_SIGNAL_RATE_LIMIT_MAX_REQUESTS = 1_200;
export const DEMO_SIGNAL_RATE_LIMIT_WINDOW_MS = 60_000;
export const DEMO_SIGNAL_RATE_LIMIT_MAX_KEYS = 10_000;

export const DEMO_SIGNAL_SECTION_IDS = [
  "hero",
  "about",
  "services",
  "coverage",
  "vehicles",
  "routes",
  "team",
  "machines",
  "listings",
  "categories",
  "products",
  "delivery",
  "courses",
  "capabilities",
  "certificates",
  "exports",
  "gallery",
  "faq",
  "contact",
  "footer",
] as const;

export type DemoSignalSectionId = (typeof DEMO_SIGNAL_SECTION_IDS)[number];

const DEMO_SIGNAL_SECTION_SET: ReadonlySet<string> = new Set(DEMO_SIGNAL_SECTION_IDS);

export const DEMO_SIGNAL_DEVICES = ["phone", "computer"] as const;
export type DemoSignalDevice = (typeof DEMO_SIGNAL_DEVICES)[number];

export const DEMO_SIGNAL_TAP_TARGETS = ["call", "whatsapp", "publish"] as const;
export type DemoSignalTapTarget = (typeof DEMO_SIGNAL_TAP_TARGETS)[number];

export interface DemoOpenSignal {
  viewId: string;
  seq: 0;
  type: "open";
  device: DemoSignalDevice;
}

export interface DemoProgressSignal {
  viewId: string;
  seq: number;
  type: "progress";
  visibleMs: number;
  scrollPct: number;
  sections: DemoSignalSectionId[];
}

export interface DemoTapSignal {
  viewId: string;
  seq: number;
  type: "tap";
  target: DemoSignalTapTarget;
}

export type DemoSignalPayload = DemoOpenSignal | DemoProgressSignal | DemoTapSignal;

export function isDemoSignalSectionId(value: unknown): value is DemoSignalSectionId {
  return typeof value === "string" && DEMO_SIGNAL_SECTION_SET.has(value);
}

export function isValidDemoSignalToken(value: unknown): value is string {
  return typeof value === "string" && DEMO_SIGNAL_TOKEN_REGEX.test(value);
}

export function isDemoPreviewQueryValue(value: string | string[] | null | undefined): boolean {
  if (Array.isArray(value)) {
    return value.some((entry) => entry === "1" || entry === "true");
  }
  return value === "1" || value === "true";
}

export function isDemoPreviewSearchParams(searchParams: URLSearchParams): boolean {
  return searchParams.getAll("preview").some((entry) => entry === "1" || entry === "true");
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  if (value === null || typeof value !== "object" || Array.isArray(value)) {
    return false;
  }
  const proto = Object.getPrototypeOf(value);
  return proto === Object.prototype || proto === null;
}

function hasExactKeys(record: Record<string, unknown>, expected: readonly string[]): boolean {
  const keys = Object.keys(record);
  if (keys.length !== expected.length) {
    return false;
  }
  for (const key of expected) {
    if (!Object.prototype.hasOwnProperty.call(record, key)) {
      return false;
    }
  }
  return true;
}

function isStrictIntegerInRange(value: unknown, min: number, max: number): value is number {
  return typeof value === "number" && Number.isInteger(value) && value >= min && value <= max;
}

/**
 * Strictly validates a demo signal payload against the pass-1 contract.
 * Rejects root arrays, extra fields, nulls, coercion, invalid UUID v4, and duplicate sections.
 */
export function parseDemoSignalPayload(raw: unknown): DemoSignalPayload | null {
  if (!isPlainObject(raw)) {
    return null;
  }

  const { viewId, seq, type } = raw;

  if (typeof viewId !== "string" || !DEMO_SIGNAL_UUID_V4_REGEX.test(viewId)) {
    return null;
  }

  if (type === "open") {
    if (!hasExactKeys(raw, ["viewId", "seq", "type", "device"])) {
      return null;
    }
    if (seq !== 0) {
      return null;
    }
    const { device } = raw;
    if (device !== "phone" && device !== "computer") {
      return null;
    }
    return {
      viewId,
      seq: 0,
      type: "open",
      device,
    };
  }

  if (type === "progress") {
    if (!hasExactKeys(raw, ["viewId", "seq", "type", "visibleMs", "scrollPct", "sections"])) {
      return null;
    }
    if (!isStrictIntegerInRange(seq, 1, DEMO_SIGNAL_MAX_SEQ)) {
      return null;
    }
    const { visibleMs, scrollPct, sections } = raw;
    if (!isStrictIntegerInRange(visibleMs, 0, DEMO_SIGNAL_MAX_VISIBLE_MS)) {
      return null;
    }
    if (!isStrictIntegerInRange(scrollPct, 0, 100)) {
      return null;
    }
    if (!Array.isArray(sections) || sections.length > DEMO_SIGNAL_SECTION_IDS.length) {
      return null;
    }

    const seen = new Set<string>();
    const validatedSections: DemoSignalSectionId[] = [];
    for (const item of sections) {
      if (!isDemoSignalSectionId(item) || seen.has(item)) {
        return null;
      }
      seen.add(item);
      validatedSections.push(item);
    }

    return {
      viewId,
      seq,
      type: "progress",
      visibleMs,
      scrollPct,
      sections: validatedSections,
    };
  }

  if (type === "tap") {
    if (!hasExactKeys(raw, ["viewId", "seq", "type", "target"])) {
      return null;
    }
    if (!isStrictIntegerInRange(seq, 1, DEMO_SIGNAL_MAX_SEQ)) {
      return null;
    }
    const { target } = raw;
    if (target !== "call" && target !== "whatsapp" && target !== "publish") {
      return null;
    }
    return {
      viewId,
      seq,
      type: "tap",
      target,
    };
  }

  return null;
}

export interface TokenRateLimitEntry {
  count: number;
  resetAt: number;
}

/**
 * Bounded, expiring, token-keyed in-memory rate limiter for Landing ingress.
 * Never keys by IP address and evicts expired/oldest entries to keep memory bounded.
 */
export class BoundedTokenRateLimiter {
  private readonly store = new Map<string, TokenRateLimitEntry>();
  private readonly windowMs: number;
  private readonly maxRequests: number;
  private readonly maxKeys: number;

  constructor(
    windowMs = DEMO_SIGNAL_RATE_LIMIT_WINDOW_MS,
    maxRequests = DEMO_SIGNAL_RATE_LIMIT_MAX_REQUESTS,
    maxKeys = DEMO_SIGNAL_RATE_LIMIT_MAX_KEYS
  ) {
    this.windowMs = windowMs;
    this.maxRequests = maxRequests;
    this.maxKeys = maxKeys;
  }

  check(token: string, now = Date.now()): { allowed: boolean; resetInMs: number } {
    const existing = this.store.get(token);

    if (existing && now < existing.resetAt) {
      if (existing.count >= this.maxRequests) {
        return { allowed: false, resetInMs: Math.max(1, existing.resetAt - now) };
      }
      existing.count += 1;
      return { allowed: true, resetInMs: Math.max(1, existing.resetAt - now) };
    }

    if (existing) {
      this.store.delete(token);
    }

    if (this.store.size >= this.maxKeys) {
      this.evictExpired(now);
    }

    if (this.store.size >= this.maxKeys) {
      const oldestKey = this.store.keys().next().value;
      if (oldestKey !== undefined) {
        this.store.delete(oldestKey);
      }
    }

    this.store.set(token, { count: 1, resetAt: now + this.windowMs });
    return { allowed: true, resetInMs: this.windowMs };
  }

  reset(token?: string): void {
    if (token !== undefined) {
      this.store.delete(token);
    } else {
      this.store.clear();
    }
  }

  size(): number {
    return this.store.size;
  }

  private evictExpired(now: number): void {
    for (const [key, entry] of this.store) {
      if (now >= entry.resetAt) {
        this.store.delete(key);
      }
    }
  }
}

export const demoSignalsRateLimiter = new BoundedTokenRateLimiter();
