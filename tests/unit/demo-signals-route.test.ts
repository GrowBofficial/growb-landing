import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { POST } from "@/app/api/demos/[token]/signals/route";
import {
  BoundedTokenRateLimiter,
  demoSignalsRateLimiter,
  isDemoPreviewQueryValue,
  isDemoPreviewSearchParams,
  isValidDemoSignalToken,
  parseDemoSignalPayload,
} from "@/lib/demo-signals";

const VALID_TOKEN = "aB3dE5fG7hI9jK1lM3nO5p";
const VALID_VIEW_ID = "7c134003-7b9e-4b2b-8230-e307a6fbbb24";

function makeSignalRequest(
  body: string | ReadableStream<Uint8Array> | null,
  options: {
    url?: string;
    headers?: Record<string, string>;
  } = {}
): Request {
  const url = options.url ?? `https://growbdijital.com/api/demos/${VALID_TOKEN}/signals`;
  const headers = new Headers({
    "Content-Type": "application/json",
    Origin: "https://growbdijital.com",
    "Sec-Fetch-Site": "same-origin",
    ...(options.headers ?? {}),
  });

  const init: RequestInit & { duplex?: "half" } = {
    method: "POST",
    headers,
    ...(body !== null ? { body } : {}),
  };
  if (body instanceof ReadableStream) {
    init.duplex = "half";
  }

  return new Request(url, init);
}

describe("demo-signals contract helpers", () => {
  it("validates 22-character base64url tokens strictly", () => {
    expect(isValidDemoSignalToken(VALID_TOKEN)).toBe(true);
    expect(isValidDemoSignalToken("aB3dE5fG7hI9jK1lM3nO5")).toBe(false); // 21 chars
    expect(isValidDemoSignalToken("aB3dE5fG7hI9jK1lM3nO5pQ")).toBe(false); // 23 chars
    expect(isValidDemoSignalToken("aB3dE5fG7hI9jK1lM3nO5!")).toBe(false);
    expect(isValidDemoSignalToken(` ${VALID_TOKEN}`)).toBe(false);
  });

  it("recognizes preview=1 and preview=true including repeated params", () => {
    expect(isDemoPreviewQueryValue("1")).toBe(true);
    expect(isDemoPreviewQueryValue("true")).toBe(true);
    expect(isDemoPreviewQueryValue(["0", "true"])).toBe(true);
    expect(isDemoPreviewQueryValue(["false", "1"])).toBe(true);
    expect(isDemoPreviewQueryValue("0")).toBe(false);
    expect(isDemoPreviewQueryValue("false")).toBe(false);
    expect(isDemoPreviewQueryValue(undefined)).toBe(false);

    expect(isDemoPreviewSearchParams(new URLSearchParams("preview=1"))).toBe(true);
    expect(isDemoPreviewSearchParams(new URLSearchParams("preview=0&preview=true"))).toBe(true);
    expect(isDemoPreviewSearchParams(new URLSearchParams("preview=0&lang=en"))).toBe(false);
  });

  it("strictly validates open, progress, and tap payloads without extra fields, nulls, or coercion", () => {
    expect(
      parseDemoSignalPayload({
        viewId: VALID_VIEW_ID,
        seq: 0,
        type: "open",
        device: "phone",
      })
    ).toEqual({
      viewId: VALID_VIEW_ID,
      seq: 0,
      type: "open",
      device: "phone",
    });

    expect(
      parseDemoSignalPayload({
        viewId: VALID_VIEW_ID,
        seq: 1,
        type: "progress",
        visibleMs: 30_000,
        scrollPct: 62,
        sections: ["hero", "services"],
      })
    ).toEqual({
      viewId: VALID_VIEW_ID,
      seq: 1,
      type: "progress",
      visibleMs: 30_000,
      scrollPct: 62,
      sections: ["hero", "services"],
    });

    expect(
      parseDemoSignalPayload({
        viewId: VALID_VIEW_ID,
        seq: 2,
        type: "tap",
        target: "publish",
      })
    ).toEqual({
      viewId: VALID_VIEW_ID,
      seq: 2,
      type: "tap",
      target: "publish",
    });

    // Rejections
    expect(parseDemoSignalPayload([])).toBeNull();
    expect(parseDemoSignalPayload(null)).toBeNull();
    expect(
      parseDemoSignalPayload({
        viewId: VALID_VIEW_ID,
        seq: 0,
        type: "open",
        device: "phone",
        extra: 1,
      })
    ).toBeNull();
    expect(
      parseDemoSignalPayload({
        viewId: VALID_VIEW_ID,
        seq: "0",
        type: "open",
        device: "phone",
      })
    ).toBeNull();
    expect(
      parseDemoSignalPayload({
        viewId: VALID_VIEW_ID,
        seq: 1,
        type: "open",
        device: "phone",
      })
    ).toBeNull();
    expect(
      parseDemoSignalPayload({
        viewId: VALID_VIEW_ID,
        seq: 0,
        type: "tap",
        target: "call",
      })
    ).toBeNull();
    expect(
      parseDemoSignalPayload({
        viewId: VALID_VIEW_ID,
        seq: 120,
        type: "tap",
        target: "call",
      })
    ).toBeNull();
    expect(
      parseDemoSignalPayload({
        viewId: VALID_VIEW_ID,
        seq: 1,
        type: "progress",
        visibleMs: 1000,
        scrollPct: 50,
        sections: ["hero", "hero"],
      })
    ).toBeNull();
    expect(
      parseDemoSignalPayload({
        viewId: VALID_VIEW_ID,
        seq: 1,
        type: "progress",
        visibleMs: 1000,
        scrollPct: 50,
        sections: ["unknown_block"],
      })
    ).toBeNull();
  });

  it("evicts expired and oldest keys in BoundedTokenRateLimiter", () => {
    const limiter = new BoundedTokenRateLimiter(1_000, 2, 2);
    expect(limiter.check("tokenA", 100).allowed).toBe(true);
    expect(limiter.check("tokenA", 101).allowed).toBe(true);
    expect(limiter.check("tokenA", 102).allowed).toBe(false);
    expect(limiter.check("tokenB", 103).allowed).toBe(true);
    expect(limiter.size()).toBe(2);

    // Adding a third key evicts oldest when none expired
    expect(limiter.check("tokenC", 104).allowed).toBe(true);
    expect(limiter.size()).toBe(2);

    // Expired entries reset cleanly
    expect(limiter.check("tokenC", 2_000).allowed).toBe(true);
  });
});

describe("POST /api/demos/[token]/signals", () => {
  const originalEnv = { ...process.env };
  const fetchMock = vi.fn();

  beforeEach(() => {
    demoSignalsRateLimiter.reset();
    vi.stubGlobal("fetch", fetchMock);
    fetchMock.mockReset();
    process.env.GROWB_DEMO_API_BASE_URL = "https://api.growbdijital.com";
    process.env.GROWB_DEMO_API_KEY = "server-secret-key";
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    process.env = { ...originalEnv };
    demoSignalsRateLimiter.reset();
  });

  it("forwards valid signal with only Content-Type and x-api-key and returns empty 204 no-store", async () => {
    fetchMock.mockResolvedValueOnce(new Response(null, { status: 204 }));

    const payload = {
      viewId: VALID_VIEW_ID,
      seq: 0,
      type: "open",
      device: "computer",
    };
    const req = makeSignalRequest(JSON.stringify(payload), {
      headers: {
        Cookie: "session=abc",
        "X-Forwarded-For": "1.2.3.4",
        "User-Agent": "SensitiveBrowser/1.0",
        Referer: "https://growbdijital.com/demo/secret",
      },
    });

    const res = await POST(req, { params: { token: VALID_TOKEN } });
    expect(res.status).toBe(204);
    expect(res.headers.get("cache-control")).toBe("no-store");
    expect(res.headers.get("set-cookie")).toBeNull();
    expect(res.headers.get("access-control-allow-origin")).toBeNull();
    expect(await res.text()).toBe("");

    expect(fetchMock).toHaveBeenCalledTimes(1);
    const [url, init] = fetchMock.mock.calls[0] as [string, RequestInit];
    expect(url).toBe(`https://api.growbdijital.com/v1/demos/${VALID_TOKEN}/signals`);
    expect(init.method).toBe("POST");
    expect(init.cache).toBe("no-store");
    expect(init.redirect).toBe("manual");
    expect(init.headers).toEqual({
      "Content-Type": "application/json",
      "x-api-key": "server-secret-key",
    });
    expect(JSON.parse(String(init.body))).toEqual(payload);
  });

  it("returns empty 400 for invalid token, query string, or malformed payload", async () => {
    const validBody = JSON.stringify({
      viewId: VALID_VIEW_ID,
      seq: 0,
      type: "open",
      device: "phone",
    });

    const badToken = await POST(makeSignalRequest(validBody), { params: { token: "short" } });
    expect(badToken.status).toBe(400);
    expect(badToken.headers.get("cache-control")).toBe("no-store");
    expect(await badToken.text()).toBe("");

    const withQuery = await POST(
      makeSignalRequest(validBody, {
        url: `https://growbdijital.com/api/demos/${VALID_TOKEN}/signals?preview=1`,
      }),
      { params: { token: VALID_TOKEN } }
    );
    expect(withQuery.status).toBe(400);

    const extraField = await POST(
      makeSignalRequest(
        JSON.stringify({
          viewId: VALID_VIEW_ID,
          seq: 0,
          type: "open",
          device: "phone",
          preview: false,
        })
      ),
      { params: { token: VALID_TOKEN } }
    );
    expect(extraField.status).toBe(400);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("returns empty 403 for cross-origin Origin or non-same-origin Sec-Fetch-Site", async () => {
    const body = JSON.stringify({
      viewId: VALID_VIEW_ID,
      seq: 0,
      type: "open",
      device: "phone",
    });

    const badOrigin = await POST(
      makeSignalRequest(body, { headers: { Origin: "https://evil.example" } }),
      { params: { token: VALID_TOKEN } }
    );
    expect(badOrigin.status).toBe(403);
    expect(badOrigin.headers.get("cache-control")).toBe("no-store");

    const badFetchSite = await POST(
      makeSignalRequest(body, { headers: { "Sec-Fetch-Site": "cross-site" } }),
      { params: { token: VALID_TOKEN } }
    );
    expect(badFetchSite.status).toBe(403);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("returns empty 415 for non-JSON content-type, non-UTF-8 charset, or compressed body", async () => {
    const body = JSON.stringify({
      viewId: VALID_VIEW_ID,
      seq: 0,
      type: "open",
      device: "phone",
    });

    const textPlain = await POST(
      makeSignalRequest(body, { headers: { "Content-Type": "text/plain" } }),
      { params: { token: VALID_TOKEN } }
    );
    expect(textPlain.status).toBe(415);

    const latin1 = await POST(
      makeSignalRequest(body, { headers: { "Content-Type": "application/json; charset=latin1" } }),
      { params: { token: VALID_TOKEN } }
    );
    expect(latin1.status).toBe(415);

    const gzipped = await POST(
      makeSignalRequest(body, { headers: { "Content-Encoding": "gzip" } }),
      { params: { token: VALID_TOKEN } }
    );
    expect(gzipped.status).toBe(415);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("enforces the 1,024-byte cap with and without Content-Length (413)", async () => {
    const oversizedString = "x".repeat(1025);
    const byContentLength = await POST(
      makeSignalRequest(oversizedString, { headers: { "Content-Length": "1025" } }),
      { params: { token: VALID_TOKEN } }
    );
    expect(byContentLength.status).toBe(413);

    // Stream without Content-Length
    const stream = new ReadableStream<Uint8Array>({
      start(controller) {
        controller.enqueue(new Uint8Array(600).fill(97));
        controller.enqueue(new Uint8Array(500).fill(97));
        controller.close();
      },
    });
    const byStream = await POST(makeSignalRequest(stream), { params: { token: VALID_TOKEN } });
    expect(byStream.status).toBe(413);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("returns empty 204 even when upstream rejects, errors, or is unreachable", async () => {
    const body = JSON.stringify({
      viewId: VALID_VIEW_ID,
      seq: 0,
      type: "open",
      device: "phone",
    });

    fetchMock.mockResolvedValueOnce(
      new Response(JSON.stringify({ code: "DEMO_REVOKED" }), { status: 410 })
    );
    const res410 = await POST(makeSignalRequest(body), { params: { token: VALID_TOKEN } });
    expect(res410.status).toBe(204);
    expect(await res410.text()).toBe("");

    fetchMock.mockRejectedValueOnce(new Error("ECONNREFUSED"));
    const resNet = await POST(makeSignalRequest(body), { params: { token: VALID_TOKEN } });
    expect(resNet.status).toBe(204);
    expect(await resNet.text()).toBe("");
  });

  it("returns empty 429 when token exceeds 1,200 requests per minute", async () => {
    for (let i = 0; i < 1_200; i += 1) {
      demoSignalsRateLimiter.check(VALID_TOKEN);
    }

    const body = JSON.stringify({
      viewId: VALID_VIEW_ID,
      seq: 0,
      type: "open",
      device: "phone",
    });
    const res = await POST(makeSignalRequest(body), { params: { token: VALID_TOKEN } });
    expect(res.status).toBe(429);
    expect(res.headers.get("cache-control")).toBe("no-store");
    expect(Number(res.headers.get("retry-after"))).toBeGreaterThanOrEqual(1);
    expect(fetchMock).not.toHaveBeenCalled();
  });
});
