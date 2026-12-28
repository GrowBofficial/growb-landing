import { parseDemoContactFromBody, type DemoContact } from "@/lib/demo-contact";
import {
  isDemoSector,
  isValidDemoToken,
  PublicDemoPayload,
  PublicDemoPayloadSchema,
} from "@/lib/growb-demo-types";

export type DemoExpiredCode = "DEMO_EXPIRED" | "DEMO_REVOKED";

export type FetchDemoResult =
  | { status: "ok"; demo: PublicDemoPayload }
  | { status: "not_found" }
  | { status: "expired"; code: DemoExpiredCode; contact?: DemoContact }
  | { status: "error" };

export interface FetchDemoOptions {
  preview?: boolean;
}

const DEMO_FETCH_TIMEOUT_MS = 10_000;

function stripTrailingSlashes(value: string): string {
  return value.trim().replace(/\/+$/, "");
}

export function getDemoApiConfig():
  { ok: true; baseUrl: string; apiKey: string } | { ok: false; reason: string } {
  const rawBaseUrl =
    process.env.GROWB_DEMO_API_BASE_URL?.trim() ||
    process.env.GROWB_REPORT_API_BASE_URL?.trim() ||
    "";
  const apiKey =
    process.env.GROWB_DEMO_API_KEY?.trim() || process.env.GROWB_REPORT_API_KEY?.trim() || "";

  if (!rawBaseUrl || !apiKey) {
    return {
      ok: false,
      reason: "GrowB Demo API environment variables are not configured.",
    };
  }

  const baseUrl = stripTrailingSlashes(rawBaseUrl);
  try {
    const parsed = new URL(baseUrl);
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
      return {
        ok: false,
        reason: "GrowB Demo API base URL must use http or https.",
      };
    }
  } catch {
    return {
      ok: false,
      reason: "GrowB Demo API base URL is invalid.",
    };
  }

  return { ok: true, baseUrl, apiKey };
}

function parseExpiredCode(rawBody: unknown): DemoExpiredCode {
  if (rawBody && typeof rawBody === "object") {
    const record = rawBody as Record<string, unknown>;
    if (typeof record.code === "string") {
      const normalized = record.code.trim().toUpperCase();
      if (normalized === "DEMO_REVOKED") {
        return "DEMO_REVOKED";
      }
      if (normalized === "DEMO_EXPIRED") {
        return "DEMO_EXPIRED";
      }
    }
  }
  return "DEMO_EXPIRED";
}

function hasUnknownSector(rawBody: unknown): boolean {
  if (!rawBody || typeof rawBody !== "object") {
    return false;
  }

  const record = rawBody as Record<string, unknown>;
  if ("sector" in record && !isDemoSector(record.sector)) {
    return true;
  }

  if (record.config && typeof record.config === "object") {
    const configRecord = record.config as Record<string, unknown>;
    if (!isDemoSector(configRecord.sector)) {
      return true;
    }
  }

  return false;
}

export async function fetchDemoByToken(
  token: string,
  options: FetchDemoOptions = {}
): Promise<FetchDemoResult> {
  const cleanToken = typeof token === "string" ? token.trim() : "";
  if (!isValidDemoToken(cleanToken)) {
    return { status: "not_found" };
  }

  const config = getDemoApiConfig();
  if (!config.ok) {
    console.warn(`[GROWB DEMO API] ${config.reason}`);
    return { status: "error" };
  }

  const query = options.preview ? "?preview=1" : "";
  const url = `${config.baseUrl}/v1/demos/${encodeURIComponent(cleanToken)}${query}`;

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), DEMO_FETCH_TIMEOUT_MS);

  try {
    const response = await fetch(url, {
      method: "GET",
      headers: {
        "x-api-key": config.apiKey,
        Accept: "application/json",
      },
      cache: "no-store",
      signal: controller.signal,
    });

    if (response.status === 404) {
      return { status: "not_found" };
    }

    if (response.status === 410) {
      let body: unknown = null;
      try {
        body = await response.json();
      } catch {
        // Fallback to DEMO_EXPIRED when upstream body is empty or non-JSON
      }
      const contact = parseDemoContactFromBody(body);
      return contact
        ? { status: "expired", code: parseExpiredCode(body), contact }
        : { status: "expired", code: parseExpiredCode(body) };
    }

    if (!response.ok) {
      console.warn(`[GROWB DEMO API] Upstream error (${response.status}) while loading demo.`);
      return { status: "error" };
    }

    let rawJson: unknown;
    try {
      rawJson = await response.json();
    } catch {
      console.warn("[GROWB DEMO API] Upstream returned invalid JSON for 200 demo response.");
      return { status: "error" };
    }

    if (hasUnknownSector(rawJson)) {
      return { status: "not_found" };
    }

    const parsed = PublicDemoPayloadSchema.safeParse(rawJson);
    if (!parsed.success) {
      console.warn("[GROWB DEMO API] Demo payload failed schema validation.");
      return { status: "error" };
    }

    return { status: "ok", demo: parsed.data };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown fetch error";
    console.warn(`[GROWB DEMO API] Failed to fetch demo: ${message}`);
    return { status: "error" };
  } finally {
    clearTimeout(timeoutId);
  }
}
