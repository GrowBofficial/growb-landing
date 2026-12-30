import React from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { NextRequest } from "next/server";
import { middleware } from "@/middleware";
import {
  DEFAULT_PANEL_FRAME_ANCESTOR,
  parseReportFrameAncestors,
  resolveFramingHeaders,
} from "@/lib/security-headers";
import { fetchReportById } from "@/lib/growb-report-server";
import { ReportDashboard } from "@/components/report-view/report-dashboard";
import { ReportByIdError } from "@/components/report-view/report-by-id-error";
import { ReportPanelFrameBridge } from "@/components/report-view/report-panel-frame-bridge";
import type { ClientReportDocument } from "@/lib/growb-report-types";

const SAMPLE_UUID = "550e8400-e29b-41d4-a716-446655440000";

const SAMPLE_REPORT: ClientReportDocument = {
  screenshotKey: null,
  screenshotUrl: null,
  sections: [
    {
      id: "performance",
      score: 62,
      status: "needs-improvement",
      findings: [{ title: "LCP yüksek", detail: "Ana görsel geç yükleniyor." }],
      recommendations: [{ title: "Görselleri sıkıştır", detail: "WebP/AVIF kullanın." }],
    },
    {
      id: "search",
      score: 88,
      status: "good",
      findings: [{ title: "Meta etiketleri tam", detail: "Başlık ve açıklamalar uygun." }],
      recommendations: [],
    },
  ],
};

describe("Framing & Security Headers (middleware & security-headers)", () => {
  const originalEnv = { ...process.env };

  beforeEach(() => {
    delete process.env.REPORT_FRAME_ANCESTORS;
  });

  afterEach(() => {
    process.env = { ...originalEnv };
  });

  it("allows only https://admin.growbdijital.com and omits X-Frame-Options on /rapor/<id>?gorunum=panel", () => {
    const req = new NextRequest(`https://growbdijital.com/rapor/${SAMPLE_UUID}?gorunum=panel`);
    const res = middleware(req);

    expect(res.headers.get("x-frame-options")).toBeNull();
    const csp = res.headers.get("content-security-policy") ?? "";
    expect(csp).toContain(`frame-ancestors ${DEFAULT_PANEL_FRAME_ANCESTOR};`);
    expect(csp).not.toContain("frame-ancestors 'self'");
  });

  it("appends valid origins from REPORT_FRAME_ANCESTORS on /rapor/<id>?gorunum=panel and ignores invalid values", () => {
    process.env.REPORT_FRAME_ANCESTORS =
      "http://localhost:3002, https://admin.growbdijital.com javascript:alert(1) not-a-url http://127.0.0.1:4000/path";

    const req = new NextRequest(`https://growbdijital.com/rapor/${SAMPLE_UUID}?gorunum=panel`);
    const res = middleware(req);

    expect(res.headers.get("x-frame-options")).toBeNull();
    const csp = res.headers.get("content-security-policy") ?? "";
    expect(csp).toContain(
      "frame-ancestors https://admin.growbdijital.com http://localhost:3002 http://127.0.0.1:4000;"
    );
  });

  it("keeps public /rapor/<id> without ?gorunum=panel protected with SAMEORIGIN and frame-ancestors 'self'", () => {
    const req = new NextRequest(`https://growbdijital.com/rapor/${SAMPLE_UUID}`);
    const res = middleware(req);

    expect(res.headers.get("x-frame-options")).toBe("SAMEORIGIN");
    const csp = res.headers.get("content-security-policy") ?? "";
    expect(csp).toContain("frame-ancestors 'self';");
  });

  it("keeps other pages protected even if ?gorunum=panel is passed", () => {
    for (const url of [
      "https://growbdijital.com/",
      "https://growbdijital.com/fiyatlar",
      "https://growbdijital.com/rapor?id=" + SAMPLE_UUID,
      "https://growbdijital.com/rapor?gorunum=panel",
      `https://growbdijital.com/rapor/${SAMPLE_UUID}?gorunum=other`,
      `https://growbdijital.com/rapor/${SAMPLE_UUID}/extra?gorunum=panel`,
    ]) {
      const req = new NextRequest(url);
      const res = middleware(req);
      expect(res.headers.get("x-frame-options")).toBe("SAMEORIGIN");
      expect(res.headers.get("content-security-policy")).toContain("frame-ancestors 'self';");
    }
  });

  it("parseReportFrameAncestors deduplicates and strips paths", () => {
    expect(parseReportFrameAncestors("")).toEqual(["https://admin.growbdijital.com"]);
    expect(
      parseReportFrameAncestors("http://localhost:3002/foo http://localhost:3002/bar")
    ).toEqual(["https://admin.growbdijital.com", "http://localhost:3002"]);
  });

  it("resolveFramingHeaders excludes unsafe-eval in production mode", () => {
    const res = resolveFramingHeaders({
      pathname: `/rapor/${SAMPLE_UUID}`,
      searchParams: new URLSearchParams("gorunum=panel"),
      isDev: false,
    });
    expect(res.xFrameOptions).toBeNull();
    expect(res.contentSecurityPolicy).not.toContain("'unsafe-eval'");
  });
});

describe("fetchReportById (server-only API contract)", () => {
  const originalEnv = { ...process.env };
  const originalFetch = global.fetch;

  beforeEach(() => {
    process.env.GROWB_REPORT_API_BASE_URL = "http://127.0.0.1:4999";
    process.env.GROWB_REPORT_API_KEY = "test-secret-key";
    delete process.env.GROWB_REPORT_R2_BASE_URL;
  });

  afterEach(() => {
    process.env = { ...originalEnv };
    global.fetch = originalFetch;
    vi.restoreAllMocks();
  });

  it("rejects non-UUID reportId without calling upstream", async () => {
    const fetchSpy = vi.fn();
    global.fetch = fetchSpy as unknown as typeof fetch;

    const result = await fetchReportById("not-a-uuid");
    expect(result).toEqual({ status: "not_found", code: "VALIDATION_ERROR" });
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it("fetches GET /v1/reports/by-id/:reportId with x-api-key and normalizes 200 payload", async () => {
    const fetchSpy = vi.fn().mockResolvedValue(
      new Response(
        JSON.stringify({
          id: SAMPLE_UUID,
          url: "https://ornekfirma.com",
          domain: "ornekfirma.com",
          reportDate: "2026-12-30",
          report: {
            sections: SAMPLE_REPORT.sections,
            screenshotKey: null,
          },
        }),
        { status: 200, headers: { "Content-Type": "application/json" } }
      )
    );
    global.fetch = fetchSpy as unknown as typeof fetch;

    const result = await fetchReportById(SAMPLE_UUID);
    expect(fetchSpy).toHaveBeenCalledTimes(1);
    const [calledUrl, calledInit] = fetchSpy.mock.calls[0] as [string, RequestInit];
    expect(calledUrl).toBe(`http://127.0.0.1:4999/v1/reports/by-id/${SAMPLE_UUID}`);
    expect((calledInit.headers as Record<string, string>)["x-api-key"]).toBe("test-secret-key");

    expect(result.status).toBe("ok");
    if (result.status === "ok") {
      expect(result.data.id).toBe(SAMPLE_UUID);
      expect(result.data.domain).toBe("ornekfirma.com");
      expect(result.data.reportDate).toBe("2026-12-30");
      expect(result.data.report.sections).toHaveLength(2);
    }
  });

  it("returns not_found on 404 REPORT_NOT_FOUND", async () => {
    global.fetch = vi.fn().mockResolvedValue(
      new Response(JSON.stringify({ code: "REPORT_NOT_FOUND", message: "Not found" }), {
        status: 404,
      })
    ) as unknown as typeof fetch;

    const result = await fetchReportById(SAMPLE_UUID);
    expect(result).toEqual({ status: "not_found", code: "REPORT_NOT_FOUND" });
  });

  it("returns error when upstream is unreachable", async () => {
    global.fetch = vi.fn().mockRejectedValue(new Error("ECONNREFUSED")) as unknown as typeof fetch;

    const result = await fetchReportById(SAMPLE_UUID);
    expect(result).toEqual({ status: "error", code: "UPSTREAM_UNREACHABLE" });
  });
});

describe("ReportDashboard & ReportByIdError (panel vs public variants)", () => {
  it("hides contact CTAs and lowest-metric modal in panel mode while keeping the PDF button", () => {
    render(
      <ReportDashboard
        report={SAMPLE_REPORT}
        url="https://ornekfirma.com"
        domain="ornekfirma.com"
        reportDate="2026-12-30"
        variant="panel"
      />
    );

    expect(screen.getByTestId("report-dashboard")).toBeInTheDocument();
    expect(screen.getByTestId("report-pdf-download-btn")).toBeInTheDocument();
    expect(screen.queryByTestId("report-lowest-metric-modal")).not.toBeInTheDocument();
    expect(screen.queryByText("Uzmanla Raporu Değerlendir")).not.toBeInTheDocument();
    expect(screen.queryByText("Başka Site Analiz Et")).not.toBeInTheDocument();
  });

  it("shows contact CTA in public mode", () => {
    render(
      <ReportDashboard
        report={SAMPLE_REPORT}
        url="https://ornekfirma.com"
        domain="ornekfirma.com"
        reportDate="2026-12-30"
        variant="public"
      />
    );

    expect(screen.getByText("Uzmanla Raporu Değerlendir")).toBeInTheDocument();
    expect(screen.getByTestId("report-lowest-metric-modal")).toBeInTheDocument();
  });

  it("renders ReportByIdError without contact buttons in panel mode", () => {
    render(<ReportByIdError kind="not_found" variant="panel" />);
    expect(screen.getByText("Rapor Bulunamadı")).toBeInTheDocument();
    expect(screen.queryByText("Ekibimize Ulaşın")).not.toBeInTheDocument();
    expect(screen.queryByText("Ana Sayfaya Dön")).not.toBeInTheDocument();
  });
});

describe("ReportPanelFrameBridge postMessage contract", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("posts exact { type, status, height } message to parent and updates on resize", () => {
    const postMessageSpy = vi.fn();
    const originalParent = window.parent;

    Object.defineProperty(window, "parent", {
      configurable: true,
      value: { postMessage: postMessageSpy },
    });

    const resizeCallbacks: ResizeObserverCallback[] = [];
    const originalRO = global.ResizeObserver;
    class MockResizeObserver {
      constructor(cb: ResizeObserverCallback) {
        resizeCallbacks.push(cb);
      }
      observe() {}
      disconnect() {}
      unobserve() {}
    }
    global.ResizeObserver = MockResizeObserver as unknown as typeof ResizeObserver;

    let mockHeight = 640;
    const rectSpy = vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockImplementation(
      () =>
        ({
          height: mockHeight,
          width: 800,
          top: 0,
          left: 0,
          bottom: mockHeight,
          right: 800,
          x: 0,
          y: 0,
          toJSON: () => {},
        }) as DOMRect
    );

    try {
      render(
        <ReportPanelFrameBridge status="ready" allowedOrigins={["https://admin.growbdijital.com"]}>
          <div>Rapor İçeriği</div>
        </ReportPanelFrameBridge>
      );

      expect(postMessageSpy).toHaveBeenCalledTimes(1);
      const [firstMsg, firstOrigin] = postMessageSpy.mock.calls[0] as [
        Record<string, unknown>,
        string,
      ];
      expect(Object.keys(firstMsg).sort()).toEqual(["height", "status", "type"]);
      expect(firstMsg).toEqual({
        type: "growb-report",
        status: "ready",
        height: 640,
      });
      expect(firstOrigin).toBe("https://admin.growbdijital.com");

      // Simulate height change
      mockHeight = 912;
      resizeCallbacks.forEach((cb) => cb([], {} as ResizeObserver));

      expect(postMessageSpy).toHaveBeenCalledTimes(2);
      expect(postMessageSpy.mock.calls[1]?.[0]).toEqual({
        type: "growb-report",
        status: "ready",
        height: 912,
      });
    } finally {
      rectSpy.mockRestore();
      global.ResizeObserver = originalRO;
      Object.defineProperty(window, "parent", {
        configurable: true,
        value: originalParent,
      });
    }
  });
});
