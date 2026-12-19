import { NextResponse } from "next/server";
import {
  CreateReportClientResponse,
  CreateReportRequestPayload,
  getErrorMessageTr,
  isValidReportGoal,
  normalizeWebsiteUrl,
  validateTurkishMobilePhone,
} from "@/lib/growb-report-types";
import {
  buildApiErrorResponse,
  extractForwardHeaders,
  forwardUpstreamError,
  getReportApiConfig,
  NO_STORE_HEADERS,
  toClientReportDocument,
  UpstreamReportDocument,
} from "@/lib/growb-report-server";

export const dynamic = "force-dynamic";

const UPSTREAM_TIMEOUT_MS = 25_000;

export async function POST(request: Request) {
  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return buildApiErrorResponse(
      400,
      "VALIDATION_ERROR",
      "Invalid JSON request body.",
      getErrorMessageTr("VALIDATION_ERROR")
    );
  }

  if (!rawBody || typeof rawBody !== "object" || Array.isArray(rawBody)) {
    return buildApiErrorResponse(
      400,
      "VALIDATION_ERROR",
      "Request body must be a JSON object.",
      getErrorMessageTr("VALIDATION_ERROR")
    );
  }

  const body = rawBody as Record<string, unknown>;

  // 1. Validate & normalize mandatory website URL
  const urlCheck = normalizeWebsiteUrl(typeof body.url === "string" ? body.url : "");
  if (!urlCheck.ok) {
    return buildApiErrorResponse(400, "INVALID_URL", "Invalid website URL.", urlCheck.errorTr);
  }

  // 2. Validate & normalize mandatory Turkish mobile phone
  const phoneCheck = validateTurkishMobilePhone(typeof body.phone === "string" ? body.phone : "");
  if (!phoneCheck.ok) {
    return buildApiErrorResponse(
      400,
      "INVALID_PHONE",
      "Invalid Turkish mobile phone number.",
      phoneCheck.errorTr
    );
  }

  // 3. Validate optional sector (maxLength: 80, nullable: false -> omit when blank)
  let cleanSector: string | undefined;
  if (body.sector !== undefined && body.sector !== null) {
    if (typeof body.sector !== "string") {
      return buildApiErrorResponse(400, "INVALID_SECTOR", "Sector must be a string.");
    }
    const trimmedSector = body.sector.trim();
    if (trimmedSector.length > 80) {
      return buildApiErrorResponse(
        400,
        "INVALID_SECTOR",
        "Sector exceeds maximum length of 80 characters."
      );
    }
    if (trimmedSector.length > 0) {
      cleanSector = trimmedSector;
    }
  }

  // 4. Validate optional goal (omit when unselected/blank)
  let cleanGoal: CreateReportRequestPayload["goal"];
  if (body.goal !== undefined && body.goal !== null && body.goal !== "") {
    if (!isValidReportGoal(body.goal)) {
      return buildApiErrorResponse(400, "INVALID_GOAL", "Invalid report goal.");
    }
    cleanGoal = body.goal;
  }

  // 5. Check upstream API configuration
  const config = getReportApiConfig();
  if (!config.ok) {
    return config.response;
  }

  // 6. Construct clean payload omitting empty optional fields
  const cleanPayload: CreateReportRequestPayload = {
    url: urlCheck.url,
    phone: phoneCheck.phone,
    ...(cleanSector !== undefined ? { sector: cleanSector } : {}),
    ...(cleanGoal !== undefined ? { goal: cleanGoal } : {}),
  };

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), UPSTREAM_TIMEOUT_MS);

  let upstreamRes: Response;
  try {
    upstreamRes = await fetch(`${config.baseUrl}/v1/reports`, {
      method: "POST",
      headers: {
        ...extractForwardHeaders(request, config.apiKey),
        "Content-Type": "application/json",
      },
      body: JSON.stringify(cleanPayload),
      cache: "no-store",
      signal: controller.signal,
    });
  } catch (err) {
    clearTimeout(timeoutId);
    console.error("[GROWB REPORT API] Failed to connect to upstream POST /v1/reports:", err);
    return buildApiErrorResponse(
      502,
      "UPSTREAM_UNREACHABLE",
      "Failed to reach upstream report API."
    );
  } finally {
    clearTimeout(timeoutId);
  }

  if (!upstreamRes.ok) {
    return forwardUpstreamError(upstreamRes);
  }

  let data: Record<string, unknown>;
  try {
    data = (await upstreamRes.json()) as Record<string, unknown>;
  } catch {
    return buildApiErrorResponse(502, "HTTP_ERROR", "Upstream API returned invalid JSON payload.");
  }

  if (data.kind === "job" && data.job && typeof data.job === "object") {
    const rawJob = data.job as Record<string, unknown>;
    const status = rawJob.status === "running" ? "running" : "queued";
    const responsePayload: CreateReportClientResponse = {
      kind: "job",
      job: {
        id: String(rawJob.id ?? ""),
        status,
        url: typeof rawJob.url === "string" ? rawJob.url : cleanPayload.url,
        domain:
          typeof rawJob.domain === "string" ? rawJob.domain : new URL(cleanPayload.url).hostname,
        reportDate:
          typeof rawJob.reportDate === "string"
            ? rawJob.reportDate
            : new Date().toISOString().slice(0, 10),
      },
    };

    return NextResponse.json(responsePayload, {
      status: upstreamRes.status === 202 ? 202 : 202,
      headers: NO_STORE_HEADERS,
    });
  }

  if (data.kind === "report" && data.report && typeof data.report === "object") {
    const clientReport = toClientReportDocument(data.report as UpstreamReportDocument);
    const responsePayload: CreateReportClientResponse = {
      kind: "report",
      report: clientReport,
      url: typeof data.url === "string" ? data.url : cleanPayload.url,
      domain: typeof data.domain === "string" ? data.domain : new URL(cleanPayload.url).hostname,
      ...(typeof data.reportDate === "string" ? { reportDate: data.reportDate } : {}),
    };

    return NextResponse.json(responsePayload, {
      status: 200,
      headers: NO_STORE_HEADERS,
    });
  }

  return buildApiErrorResponse(
    502,
    "HTTP_ERROR",
    "Unexpected response format from upstream report API."
  );
}
