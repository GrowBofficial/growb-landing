import { getDemoApiConfig } from "@/lib/growb-demo-server";
import {
  DEMO_SIGNAL_MAX_BYTES,
  demoSignalsRateLimiter,
  isValidDemoSignalToken,
  parseDemoSignalPayload,
} from "@/lib/demo-signals";

export const dynamic = "force-dynamic";

const UPSTREAM_SIGNAL_TIMEOUT_MS = 5_000;

function emptyResponse(status: number, extraHeaders?: Record<string, string>): Response {
  return new Response(null, {
    status,
    headers: {
      "Cache-Control": "no-store",
      ...extraHeaders,
    },
  });
}

function getExpectedOrigin(request: Request, requestUrl: URL): string {
  const forwardedHost = request.headers.get("x-forwarded-host")?.split(",")[0]?.trim();
  const host = forwardedHost || request.headers.get("host")?.trim();
  const forwardedProto = request.headers.get("x-forwarded-proto")?.split(",")[0]?.trim();
  const proto =
    forwardedProto === "http" || forwardedProto === "https"
      ? forwardedProto
      : requestUrl.protocol.replace(":", "");

  if (host) {
    return `${proto}://${host}`.toLowerCase();
  }
  return requestUrl.origin.toLowerCase();
}

function isAllowedJsonContentType(rawHeader: string | null): boolean {
  if (!rawHeader) {
    return false;
  }

  const parts = rawHeader
    .split(";")
    .map((part) => part.trim())
    .filter((part) => part.length > 0);

  if (parts.length === 0 || parts[0]?.toLowerCase() !== "application/json") {
    return false;
  }

  for (let i = 1; i < parts.length; i += 1) {
    const param = parts[i] ?? "";
    const eqIdx = param.indexOf("=");
    if (eqIdx <= 0) {
      return false;
    }
    const key = param.slice(0, eqIdx).trim().toLowerCase();
    let val = param.slice(eqIdx + 1).trim();
    if (val.length >= 2 && val.startsWith('"') && val.endsWith('"')) {
      val = val.slice(1, -1).trim();
    }
    if (key !== "charset" || val.toLowerCase() !== "utf-8") {
      return false;
    }
  }

  return true;
}

type ReadBodyResult = { ok: true; text: string } | { ok: false; status: 400 | 413 };

async function readUtf8BodyWithinLimit(
  request: Request,
  maxBytes: number
): Promise<ReadBodyResult> {
  const contentLengthHeader = request.headers.get("content-length");
  if (contentLengthHeader !== null) {
    const trimmed = contentLengthHeader.trim();
    if (!/^\d+$/.test(trimmed)) {
      return { ok: false, status: 400 };
    }
    if (Number(trimmed) > maxBytes) {
      return { ok: false, status: 413 };
    }
  }

  if (!request.body) {
    return { ok: false, status: 400 };
  }

  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let totalBytes = 0;

  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) {
        break;
      }
      if (!value || value.byteLength === 0) {
        continue;
      }
      totalBytes += value.byteLength;
      if (totalBytes > maxBytes) {
        await reader.cancel().catch(() => {});
        return { ok: false, status: 413 };
      }
      chunks.push(value);
    }
  } catch {
    return { ok: false, status: 400 };
  }

  if (totalBytes === 0) {
    return { ok: false, status: 400 };
  }

  const combined = new Uint8Array(totalBytes);
  let offset = 0;
  for (const chunk of chunks) {
    combined.set(chunk, offset);
    offset += chunk.byteLength;
  }

  try {
    const text = new TextDecoder("utf-8", { fatal: true }).decode(combined);
    return { ok: true, text };
  } catch {
    return { ok: false, status: 400 };
  }
}

export async function POST(
  request: Request,
  context: { params: { token: string } }
): Promise<Response> {
  const token = context.params?.token;
  if (!isValidDemoSignalToken(token)) {
    return emptyResponse(400);
  }

  let requestUrl: URL;
  try {
    requestUrl = new URL(request.url);
  } catch {
    return emptyResponse(400);
  }

  // Reject cross-origin Origin or non-same-origin Fetch Metadata when present.
  const originHeader = request.headers.get("origin");
  if (originHeader !== null) {
    const expectedOrigin = getExpectedOrigin(request, requestUrl);
    if (originHeader.trim().toLowerCase() !== expectedOrigin) {
      return emptyResponse(403);
    }
  }

  const secFetchSite = request.headers.get("sec-fetch-site");
  if (secFetchSite !== null && secFetchSite.trim().toLowerCase() !== "same-origin") {
    return emptyResponse(403);
  }

  // Bound ingress per token per minute, including invalid attempts. No IP buckets.
  const rateLimit = demoSignalsRateLimiter.check(token);
  if (!rateLimit.allowed) {
    const retryAfterSeconds = Math.max(1, Math.ceil(rateLimit.resetInMs / 1000));
    return emptyResponse(429, { "Retry-After": String(retryAfterSeconds) });
  }

  // Reject any query string on the signal endpoint.
  if (requestUrl.search !== "") {
    return emptyResponse(400);
  }

  // Reject compressed request bodies.
  const contentEncoding = request.headers.get("content-encoding");
  if (contentEncoding !== null && contentEncoding.trim() !== "") {
    return emptyResponse(415);
  }

  // Require UTF-8 application/json.
  if (!isAllowedJsonContentType(request.headers.get("content-type"))) {
    return emptyResponse(415);
  }

  // Enforce 1,024-byte cap while reading even without Content-Length.
  const bodyResult = await readUtf8BodyWithinLimit(request, DEMO_SIGNAL_MAX_BYTES);
  if (!bodyResult.ok) {
    return emptyResponse(bodyResult.status);
  }

  let parsedJson: unknown;
  try {
    parsedJson = JSON.parse(bodyResult.text);
  } catch {
    return emptyResponse(400);
  }

  const signal = parseDemoSignalPayload(parsedJson);
  if (!signal) {
    return emptyResponse(400);
  }

  // Forward validated JSON to upstream API with only JSON content type and server x-api-key.
  // Never log tokens, headers, or payloads; never relay upstream status or body.
  const config = getDemoApiConfig();
  if (!config.ok) {
    return emptyResponse(204);
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), UPSTREAM_SIGNAL_TIMEOUT_MS);

  try {
    await fetch(`${config.baseUrl}/v1/demos/${encodeURIComponent(token)}/signals`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": config.apiKey,
      },
      body: JSON.stringify(signal),
      cache: "no-store",
      redirect: "manual",
      signal: controller.signal,
    });
  } catch {
    // Silent failure: never block or expose upstream outages.
  } finally {
    clearTimeout(timeoutId);
  }

  return emptyResponse(204);
}
