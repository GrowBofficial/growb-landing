import { NextResponse } from "next/server";
import {
  ClientApiErrorResponse,
  ClientReportDocument,
  getErrorMessageTr,
  ReportByIdClientDocument,
  ReportNote,
  ReportSection,
} from "@/lib/growb-report-types";

export const NO_STORE_HEADERS: Record<string, string> = {
  "Cache-Control": "no-store, no-cache, must-revalidate",
};

const SAFE_SCREENSHOT_KEY_REGEX = /^[a-zA-Z0-9][a-zA-Z0-9._/-]{1,250}$/;
const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export interface UpstreamReportDocument {
  sections?: unknown;
  screenshotKey?: unknown;
}

export function stripTrailingSlashes(value: string): string {
  return value.trim().replace(/\/+$/, "");
}

export function getReportApiConfig():
  | { ok: true; baseUrl: string; apiKey: string }
  | { ok: false; response: NextResponse<ClientApiErrorResponse> } {
  const rawBaseUrl = process.env.GROWB_REPORT_API_BASE_URL?.trim() ?? "";
  const apiKey = process.env.GROWB_REPORT_API_KEY?.trim() ?? "";

  if (!rawBaseUrl || !apiKey) {
    return {
      ok: false,
      response: buildApiErrorResponse(
        503,
        "CONFIG_MISSING",
        "GrowB Report API environment variables are not configured."
      ),
    };
  }

  const baseUrl = stripTrailingSlashes(rawBaseUrl);
  try {
    const parsed = new URL(baseUrl);
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
      return {
        ok: false,
        response: buildApiErrorResponse(
          503,
          "CONFIG_MISSING",
          "GrowB Report API base URL must use http or https."
        ),
      };
    }
  } catch {
    return {
      ok: false,
      response: buildApiErrorResponse(
        503,
        "CONFIG_MISSING",
        "GrowB Report API base URL is invalid."
      ),
    };
  }

  return { ok: true, baseUrl, apiKey };
}

export function getReportR2BaseUrl(): string | null {
  const rawR2 = process.env.GROWB_REPORT_R2_BASE_URL?.trim() ?? "";
  if (!rawR2) return null;

  const cleaned = stripTrailingSlashes(rawR2);
  if (!cleaned) return null;

  try {
    const parsed = new URL(cleaned);
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
      return null;
    }
    return cleaned;
  } catch {
    return null;
  }
}

export function isValidUuid(value: unknown): value is string {
  return typeof value === "string" && UUID_REGEX.test(value.trim());
}

export function isValidScreenshotKey(key: unknown): key is string {
  if (typeof key !== "string") return false;
  if (!SAFE_SCREENSHOT_KEY_REGEX.test(key)) return false;
  if (
    key.includes("..") ||
    key.includes("//") ||
    key.includes("\\") ||
    key.includes(":") ||
    key.startsWith("/") ||
    key.endsWith("/")
  ) {
    return false;
  }

  const segments = key.split("/");
  return segments.every((seg) => seg.length > 0 && seg !== "." && seg !== "..");
}

export function encodeScreenshotKeyPath(key: string): string {
  return key
    .split("/")
    .map((segment) => encodeURIComponent(segment))
    .join("/");
}

export function resolveScreenshotUrl(screenshotKey: string | null | undefined): string | null {
  if (!screenshotKey || !isValidScreenshotKey(screenshotKey)) {
    return null;
  }

  const r2BaseUrl = getReportR2BaseUrl();
  if (!r2BaseUrl) {
    return null;
  }

  return `/api/reports/screenshot?key=${encodeURIComponent(screenshotKey)}`;
}

function normalizeNotes(raw: unknown): ReportNote[] {
  if (!Array.isArray(raw)) return [];
  const notes: ReportNote[] = [];
  for (const item of raw) {
    if (item && typeof item === "object") {
      const record = item as Record<string, unknown>;
      const title = typeof record.title === "string" ? record.title : "";
      const detail = typeof record.detail === "string" ? record.detail : "";
      if (title || detail) {
        notes.push({ title, detail });
      }
    }
  }
  return notes;
}

function normalizeSections(raw: unknown): ReportSection[] {
  if (!Array.isArray(raw)) return [];
  const sections: ReportSection[] = [];
  for (const item of raw) {
    if (item && typeof item === "object") {
      const record = item as Record<string, unknown>;
      const id = typeof record.id === "string" && record.id.trim() ? record.id.trim() : "section";
      const score =
        typeof record.score === "number" && Number.isFinite(record.score) ? record.score : null;
      const status = typeof record.status === "string" ? record.status : "info";
      sections.push({
        id,
        score,
        status,
        findings: normalizeNotes(record.findings),
        recommendations: normalizeNotes(record.recommendations),
      });
    }
  }
  return sections;
}

export function toClientReportDocument(
  raw: UpstreamReportDocument | null | undefined
): ClientReportDocument {
  const screenshotKey =
    raw && typeof raw.screenshotKey === "string" && raw.screenshotKey.trim()
      ? raw.screenshotKey.trim()
      : null;

  return {
    sections: normalizeSections(raw?.sections),
    screenshotKey,
    screenshotUrl: resolveScreenshotUrl(screenshotKey),
  };
}

export function buildApiErrorResponse(
  statusCode: number,
  code: string,
  message: string,
  messageTrOverride?: string
): NextResponse<ClientApiErrorResponse> {
  return NextResponse.json(
    {
      statusCode,
      code,
      message,
      messageTr: messageTrOverride ?? getErrorMessageTr(code),
    },
    {
      status: statusCode,
      headers: NO_STORE_HEADERS,
    }
  );
}

function inferDefaultErrorCode(status: number): string {
  switch (status) {
    case 400:
      return "VALIDATION_ERROR";
    case 401:
    case 403:
      return "UNAUTHORIZED";
    case 404:
      return "NOT_FOUND";
    case 409:
      return "REPORT_ALREADY_QUEUED";
    case 429:
      return "RATE_LIMITED";
    case 503:
      return "DATABASE_UNAVAILABLE";
    default:
      return "HTTP_ERROR";
  }
}

export async function forwardUpstreamError(
  upstreamRes: Response,
  fallback404Code = "NOT_FOUND"
): Promise<NextResponse<ClientApiErrorResponse>> {
  const statusCode = upstreamRes.status || 502;
  let parsedCode = "";
  let parsedMessage = "";

  try {
    const rawText = await upstreamRes.text();
    if (rawText) {
      const parsed = JSON.parse(rawText) as Record<string, unknown>;
      if (typeof parsed.code === "string" && parsed.code.trim()) {
        parsedCode = parsed.code.trim().toUpperCase();
      }
      if (typeof parsed.message === "string" && parsed.message.trim()) {
        parsedMessage = parsed.message.trim();
      }
    }
  } catch {
    // Upstream returned non-JSON body
  }

  const code =
    parsedCode || (statusCode === 404 ? fallback404Code : inferDefaultErrorCode(statusCode));
  const message = parsedMessage || `Upstream API responded with status ${statusCode}`;

  console.warn(`[GROWB REPORT API] Upstream error (${statusCode} ${code}): ${message}`);

  return buildApiErrorResponse(statusCode, code, message);
}

export function resolveJobFailureMessageTr(error: string | null | undefined): string {
  if (!error || !error.trim()) {
    return getErrorMessageTr("REPORT_FAILED");
  }

  const trimmed = error.trim();
  const upper = trimmed.toUpperCase();

  // Check if error itself is a known API code
  if (/^[A-Z0-9_]+$/.test(upper)) {
    const mapped = getErrorMessageTr(upper);
    if (!mapped.startsWith("Analiz işlemi sırasında bir sorun oluştu")) {
      return mapped;
    }
  }

  const lower = trimmed.toLowerCase();
  if (lower.includes("timeout") || lower.includes("timed out")) {
    return "Web sitesi yanıt süresi aşıldı. Siteniz yavaş yanıt veriyor veya geçici olarak erişilemiyor olabilir.";
  }
  if (lower.includes("enotfound") || lower.includes("name_not_resolved") || lower.includes("dns")) {
    return "Web sitesi alan adına ulaşılamadı. Lütfen adresi doğru yazdığınızdan ve sitenin yayında olduğundan emin olun.";
  }
  if (lower.includes("ssl") || lower.includes("cert") || lower.includes("tls")) {
    return "Web sitesinin SSL güvenlik sertifikası doğrulanamadığı için güvenli bağlantı kurulamadı.";
  }
  if (
    lower.includes("econnrefused") ||
    lower.includes("econnreset") ||
    lower.includes("forbidden") ||
    lower.includes("blocked") ||
    lower.includes("403")
  ) {
    return "Web sitesi analiz bağlantısını reddetti veya güvenlik duvarı (WAF) taramayı engelledi.";
  }

  return getErrorMessageTr("REPORT_FAILED");
}

export function extractForwardHeaders(request: Request, apiKey: string): Record<string, string> {
  const headers: Record<string, string> = {
    "x-api-key": apiKey,
    Accept: "application/json",
  };

  const forwardedFor = request.headers.get("x-forwarded-for");
  if (forwardedFor) {
    headers["x-forwarded-for"] = forwardedFor;
  }

  const realIp = request.headers.get("x-real-ip");
  if (realIp) {
    headers["x-real-ip"] = realIp;
  }

  return headers;
}

export type FetchReportByIdResult =
  | { status: "ok"; data: ReportByIdClientDocument }
  | { status: "not_found"; code: "VALIDATION_ERROR" | "REPORT_NOT_FOUND" }
  | { status: "error"; code: string };

const REPORT_BY_ID_TIMEOUT_MS = 15_000;

export async function fetchReportById(reportId: string): Promise<FetchReportByIdResult> {
  const trimmedId = typeof reportId === "string" ? reportId.trim() : "";

  if (!isValidUuid(trimmedId)) {
    return { status: "not_found", code: "VALIDATION_ERROR" };
  }

  const config = getReportApiConfig();
  if (!config.ok) {
    return { status: "error", code: "CONFIG_MISSING" };
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), REPORT_BY_ID_TIMEOUT_MS);

  let upstreamRes: Response;
  try {
    upstreamRes = await fetch(
      `${config.baseUrl}/v1/reports/by-id/${encodeURIComponent(trimmedId)}`,
      {
        method: "GET",
        headers: {
          "x-api-key": config.apiKey,
          Accept: "application/json",
        },
        cache: "no-store",
        signal: controller.signal,
      }
    );
  } catch (err) {
    console.error(`[GROWB REPORT API] Failed to fetch report by id ${trimmedId}:`, err);
    return { status: "error", code: "UPSTREAM_UNREACHABLE" };
  } finally {
    clearTimeout(timeoutId);
  }

  if (!upstreamRes.ok) {
    let parsedCode = "";
    try {
      const rawText = await upstreamRes.text();
      if (rawText) {
        const parsed = JSON.parse(rawText) as Record<string, unknown>;
        if (typeof parsed.code === "string" && parsed.code.trim()) {
          parsedCode = parsed.code.trim().toUpperCase();
        }
      }
    } catch {
      // Upstream returned non-JSON body
    }

    if (upstreamRes.status === 400 || parsedCode === "VALIDATION_ERROR") {
      return { status: "not_found", code: "VALIDATION_ERROR" };
    }

    if (upstreamRes.status === 404 || parsedCode === "REPORT_NOT_FOUND") {
      return { status: "not_found", code: "REPORT_NOT_FOUND" };
    }

    return {
      status: "error",
      code: parsedCode || inferDefaultErrorCode(upstreamRes.status),
    };
  }

  let body: Record<string, unknown>;
  try {
    body = (await upstreamRes.json()) as Record<string, unknown>;
  } catch {
    return { status: "error", code: "HTTP_ERROR" };
  }

  if (!body || typeof body !== "object" || !body.report || typeof body.report !== "object") {
    return { status: "error", code: "HTTP_ERROR" };
  }

  return {
    status: "ok",
    data: {
      id: typeof body.id === "string" && body.id.trim() ? body.id.trim() : trimmedId,
      url: typeof body.url === "string" ? body.url : "",
      domain: typeof body.domain === "string" ? body.domain : "",
      reportDate: typeof body.reportDate === "string" ? body.reportDate : "",
      report: toClientReportDocument(body.report as UpstreamReportDocument),
    },
  };
}
