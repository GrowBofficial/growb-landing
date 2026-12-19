import { NextResponse } from "next/server";
import {
  buildApiErrorResponse,
  encodeScreenshotKeyPath,
  getReportR2BaseUrl,
  isValidScreenshotKey,
  NO_STORE_HEADERS,
} from "@/lib/growb-report-server";

export const dynamic = "force-dynamic";

const R2_FETCH_TIMEOUT_MS = 15_000;

export async function GET(request: Request) {
  const r2BaseUrl = getReportR2BaseUrl();
  if (!r2BaseUrl) {
    return NextResponse.json(
      {
        statusCode: 404,
        code: "NOT_FOUND",
        message: "Screenshot storage is not configured.",
        messageTr: "Ekran görüntüsü servisi yapılandırılmamış.",
      },
      {
        status: 404,
        headers: NO_STORE_HEADERS,
      }
    );
  }

  const { searchParams } = new URL(request.url);
  const key = searchParams.get("key");

  if (!key || !isValidScreenshotKey(key)) {
    return buildApiErrorResponse(400, "VALIDATION_ERROR", "Invalid screenshot object key.");
  }

  const encodedPath = encodeScreenshotKeyPath(key);
  const targetUrl = `${r2BaseUrl}/${encodedPath}`;

  // Extra defense-in-depth SSRF origin verification
  try {
    const baseParsed = new URL(r2BaseUrl);
    const targetParsed = new URL(targetUrl);
    if (targetParsed.origin !== baseParsed.origin) {
      return buildApiErrorResponse(
        400,
        "VALIDATION_ERROR",
        "Screenshot key resolved outside configured R2 origin."
      );
    }
  } catch {
    return buildApiErrorResponse(400, "VALIDATION_ERROR", "Malformed screenshot URL.");
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), R2_FETCH_TIMEOUT_MS);

  let r2Res: Response;
  try {
    r2Res = await fetch(targetUrl, {
      method: "GET",
      headers: {
        Accept: "image/*",
      },
      redirect: "follow",
      signal: controller.signal,
    });
  } catch (err) {
    clearTimeout(timeoutId);
    console.error("[GROWB R2 SCREENSHOT] Failed to fetch screenshot from R2:", err);
    return buildApiErrorResponse(
      502,
      "UPSTREAM_UNREACHABLE",
      "Failed to fetch screenshot from storage."
    );
  } finally {
    clearTimeout(timeoutId);
  }

  if (!r2Res.ok) {
    const status = r2Res.status === 404 || r2Res.status === 403 ? 404 : 502;
    const code = status === 404 ? "NOT_FOUND" : "HTTP_ERROR";
    return buildApiErrorResponse(status, code, `Screenshot upstream returned ${r2Res.status}.`);
  }

  const rawContentType = r2Res.headers.get("content-type") ?? "";
  const mimeEssence = rawContentType.split(";")[0]?.trim().toLowerCase() ?? "";

  if (!mimeEssence.startsWith("image/")) {
    return buildApiErrorResponse(
      502,
      "HTTP_ERROR",
      "Upstream object does not have a valid image/* Content-Type."
    );
  }

  const responseHeaders = new Headers({
    "Content-Type": mimeEssence,
    "X-Content-Type-Options": "nosniff",
    "Content-Security-Policy": "default-src 'none'; sandbox",
    "Cache-Control": "private, max-age=3600",
  });

  const contentLength = r2Res.headers.get("content-length");
  if (contentLength && /^\d+$/.test(contentLength)) {
    responseHeaders.set("Content-Length", contentLength);
  }

  if (r2Res.body) {
    return new NextResponse(r2Res.body, {
      status: 200,
      headers: responseHeaders,
    });
  }

  const buffer = await r2Res.arrayBuffer();
  return new NextResponse(buffer, {
    status: 200,
    headers: responseHeaders,
  });
}
