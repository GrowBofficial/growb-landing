import React from "react";
import { render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  buildDemoExpiredMessage,
  buildDemoPublishMessage,
  DEMO_CONTACT_CALL_LABEL,
  normalizeTurkishMobileE164,
  parseDemoContact,
  resolveDemoContactLinks,
} from "@/lib/demo-contact";
import { fetchDemoByToken } from "@/lib/growb-demo-server";
import { PublicDemoPayloadSchema, type YolYardimDemoConfig } from "@/lib/growb-demo-types";
import { SITE_CONFIG } from "@/lib/site-config";
import { DemoExpiredState } from "@/components/demo/demo-expired-state";
import { DemoPreviewBar } from "@/components/demo/demo-preview-bar";

const VALID_TOKEN = "aB3dE5fG7hI9jK1lM3nO5p";
const CREATOR_PHONE = "+905550001122";
const CREATOR_WA_DIGITS = "905550001122";

const sampleConfig: YolYardimDemoConfig = {
  schemaVersion: 1,
  sector: "yol_yardim",
  businessName: "Çelik & Yılmaz \"Özel\" 'Şifa' Oto Kurtarma",
  tagline: "Nevşehir ve çevresinde güvenilir çekici ve yol yardım desteği.",
  city: "Nevşehir",
  phone: "0532 111 22 33",
  whatsappPhone: "0532 111 22 33",
  primaryColor: "#1E3A8A",
  accentColor: "#F59E0B",
  is24Hours: true,
  coverageAreas: ["Nevşehir Merkez"],
  services: ["Oto Kurtarma"],
};

describe("Demo creator contact parsing and link resolution (demo-contact)", () => {
  it("normalizeTurkishMobileE164 yalnızca geçerli Türk cep telefonlarını +905XXXXXXXXX biçimine çevirir", () => {
    expect(normalizeTurkishMobileE164("+905550001122")).toBe("+905550001122");
    expect(normalizeTurkishMobileE164("+90 555 000 11 22")).toBe("+905550001122");
    expect(normalizeTurkishMobileE164("0555 000 11 22")).toBe("+905550001122");
    expect(normalizeTurkishMobileE164("05550001122")).toBe("+905550001122");
    expect(normalizeTurkishMobileE164("905550001122")).toBe("+905550001122");
    expect(normalizeTurkishMobileE164("00905550001122")).toBe("+905550001122");
    expect(normalizeTurkishMobileE164("5550001122")).toBe("+905550001122");
    expect(normalizeTurkishMobileE164("+90 (555) 000-11.22")).toBe("+905550001122");

    // Landlines, short codes, foreign numbers, invalid lengths, schemes, and non-strings
    for (const invalid of [
      "+902121112233",
      "0212 111 22 33",
      "03842131234",
      "444 1 234",
      "+4915123456789",
      "+14155552671",
      "+90555000112",
      "+9055500011223",
      "tel:+905550001122",
      "javascript:alert(1)",
      "+90555abc1122",
      "+905550001122\r\n",
      "+905550001122\0",
      "+90+5550001122",
      "",
      "   ",
      null,
      undefined,
      905550001122,
      { phone: "+905550001122" },
    ]) {
      expect(normalizeTurkishMobileE164(invalid), String(invalid)).toBeNull();
    }
  });

  it("parseDemoContact bozuk veya geçersiz contact değerlerini hata fırlatmadan null yapar", () => {
    expect(parseDemoContact({ phone: "+905550001122" })).toEqual({ phone: "+905550001122" });
    expect(parseDemoContact({ phone: "0555 000 11 22" })).toEqual({ phone: "+905550001122" });

    for (const bad of [
      undefined,
      null,
      "",
      "invalid",
      123,
      [],
      {},
      { phone: null },
      { phone: "+902121112233" },
      { phone: "javascript:alert(1)" },
    ]) {
      expect(parseDemoContact(bad)).toBeNull();
    }
  });

  it("PublicDemoPayloadSchema eksik, null veya geçersiz contact yüzünden asla hata vermez", () => {
    const base = {
      token: VALID_TOKEN,
      sector: "yol_yardim",
      businessName: sampleConfig.businessName,
      config: sampleConfig,
      expiresAt: new Date(Date.now() + 3600_000).toISOString(),
      remainingSeconds: 3600,
    };

    const withValid = PublicDemoPayloadSchema.safeParse({
      ...base,
      contact: { phone: CREATOR_PHONE },
    });
    expect(withValid.success).toBe(true);
    if (withValid.success) {
      expect(withValid.data.contact).toEqual({ phone: CREATOR_PHONE });
    }

    for (const badContact of [
      undefined,
      null,
      "not-an-object",
      123,
      [],
      {},
      { phone: "+902121112233" },
      { phone: "bad" },
    ]) {
      const parsed = PublicDemoPayloadSchema.safeParse({
        ...base,
        ...(badContact !== undefined ? { contact: badContact } : {}),
      });
      expect(parsed.success, JSON.stringify(badContact)).toBe(true);
      if (parsed.success) {
        expect(parsed.data.contact).toBeUndefined();
      }
    }
  });

  it("resolveDemoContactLinks Türkçe karakter, &, tek ve çift tırnaklı işletme adını doğru kodlar", () => {
    const businessName = "ĞÜŞİÖÇ & \"Özel\" 'Şifa' İşletmesi";
    const message = buildDemoPublishMessage(businessName);
    expect(message).toBe(
      "Merhaba, ĞÜŞİÖÇ & \"Özel\" 'Şifa' İşletmesi için hazırladığınız siteyi yayına almak istiyorum."
    );

    const creatorLinks = resolveDemoContactLinks({ phone: CREATOR_PHONE }, message);
    expect(creatorLinks.hasCreatorContact).toBe(true);
    expect(creatorLinks.telHref).toBe(`tel:${CREATOR_PHONE}`);
    expect(creatorLinks.whatsappHref).toMatch(
      new RegExp(`^https://wa\\.me/${CREATOR_WA_DIGITS}\\?text=`)
    );
    expect(creatorLinks.whatsappHref).toContain("%26");
    expect(creatorLinks.whatsappHref).toContain("%22");
    expect(creatorLinks.whatsappHref).toContain("%27");

    const parsedUrl = new URL(creatorLinks.whatsappHref);
    expect(parsedUrl.searchParams.get("text")).toBe(message);

    const fallbackLinks = resolveDemoContactLinks(null, message);
    expect(fallbackLinks.hasCreatorContact).toBe(false);
    expect(fallbackLinks.telHref).toBeNull();
    expect(fallbackLinks.whatsappHref).toMatch(
      new RegExp(`^https://wa\\.me/${SITE_CONFIG.whatsappNumber}\\?text=`)
    );
    expect(new URL(fallbackLinks.whatsappHref).searchParams.get("text")).toBe(message);
  });
});

describe("fetchDemoByToken contact contract (200 & 410)", () => {
  const originalEnv = { ...process.env };
  const fetchMock = vi.fn();

  beforeEach(() => {
    vi.stubGlobal("fetch", fetchMock);
    fetchMock.mockReset();
    process.env.GROWB_DEMO_API_BASE_URL = "https://api.growbdijital.com";
    process.env.GROWB_DEMO_API_KEY = "test-demo-key";
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    process.env = { ...originalEnv };
    vi.restoreAllMocks();
  });

  it("200 yanıtında geçerli contact bilgisini döner, geçersiz contact geldiğinde hata sayfasına düşmez", async () => {
    const warnSpy = vi.spyOn(console, "warn").mockImplementation(() => {});
    const basePayload = {
      token: VALID_TOKEN,
      sector: "yol_yardim",
      businessName: sampleConfig.businessName,
      config: sampleConfig,
      expiresAt: new Date(Date.now() + 3600_000).toISOString(),
      remainingSeconds: 3600,
    };

    fetchMock.mockResolvedValueOnce(
      new Response(JSON.stringify({ ...basePayload, contact: { phone: CREATOR_PHONE } }), {
        status: 200,
      })
    );
    const okWithContact = await fetchDemoByToken(VALID_TOKEN);
    expect(okWithContact.status).toBe("ok");
    if (okWithContact.status === "ok") {
      expect(okWithContact.demo.contact).toEqual({ phone: CREATOR_PHONE });
    }

    fetchMock.mockResolvedValueOnce(
      new Response(JSON.stringify({ ...basePayload, contact: { phone: "+902121112233" } }), {
        status: 200,
      })
    );
    const okBadContact = await fetchDemoByToken(VALID_TOKEN);
    expect(okBadContact.status).toBe("ok");
    if (okBadContact.status === "ok") {
      expect(okBadContact.demo.contact).toBeUndefined();
    }

    expect(warnSpy).not.toHaveBeenCalled();
  });

  it("410 DEMO_EXPIRED ve DEMO_REVOKED yanıtlarında contact bilgisini taşır ve bozuk değerde hata vermez", async () => {
    fetchMock.mockResolvedValueOnce(
      new Response(JSON.stringify({ code: "DEMO_EXPIRED", contact: { phone: CREATOR_PHONE } }), {
        status: 410,
      })
    );
    expect(await fetchDemoByToken(VALID_TOKEN)).toEqual({
      status: "expired",
      code: "DEMO_EXPIRED",
      contact: { phone: CREATOR_PHONE },
    });

    fetchMock.mockResolvedValueOnce(
      new Response(JSON.stringify({ code: "DEMO_REVOKED", contact: { phone: CREATOR_PHONE } }), {
        status: 410,
      })
    );
    expect(await fetchDemoByToken(VALID_TOKEN)).toEqual({
      status: "expired",
      code: "DEMO_REVOKED",
      contact: { phone: CREATOR_PHONE },
    });

    fetchMock.mockResolvedValueOnce(
      new Response(JSON.stringify({ code: "DEMO_EXPIRED", contact: { phone: "02121112233" } }), {
        status: 410,
      })
    );
    expect(await fetchDemoByToken(VALID_TOKEN)).toEqual({
      status: "expired",
      code: "DEMO_EXPIRED",
    });
  });
});

describe("DemoPreviewBar & DemoExpiredState creator contact UI", () => {
  it("DemoPreviewBar contact varken hazırlayanın WhatsApp ve tel linklerini sunar, numarayı metin olarak yazmaz", () => {
    const { container } = render(
      <DemoPreviewBar
        businessName={sampleConfig.businessName}
        expiresAt={new Date(Date.now() + 47 * 3600_000 + 12 * 60_000).toISOString()}
        remainingSeconds={47 * 3600 + 12 * 60}
        contact={{ phone: CREATOR_PHONE }}
      />
    );

    const publishLink = screen.getByRole("link", { name: /Bu siteyi yayına al/ });
    const href = publishLink.getAttribute("href") ?? "";
    expect(href).toMatch(new RegExp(`^https://wa\\.me/${CREATOR_WA_DIGITS}\\?text=`));
    expect(new URL(href).searchParams.get("text")).toBe(
      `Merhaba, ${sampleConfig.businessName} için hazırladığınız siteyi yayına almak istiyorum.`
    );

    const callLink = screen.getByRole("link", { name: DEMO_CONTACT_CALL_LABEL });
    expect(callLink.getAttribute("href")).toBe(`tel:${CREATOR_PHONE}`);

    // Number must appear ONLY in href attributes, never in visible text
    expect(container.textContent).not.toContain("5550001122");
    expect(container.textContent).not.toContain("555 000 11 22");
  });

  it("DemoPreviewBar contact yokken veya geçersizken GrowB WhatsApp'a döner ve tel butonu göstermez", () => {
    const { rerender } = render(
      <DemoPreviewBar
        businessName="Kapadokya Oto Kurtarma"
        expiresAt={new Date(Date.now() + 3600_000).toISOString()}
        remainingSeconds={3600}
      />
    );

    const publishLink = screen.getByRole("link", { name: /Bu siteyi yayına al/ });
    expect(publishLink.getAttribute("href")).toMatch(
      new RegExp(`^https://wa\\.me/${SITE_CONFIG.whatsappNumber}\\?text=`)
    );
    expect(screen.queryByRole("link", { name: DEMO_CONTACT_CALL_LABEL })).toBeNull();

    rerender(
      <DemoPreviewBar
        businessName="Kapadokya Oto Kurtarma"
        expiresAt={new Date(Date.now() + 3600_000).toISOString()}
        remainingSeconds={3600}
        contact={{ phone: "02121112233" }}
      />
    );
    expect(screen.queryByRole("link", { name: DEMO_CONTACT_CALL_LABEL })).toBeNull();
    expect(screen.getByRole("link", { name: /Bu siteyi yayına al/ }).getAttribute("href")).toMatch(
      new RegExp(`^https://wa\\.me/${SITE_CONFIG.whatsappNumber}\\?text=`)
    );
  });

  it("DemoExpiredState contact varken işletme adı olmadan hazırlayana yönlendirir ve numarayı metinde göstermez", () => {
    const { container, rerender } = render(
      <DemoExpiredState code="DEMO_EXPIRED" contact={{ phone: CREATOR_PHONE }} />
    );

    const waLink = screen.getByRole("link", { name: /Yeni Önizleme Talep Et/ });
    const expiredHref = waLink.getAttribute("href") ?? "";
    expect(expiredHref).toMatch(new RegExp(`^https://wa\\.me/${CREATOR_WA_DIGITS}\\?text=`));
    expect(new URL(expiredHref).searchParams.get("text")).toBe(
      buildDemoExpiredMessage("DEMO_EXPIRED")
    );

    const callLink = screen.getByRole("link", { name: DEMO_CONTACT_CALL_LABEL });
    expect(callLink.getAttribute("href")).toBe(`tel:${CREATOR_PHONE}`);
    expect(container.textContent).not.toContain("5550001122");

    rerender(<DemoExpiredState code="DEMO_REVOKED" contact={{ phone: CREATOR_PHONE }} />);
    const revokedHref =
      screen.getByRole("link", { name: /Yeni Önizleme Talep Et/ }).getAttribute("href") ?? "";
    expect(revokedHref).toMatch(new RegExp(`^https://wa\\.me/${CREATOR_WA_DIGITS}\\?text=`));
    expect(new URL(revokedHref).searchParams.get("text")).toBe(
      buildDemoExpiredMessage("DEMO_REVOKED")
    );

    rerender(<DemoExpiredState code="DEMO_EXPIRED" />);
    expect(
      screen.getByRole("link", { name: /Yeni Önizleme Talep Et/ }).getAttribute("href")
    ).toMatch(new RegExp(`^https://wa\\.me/${SITE_CONFIG.whatsappNumber}\\?text=`));
    expect(screen.queryByRole("link", { name: DEMO_CONTACT_CALL_LABEL })).toBeNull();
  });
});
