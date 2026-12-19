import { NextResponse } from "next/server";
import { JobStatusClientResponse } from "@/lib/growb-report-types";
import {
  buildApiErrorResponse,
  extractForwardHeaders,
  forwardUpstreamError,
  getReportApiConfig,
  isValidUuid,
  NO_STORE_HEADERS,
  resolveJobFailureMessageTr,
  toClientReportDocument,
  UpstreamReportDocument,
} from "@/lib/growb-report-server";

export const dynamic = "force-dynamic";

const UPSTREAM_TIMEOUT_MS = 15_000;

export async function GET(
  request: Request,
  context: { params: { id: string } | Promise<{ id: string }> }
) {
  const resolvedParams = await Promise.resolve(context.params);
  const id = typeof resolvedParams?.id === "string" ? resolvedParams.id.trim() : "";

  if (!isValidUuid(id)) {
    return buildApiErrorResponse(400, "VALIDATION_ERROR", "Report job id must be a valid UUID.");
  }

  const config = getReportApiConfig();
  if (!config.ok) {
    return config.response;
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), UPSTREAM_TIMEOUT_MS);

  let upstreamRes: Response;
  try {
    upstreamRes = await fetch(`${config.baseUrl}/v1/reports/${encodeURIComponent(id)}`, {
      method: "GET",
      headers: extractForwardHeaders(request, config.apiKey),
      cache: "no-store",
      signal: controller.signal,
    });
  } catch (err) {
    clearTimeout(timeoutId);
    console.error(`[GROWB REPORT API] Failed to fetch job ${id}:`, err);
    return buildApiErrorResponse(
      502,
      "UPSTREAM_UNREACHABLE",
      "Failed to reach upstream report API."
    );
  } finally {
    clearTimeout(timeoutId);
  }

  if (!upstreamRes.ok) {
    return forwardUpstreamError(upstreamRes, "JOB_NOT_FOUND");
  }

  let data: Record<string, unknown>;
  try {
    data = (await upstreamRes.json()) as Record<string, unknown>;
  } catch {
    return buildApiErrorResponse(502, "HTTP_ERROR", "Upstream API returned invalid JSON payload.");
  }

  const rawStatus = data.status;
  const status: JobStatusClientResponse["status"] =
    rawStatus === "queued" ||
    rawStatus === "running" ||
    rawStatus === "succeeded" ||
    rawStatus === "failed"
      ? rawStatus
      : "queued";

  const rawError = typeof data.error === "string" && data.error.trim() ? data.error.trim() : null;
  const hasReport = Boolean(data.report && typeof data.report === "object");

  const payload: JobStatusClientResponse = {
    id: typeof data.id === "string" ? data.id : id,
    status,
    url: typeof data.url === "string" ? data.url : "",
    domain: typeof data.domain === "string" ? data.domain : "",
    reportDate: typeof data.reportDate === "string" ? data.reportDate : "",
    error: rawError,
    errorTr: status === "failed" ? resolveJobFailureMessageTr(rawError) : null,
    report: hasReport ? toClientReportDocument(data.report as UpstreamReportDocument) : null,
  };

  return NextResponse.json(payload, {
    status: 200,
    headers: NO_STORE_HEADERS,
  });
}
