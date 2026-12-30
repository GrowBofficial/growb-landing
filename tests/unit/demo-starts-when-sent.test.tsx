import React from "react";
import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import {
  DemoSiteConfigSchema,
  PublicDemoPayloadSchema,
  type DemoSiteConfig,
  type DisKlinigiDemoConfig,
  type EgitimDemoConfig,
  type ETicaretDemoConfig,
  type GayrimenkulDemoConfig,
  type SaglikDemoConfig,
  type TasimacilikDemoConfig,
  type UretimIhracatDemoConfig,
  type YapiIsMakinesiDemoConfig,
  type YolYardimDemoConfig,
} from "@/lib/growb-demo-types";
import { DEMO_STARTS_WHEN_SENT_LABEL, DemoPreviewBar } from "@/components/demo/demo-preview-bar";
import { DisKlinigiTemplate } from "@/components/demo/dis-klinigi-template";
import { ETicaretTemplate } from "@/components/demo/e-ticaret/e-ticaret-template";
import { EgitimTemplate } from "@/components/demo/egitim/egitim-template";
import { GayrimenkulTemplate } from "@/components/demo/gayrimenkul-template";
import { SaglikTemplate } from "@/components/demo/saglik-template";
import { TasimacilikTemplate } from "@/components/demo/tasimacilik-template";
import { UretimIhracatTemplate } from "@/components/demo/uretim-ihracat/uretim-ihracat-template";
import { YapiIsMakinesiTemplate } from "@/components/demo/yapi-is-makinesi-template";
import { YolYardimTemplate } from "@/components/demo/yol-yardim-template";

const VALID_TOKEN = "aB3dE5fG7hI9jK1lM3nO5p";

const baseMinimalFields = {
  schemaVersion: 1 as const,
  businessName: "Sade İşletme",
  tagline: "Kısa ve net tanıtım cümlesi.",
  city: "Nevşehir",
  phone: "0532 111 22 33",
  primaryColor: "#1D4E4F",
  accentColor: "#D97706",
};

const minimalConfigs = {
  yol_yardim: {
    ...baseMinimalFields,
    sector: "yol_yardim",
    is24Hours: false,
    coverageAreas: [],
    services: [],
  } satisfies YolYardimDemoConfig,
  tasimacilik: {
    ...baseMinimalFields,
    sector: "tasimacilik",
    serviceModes: [],
    routes: [],
    hasInsuredShipping: false,
    hasElevatorService: false,
    hasPackagingService: false,
  } satisfies TasimacilikDemoConfig,
  saglik: {
    ...baseMinimalFields,
    sector: "saglik",
    services: ["Genel Muayene"],
  } satisfies SaglikDemoConfig,
  yapi_is_makinesi: {
    ...baseMinimalFields,
    sector: "yapi_is_makinesi",
    services: ["Hafriyat"],
    coverageAreas: ["Nevşehir Merkez"],
    hasFreeSurvey: false,
  } satisfies YapiIsMakinesiDemoConfig,
  dis_klinigi: {
    ...baseMinimalFields,
    sector: "dis_klinigi",
    services: ["Genel Diş Muayenesi"],
  } satisfies DisKlinigiDemoConfig,
  gayrimenkul: {
    ...baseMinimalFields,
    sector: "gayrimenkul",
    services: ["Konut Danışmanlığı"],
    coverageAreas: ["Nevşehir Merkez"],
  } satisfies GayrimenkulDemoConfig,
  e_ticaret: {
    ...baseMinimalFields,
    sector: "e_ticaret",
    categories: ["Doğal Ürünler"],
  } satisfies ETicaretDemoConfig,
  egitim: {
    ...baseMinimalFields,
    sector: "egitim",
    courses: ["İngilizce Konuşma"],
    hasTrialLesson: false,
  } satisfies EgitimDemoConfig,
  uretim_ihracat: {
    ...baseMinimalFields,
    sector: "uretim_ihracat",
    products: ["Paslanmaz Tank"],
  } satisfies UretimIhracatDemoConfig,
} satisfies Record<DemoSiteConfig["sector"], DemoSiteConfig>;

function renderTemplate(config: DemoSiteConfig) {
  switch (config.sector) {
    case "yol_yardim":
      return render(<YolYardimTemplate config={config} />);
    case "tasimacilik":
      return render(<TasimacilikTemplate config={config} />);
    case "saglik":
      return render(<SaglikTemplate config={config} />);
    case "yapi_is_makinesi":
      return render(<YapiIsMakinesiTemplate config={config} />);
    case "dis_klinigi":
      return render(<DisKlinigiTemplate config={config} />);
    case "gayrimenkul":
      return render(<GayrimenkulTemplate config={config} />);
    case "e_ticaret":
      return render(<ETicaretTemplate config={config} />);
    case "egitim":
      return render(<EgitimTemplate config={config} />);
    case "uretim_ihracat":
      return render(<UretimIhracatTemplate config={config} />);
  }
}

describe("startsWhenSent schema & DemoPreviewBar behavior", () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it("PublicDemoPayloadSchema accepts startsWhenSent true, false, and missing", () => {
    const basePayload = {
      token: VALID_TOKEN,
      sector: "yol_yardim" as const,
      businessName: "Sade İşletme",
      config: minimalConfigs.yol_yardim,
      expiresAt: "2099-01-01T00:00:00.000Z",
      remainingSeconds: 172_800,
    };

    const whenTrue = PublicDemoPayloadSchema.safeParse({ ...basePayload, startsWhenSent: true });
    expect(whenTrue.success).toBe(true);
    if (whenTrue.success) expect(whenTrue.data.startsWhenSent).toBe(true);

    const whenFalse = PublicDemoPayloadSchema.safeParse({ ...basePayload, startsWhenSent: false });
    expect(whenFalse.success).toBe(true);
    if (whenFalse.success) expect(whenFalse.data.startsWhenSent).toBe(false);

    const whenMissing = PublicDemoPayloadSchema.safeParse(basePayload);
    expect(whenMissing.success).toBe(true);
    if (whenMissing.success) expect(whenMissing.data.startsWhenSent).toBeUndefined();
  });

  it("shows '48 saat, gönderilince başlar', never expires in the browser, and keeps publish CTA following contact when startsWhenSent is true", () => {
    vi.useFakeTimers();

    render(
      <DemoPreviewBar
        businessName="Sade İşletme"
        expiresAt="2020-01-01T00:00:00.000Z"
        remainingSeconds={0}
        startsWhenSent={true}
        contact={{ phone: "+905551112233" }}
      />
    );

    expect(screen.getByText(DEMO_STARTS_WHEN_SENT_LABEL)).toBeInTheDocument();
    expect(screen.queryByText(/Kalan süre/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Süresi doldu/i)).not.toBeInTheDocument();

    act(() => {
      vi.advanceTimersByTime(100 * 3600 * 1000);
    });

    expect(screen.getByText(DEMO_STARTS_WHEN_SENT_LABEL)).toBeInTheDocument();
    expect(screen.queryByText(/Süresi doldu/i)).not.toBeInTheDocument();

    const publishLink = screen.getByRole("link", { name: /Bu siteyi yayına al/i });
    expect(publishLink).toHaveAttribute(
      "href",
      expect.stringContaining("https://wa.me/905551112233")
    );
    expect(publishLink).toHaveAttribute("data-demo-signal-tap", "publish");

    const callLink = screen.getByRole("link", { name: /Siteyi hazırlayanı ara/i });
    expect(callLink).toHaveAttribute("href", "tel:+905551112233");
  });

  it("behaves as today when startsWhenSent is false or missing", () => {
    vi.useFakeTimers();
    const now = new Date("2026-12-30T12:00:00.000Z");
    vi.setSystemTime(now);

    const { rerender } = render(
      <DemoPreviewBar
        businessName="Sade İşletme"
        expiresAt={new Date(now.getTime() + 60_000).toISOString()}
        remainingSeconds={60}
        startsWhenSent={false}
      />
    );

    expect(screen.getByText("1 dk")).toBeInTheDocument();
    expect(screen.queryByText(DEMO_STARTS_WHEN_SENT_LABEL)).not.toBeInTheDocument();

    act(() => {
      vi.advanceTimersByTime(90_000);
    });
    expect(screen.getByText("Süresi doldu")).toBeInTheDocument();

    rerender(
      <DemoPreviewBar
        businessName="Sade İşletme"
        expiresAt={new Date(now.getTime() + 47 * 3600_000).toISOString()}
        remainingSeconds={47 * 3600}
      />
    );

    act(() => {
      vi.advanceTimersByTime(30_000);
    });
    expect(screen.queryByText(DEMO_STARTS_WHEN_SENT_LABEL)).not.toBeInTheDocument();
    expect(screen.getByText(/46 sa/i)).toBeInTheDocument();
  });
});

describe("Minimal-fact demos render cleanly across all nine sectors", () => {
  it("accepts omitted routes/serviceModes/coverageAreas/services in yol_yardim and tasimacilik schemas", () => {
    const { coverageAreas: _ca, services: _sv, ...yyWithoutLists } = minimalConfigs.yol_yardim;
    const parsedYy = DemoSiteConfigSchema.safeParse(yyWithoutLists);
    expect(parsedYy.success).toBe(true);
    if (parsedYy.success && parsedYy.data.sector === "yol_yardim") {
      expect(parsedYy.data.coverageAreas).toEqual([]);
      expect(parsedYy.data.services).toEqual([]);
    }

    const { serviceModes: _sm, routes: _rt, ...tsWithoutLists } = minimalConfigs.tasimacilik;
    const parsedTs = DemoSiteConfigSchema.safeParse(tsWithoutLists);
    expect(parsedTs.success).toBe(true);
    if (parsedTs.success && parsedTs.data.sector === "tasimacilik") {
      expect(parsedTs.data.serviceModes).toEqual([]);
      expect(parsedTs.data.routes).toEqual([]);
    }
  });

  it.each(Object.entries(minimalConfigs))(
    "%s renders with minimal facts, omits empty optional sections, and has no broken anchor links",
    (_sector, config) => {
      const parsed = DemoSiteConfigSchema.safeParse(config);
      expect(parsed.success).toBe(true);

      const { container } = renderTemplate(config);

      // Optional "about" section is omitted in every sector when aboutText & trustBadges are absent
      expect(container.querySelector("#hakkimizda")).toBeNull();

      // Every rendered <section> has meaningful text content (no empty headings or empty shells)
      const sections = Array.from(container.querySelectorAll("section"));
      expect(sections.length).toBeGreaterThan(0);
      for (const section of sections) {
        const text = section.textContent?.trim() ?? "";
        expect(text.length).toBeGreaterThan(10);
      }

      // Every internal #anchor link in header/footer resolves to an existing element in the page
      const hashLinks = Array.from(container.querySelectorAll<HTMLAnchorElement>('a[href^="#"]'));
      for (const link of hashLinks) {
        const targetId = link.getAttribute("href")?.slice(1);
        if (!targetId) continue;
        expect(
          container.querySelector(`#${CSS.escape(targetId)}`),
          `broken #${targetId}`
        ).not.toBeNull();
      }
    }
  );

  it("omits uretim_ihracat #hakkimizda in TR mode when only aboutTextEn is present, and shows it in EN mode", () => {
    const config: UretimIhracatDemoConfig = {
      ...minimalConfigs.uretim_ihracat,
      aboutTextEn: "Export-ready stainless tanks built in central Anatolia.",
    };

    const { container } = render(<UretimIhracatTemplate config={config} initialLang="tr" />);

    expect(container.querySelector("#hakkimizda")).toBeNull();

    const enButtons = screen.getAllByRole("button", { name: /^EN$/i });
    fireEvent.click(enButtons[0]!);

    expect(container.querySelector("#hakkimizda")).not.toBeNull();
    expect(
      screen.getByText("Export-ready stainless tanks built in central Anatolia.")
    ).toBeInTheDocument();
  });
});
