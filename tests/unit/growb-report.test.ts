import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  getErrorMessageTr,
  getSectionTitleTr,
  getStatusLabelTr,
  normalizeWebsiteUrl,
  REPORT_GOAL_OPTIONS_TR,
  REPORT_SESSION_PREFIX,
  validateTurkishMobilePhone,
} from "@/lib/growb-report-types";
import { POST as createReportHandler } from "@/app/api/reports/route";
import { GET as getJobHandler } from "@/app/api/reports/[id]/route";
import { GET as getScreenshotHandler } from "@/app/api/reports/screenshot/route";

describe("GrowB Report Shared Types & Validators (growb-report-types)", () => {
  describe("normalizeWebsiteUrl", () => {
    it("protokolsüz alan adına otomatik https:// ekler", () => {
      const res = normalizeWebsiteUrl("growbdijital.com");
      expect(res).toEqual({ ok: true, url: "https://growbdijital.com/" });
    });

    it("http ve https protokollerini ve alt yolları korur", () => {
      const res = normalizeWebsiteUrl("http://ornekfirma.com.tr/hakkimizda?ref=test");
      expect(res).toEqual({
        ok: true,
        url: "http://ornekfirma.com.tr/hakkimizda?ref=test",
      });
    });

    it("boş metin, javascript/ftp şemaları ve kimlik bilgisi içeren URL'leri reddeder", () => {
      expect(normalizeWebsiteUrl("").ok).toBe(false);
      expect(normalizeWebsiteUrl("   ").ok).toBe(false);
      expect(normalizeWebsiteUrl("ftp://ornekfirma.com").ok).toBe(false);
      expect(normalizeWebsiteUrl("javascript:alert(1)").ok).toBe(false);
      expect(normalizeWebsiteUrl("https://admin:secret@ornekfirma.com").ok).toBe(false);
    });

    it("localhost, özel IPv4 aralıkları ve TLD eksik adresleri reddeder", () => {
      expect(normalizeWebsiteUrl("http://localhost:3000").ok).toBe(false);
      expect(normalizeWebsiteUrl("http://127.0.0.1:8080").ok).toBe(false);
      expect(normalizeWebsiteUrl("http://192.168.1.1").ok).toBe(false);
      expect(normalizeWebsiteUrl("http://10.0.0.5").ok).toBe(false);
      expect(normalizeWebsiteUrl("http://172.20.0.1").ok).toBe(false);
      expect(normalizeWebsiteUrl("http://169.254.169.254").ok).toBe(false);
      expect(normalizeWebsiteUrl("http://2130706433").ok).toBe(false); // decimal 127.0.0.1
      expect(normalizeWebsiteUrl("https://intranet").ok).toBe(false);
    });
  });

  describe("validateTurkishMobilePhone", () => {
    it("geçerli 11 haneli Türkiye cep numaralarını kabul eder", () => {
      expect(validateTurkishMobilePhone("05321948273")).toEqual({
        ok: true,
        phone: "05321948273",
      });
      expect(validateTurkishMobilePhone("05553332211")).toEqual({
        ok: true,
        phone: "05553332211",
      });
    });

    it("boşluk, tire ve +90 önekini temizleyerek 05XXXXXXXXX formatına dönüştürür", () => {
      expect(validateTurkishMobilePhone("+90 (532) 194-82-73")).toEqual({
        ok: true,
        phone: "05321948273",
      });
      expect(validateTurkishMobilePhone("532 194 82 73")).toEqual({
        ok: true,
        phone: "05321948273",
      });
    });

    it("eksik haneli, 05 ile başlamayan veya harf içeren numaraları reddeder", () => {
      expect(validateTurkishMobilePhone("").ok).toBe(false);
      expect(validateTurkishMobilePhone("123").ok).toBe(false);
      expect(validateTurkishMobilePhone("02123456789").ok).toBe(false);
      expect(validateTurkishMobilePhone("0532194827a").ok).toBe(false);
    });

    it("tekrarlayan rakamları, çiftleri ve ardışık sahte dizileri reddeder", () => {
      expect(validateTurkishMobilePhone("05555555555").ok).toBe(false);
      expect(validateTurkishMobilePhone("05000000000").ok).toBe(false);
      expect(validateTurkishMobilePhone("05321111111").ok).toBe(false);
      expect(validateTurkishMobilePhone("05323232323").ok).toBe(false);
      expect(validateTurkishMobilePhone("05321212121").ok).toBe(false);
      expect(validateTurkishMobilePhone("05123123123").ok).toBe(false);
      expect(validateTurkishMobilePhone("05123456789").ok).toBe(false);
      expect(validateTurkishMobilePhone("05987654321").ok).toBe(false);
      expect(validateTurkishMobilePhone("05321234567").ok).toBe(false);
      expect(validateTurkishMobilePhone("05327654321").ok).toBe(false);
    });
  });

  describe("Türkçe Etiket ve Hata Haritalamaları", () => {
    it("sabitleri ve 5 hedef seçeneğini eksiksiz dışa aktarır", () => {
      expect(REPORT_SESSION_PREFIX).toBe("growb_report_req_");
      expect(REPORT_GOAL_OPTIONS_TR).toHaveLength(5);
    });

    it("bilinen 6 bölüm başlığını ve bilinmeyen bölümleri Türkçeleştirir", () => {
      expect(getSectionTitleTr("overview")).toBe("Genel Bakış");
      expect(getSectionTitleTr("performance")).toBe("Performans ve Hız");
      expect(getSectionTitleTr("search")).toBe("SEO ve Arama Görünürlüğü");
      expect(getSectionTitleTr("accessibility")).toBe("Erişilebilirlik");
      expect(getSectionTitleTr("trust")).toBe("Güven ve Teknik Altyapı");
      expect(getSectionTitleTr("next-steps")).toBe("Sonraki Adımlar");
      expect(getSectionTitleTr("content-quality")).toBe("Content Quality");
    });

    it("durum etiketlerini ve renk tonlarını doğru eşleştirir", () => {
      expect(getStatusLabelTr("good").tone).toBe("good");
      expect(getStatusLabelTr("excellent").tone).toBe("good");
      expect(getStatusLabelTr("needs-improvement").tone).toBe("warning");
      expect(getStatusLabelTr("warning").tone).toBe("warning");
      expect(getStatusLabelTr("poor").tone).toBe("poor");
      expect(getStatusLabelTr("critical").tone).toBe("poor");
      expect(getStatusLabelTr("info").tone).toBe("info");
      expect(getStatusLabelTr("custom-state")).toEqual({
        label: "Custom State",
        tone: "info",
      });
    });

    it("tüm 17 hata kodu için anlamlı Türkçe mesaj döndürür", () => {
      const codes = [
        "VALIDATION_ERROR",
        "INVALID_URL",
        "INVALID_PHONE",
        "INVALID_GOAL",
        "INVALID_SECTOR",
        "UNAUTHORIZED",
        "JOB_NOT_FOUND",
        "NOT_FOUND",
        "REPORT_ALREADY_QUEUED",
        "CONFLICT",
        "DAILY_CAP_REACHED",
        "VISITOR_LIMIT_REACHED",
        "RATE_LIMITED",
        "DATABASE_UNAVAILABLE",
        "HTTP_ERROR",
        "CONFIG_MISSING",
        "UPSTREAM_UNREACHABLE",
      ];
      for (const code of codes) {
        const msg = getErrorMessageTr(code);
        expect(msg.length).toBeGreaterThan(15);
        expect(msg).not.toContain("Analiz işlemi sırasında bir sorun oluştu");
      }
    });
  });
});

describe("GrowB Report API Routes & R2 Screenshot Proxy", () => {
  const originalFetch = global.fetch;
  const originalBaseUrl = process.env.GROWB_REPORT_API_BASE_URL;
  const originalApiKey = process.env.GROWB_REPORT_API_KEY;
  const originalR2Url = process.env.GROWB_REPORT_R2_BASE_URL;

  beforeEach(() => {
    vi.restoreAllMocks();
    process.env.GROWB_REPORT_API_BASE_URL = "http://127.0.0.1:3000///";
    process.env.GROWB_REPORT_API_KEY = "secret-growb-key";
    delete process.env.GROWB_REPORT_R2_BASE_URL;
  });

  afterEach(() => {
    global.fetch = originalFetch;
    if (originalBaseUrl !== undefined) {
      process.env.GROWB_REPORT_API_BASE_URL = originalBaseUrl;
    } else {
      delete process.env.GROWB_REPORT_API_BASE_URL;
    }
    if (originalApiKey !== undefined) {
      process.env.GROWB_REPORT_API_KEY = originalApiKey;
    } else {
      delete process.env.GROWB_REPORT_API_KEY;
    }
    if (originalR2Url !== undefined) {
      process.env.GROWB_REPORT_R2_BASE_URL = originalR2Url;
    } else {
      delete process.env.GROWB_REPORT_R2_BASE_URL;
    }
  });

  describe("POST /api/reports", () => {
    it("API yapılandırması eksikse 503 CONFIG_MISSING döner ve fetch çağırmaz", async () => {
      delete process.env.GROWB_REPORT_API_KEY;
      const fetchSpy = vi.fn();
      global.fetch = fetchSpy;

      const req = new Request("http://localhost:3001/api/reports", {
        method: "POST",
        body: JSON.stringify({
          url: "https://ornekfirma.com",
          phone: "05321948273",
        }),
      });

      const res = await createReportHandler(req);
      expect(res.status).toBe(503);
      const json = await res.json();
      expect(json.code).toBe("CONFIG_MISSING");
      expect(json.messageTr).toContain("Performans analiz servisi");
      expect(fetchSpy).not.toHaveBeenCalled();
    });

    it("boş sector ve goal alanlarını upstream isteğinden çıkarır ve 202 job yanıtını iletir", async () => {
      let capturedUrl = "";
      let capturedHeaders: Record<string, string> = {};
      let capturedBody: Record<string, unknown> = {};

      global.fetch = vi.fn().mockImplementation(async (url: string, init?: RequestInit) => {
        capturedUrl = url;
        capturedHeaders = (init?.headers ?? {}) as Record<string, string>;
        capturedBody = JSON.parse(String(init?.body ?? "{}"));
        return new Response(
          JSON.stringify({
            kind: "job",
            job: {
              id: "12345678-1234-4234-8234-1234567890ab",
              status: "queued",
              url: "https://ornekfirma.com/",
              domain: "ornekfirma.com",
              reportDate: "2026-12-19",
            },
          }),
          { status: 202, headers: { "Content-Type": "application/json" } }
        );
      }) as unknown as typeof fetch;

      const req = new Request("http://localhost:3001/api/reports", {
        method: "POST",
        headers: { "x-forwarded-for": "88.240.10.20" },
        body: JSON.stringify({
          url: "ornekfirma.com",
          phone: "0532 194 82 73",
          sector: "   ",
          goal: "",
        }),
      });

      const res = await createReportHandler(req);
      expect(res.status).toBe(202);
      expect(res.headers.get("cache-control")).toContain("no-store");
      expect(capturedUrl).toBe("http://127.0.0.1:3000/v1/reports");
      expect(capturedHeaders["x-api-key"]).toBe("secret-growb-key");
      expect(capturedHeaders["x-forwarded-for"]).toBe("88.240.10.20");
      expect(capturedBody).toEqual({
        url: "https://ornekfirma.com/",
        phone: "05321948273",
      });
      expect("sector" in capturedBody).toBe(false);
      expect("goal" in capturedBody).toBe(false);

      const json = await res.json();
      expect(json.kind).toBe("job");
      expect(json.job.id).toBe("12345678-1234-4234-8234-1234567890ab");
    });

    it("200 önbellek yanıtında GROWB_REPORT_R2_BASE_URL yoksa screenshotUrl=null, varsa proxy URL döner", async () => {
      const upstreamPayload = {
        kind: "report",
        report: {
          sections: [
            {
              id: "performance",
              score: 91,
              status: "good",
              findings: [{ title: "Hızlı açılış", detail: "LCP süresi ideal." }],
              recommendations: [],
            },
          ],
          screenshotKey: "reports/ornekfirma.com/2026-12-19/mobile.png",
        },
      };

      global.fetch = vi.fn().mockImplementation(
        async () =>
          new Response(JSON.stringify(upstreamPayload), {
            status: 200,
            headers: { "Content-Type": "application/json" },
          })
      ) as unknown as typeof fetch;

      // 1) R2 env tanımsız -> screenshotUrl null olmalı
      const reqWithoutR2 = new Request("http://localhost:3001/api/reports", {
        method: "POST",
        body: JSON.stringify({
          url: "https://ornekfirma.com",
          phone: "05321948273",
          sector: "E-Ticaret",
          goal: "online-sales",
        }),
      });
      const res1 = await createReportHandler(reqWithoutR2);
      expect(res1.status).toBe(200);
      const json1 = await res1.json();
      expect(json1.kind).toBe("report");
      expect(json1.report.screenshotKey).toBe("reports/ornekfirma.com/2026-12-19/mobile.png");
      expect(json1.report.screenshotUrl).toBeNull();

      // 2) R2 env tanımlı -> screenshotUrl proxy adresi olmalı
      process.env.GROWB_REPORT_R2_BASE_URL = "https://pub-example.r2.dev/";
      const reqWithR2 = new Request("http://localhost:3001/api/reports", {
        method: "POST",
        body: JSON.stringify({
          url: "https://ornekfirma.com",
          phone: "05321948273",
        }),
      });
      const res2 = await createReportHandler(reqWithR2);
      expect(res2.status).toBe(200);
      const json2 = await res2.json();
      expect(json2.report.screenshotUrl).toBe(
        `/api/reports/screenshot?key=${encodeURIComponent("reports/ornekfirma.com/2026-12-19/mobile.png")}`
      );
    });

    it("429 VISITOR_LIMIT_REACHED ve 409 REPORT_ALREADY_QUEUED hatalarını Türkçe mesajla iletir", async () => {
      global.fetch = vi.fn().mockImplementation(
        async () =>
          new Response(
            JSON.stringify({
              statusCode: 429,
              code: "VISITOR_LIMIT_REACHED",
              message: "Visitor daily limit reached",
            }),
            { status: 429 }
          )
      ) as unknown as typeof fetch;

      const req = new Request("http://localhost:3001/api/reports", {
        method: "POST",
        body: JSON.stringify({
          url: "https://ornekfirma.com",
          phone: "05553332211",
        }),
      });
      const res = await createReportHandler(req);
      expect(res.status).toBe(429);
      const json = await res.json();
      expect(json.code).toBe("VISITOR_LIMIT_REACHED");
      expect(json.messageTr).toContain("Günlük ücretsiz rapor oluşturma limitinize ulaştınız");
    });
  });

  describe("GET /api/reports/[id]", () => {
    it("geçersiz UUID için 400 VALIDATION_ERROR döner", async () => {
      const req = new Request("http://localhost:3001/api/reports/not-a-uuid");
      const res = await getJobHandler(req, { params: { id: "not-a-uuid" } });
      expect(res.status).toBe(400);
      const json = await res.json();
      expect(json.code).toBe("VALIDATION_ERROR");
    });

    it("başarılı (succeeded) iş için raporu ve R2 kuralına uygun screenshotUrl bilgisini döner", async () => {
      process.env.GROWB_REPORT_R2_BASE_URL = "https://pub-test.r2.dev";
      const jobId = "a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d";

      global.fetch = vi.fn().mockImplementation(
        async () =>
          new Response(
            JSON.stringify({
              id: jobId,
              status: "succeeded",
              url: "https://ornekfirma.com/",
              domain: "ornekfirma.com",
              reportDate: "2026-12-19",
              error: null,
              report: {
                sections: [
                  {
                    id: "overview",
                    score: null,
                    status: "info",
                    findings: [{ title: "Özet", detail: "Site genel durumu iyi." }],
                    recommendations: [],
                  },
                ],
                screenshotKey: "reports/ornekfirma.com/2026-12-19/mobile.png",
              },
            }),
            { status: 200 }
          )
      ) as unknown as typeof fetch;

      const req = new Request(`http://localhost:3001/api/reports/${jobId}`);
      const res = await getJobHandler(req, { params: { id: jobId } });
      expect(res.status).toBe(200);
      expect(res.headers.get("cache-control")).toContain("no-store");
      const json = await res.json();
      expect(json.status).toBe("succeeded");
      expect(json.errorTr).toBeNull();
      expect(json.report.screenshotUrl).toBe(
        `/api/reports/screenshot?key=${encodeURIComponent("reports/ornekfirma.com/2026-12-19/mobile.png")}`
      );
    });

    it("başarısız (failed) iş için anlaşılır Türkçe errorTr üretir", async () => {
      const jobId = "a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d";
      global.fetch = vi.fn().mockImplementation(
        async () =>
          new Response(
            JSON.stringify({
              id: jobId,
              status: "failed",
              url: "https://yavas-site.com/",
              domain: "yavas-site.com",
              reportDate: "2026-12-19",
              error: "Navigation timeout of 30000 ms exceeded",
              report: null,
            }),
            { status: 200 }
          )
      ) as unknown as typeof fetch;

      const req = new Request(`http://localhost:3001/api/reports/${jobId}`);
      const res = await getJobHandler(req, { params: { id: jobId } });
      expect(res.status).toBe(200);
      const json = await res.json();
      expect(json.status).toBe("failed");
      expect(json.errorTr).toContain("yanıt süresi aşıldı");
    });
  });

  describe("GET /api/reports/screenshot", () => {
    it("GROWB_REPORT_R2_BASE_URL tanımlı değilse 404 döner", async () => {
      delete process.env.GROWB_REPORT_R2_BASE_URL;
      const req = new Request(
        "http://localhost:3001/api/reports/screenshot?key=reports/example.com/2026-12-19/mobile.png"
      );
      const res = await getScreenshotHandler(req);
      expect(res.status).toBe(404);
    });

    it("SSRF ve path traversal içeren key parametrelerini 400 ile reddeder", async () => {
      process.env.GROWB_REPORT_R2_BASE_URL = "https://pub-test.r2.dev";
      const fetchSpy = vi.fn();
      global.fetch = fetchSpy;

      const maliciousKeys = [
        "../secret.png",
        "reports/../secret.png",
        "reports//mobile.png",
        "https://evil.com/x.png",
        "/etc/passwd",
        "reports\\mobile.png",
      ];

      for (const badKey of maliciousKeys) {
        const req = new Request(
          `http://localhost:3001/api/reports/screenshot?key=${encodeURIComponent(badKey)}`
        );
        const res = await getScreenshotHandler(req);
        expect(res.status).toBe(400);
      }
      expect(fetchSpy).not.toHaveBeenCalled();
    });

    it("upstream image/* dışında Content-Type dönerse 502 ile reddeder", async () => {
      process.env.GROWB_REPORT_R2_BASE_URL = "https://pub-test.r2.dev";
      global.fetch = vi.fn().mockImplementation(
        async () =>
          new Response("<html>Not an image</html>", {
            status: 200,
            headers: { "Content-Type": "text/html" },
          })
      ) as unknown as typeof fetch;

      const req = new Request(
        "http://localhost:3001/api/reports/screenshot?key=reports/example.com/2026-12-19/mobile.png"
      );
      const res = await getScreenshotHandler(req);
      expect(res.status).toBe(502);
    });

    it("geçerli R2 görselini güvenli image/png başlığıyla stream eder", async () => {
      process.env.GROWB_REPORT_R2_BASE_URL = "https://pub-test.r2.dev///";
      let fetchedR2Url = "";
      const pngBytes = new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10]);

      global.fetch = vi.fn().mockImplementation(async (url: string) => {
        fetchedR2Url = url;
        return new Response(pngBytes, {
          status: 200,
          headers: {
            "Content-Type": "image/png; charset=binary",
            "Content-Length": String(pngBytes.byteLength),
          },
        });
      }) as unknown as typeof fetch;

      const req = new Request(
        "http://localhost:3001/api/reports/screenshot?key=reports/example.com/2026-12-19/mobile.png"
      );
      const res = await getScreenshotHandler(req);
      expect(res.status).toBe(200);
      expect(fetchedR2Url).toBe(
        "https://pub-test.r2.dev/reports/example.com/2026-12-19/mobile.png"
      );
      expect(res.headers.get("content-type")).toBe("image/png");
      expect(res.headers.get("x-content-type-options")).toBe("nosniff");
      const buf = new Uint8Array(await res.arrayBuffer());
      expect(Array.from(buf)).toEqual(Array.from(pngBytes));
    });
  });
});
