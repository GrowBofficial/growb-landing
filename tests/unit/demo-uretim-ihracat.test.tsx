import React from "react";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { getContrastRatio } from "@/lib/demo-theme";
import type { UretimIhracatDemoConfig } from "@/lib/growb-demo-types";
import { localizeCountryName } from "@/components/demo/uretim-ihracat/country-names";
import { describeKnownStandard } from "@/components/demo/uretim-ihracat/standards-reference";
import {
  buildQuoteMessage,
  buildTelHrefForLang,
  formatPhoneForLang,
  resolveDemoLang,
  resolvePrimaryQuoteLink,
} from "@/components/demo/uretim-ihracat/uretim-i18n";
import { UretimIhracatTemplate } from "@/components/demo/uretim-ihracat/uretim-ihracat-template";
import { selectUretimSpecimenPlate } from "@/components/demo/uretim-ihracat/uretim-media";
import {
  buildUretimThemeTokens,
  URETIM_GROUND_BG,
} from "@/components/demo/uretim-ihracat/uretim-theme";

const FOOD_FULL_CONFIG: UretimIhracatDemoConfig = {
  schemaVersion: 1,
  sector: "uretim_ihracat",
  businessName: "İç Anadolu Doğal Gıda A.Ş.",
  tagline: "Gaziantep çıkışlı kuruyemiş ve soğuk sıkım yağ ihracatı.",
  taglineEn: "Wholesale nut and cold-pressed oil export supply from Gaziantep.",
  city: "Gaziantep",
  district: "Şehitkamil",
  phone: "0342 360 40 50",
  whatsappPhone: "0532 460 40 50",
  email: "export@ornek-gida.com.tr",
  address: "4. OSB No: 14, Şehitkamil / Gaziantep",
  workingHours: "Pazartesi – Cuma · 08:30 – 18:00",
  primaryColor: "#1B4332",
  accentColor: "#0F766E",
  aboutText: "Gaziantep tesisimizde seçme, kavurma ve vakumlu paketleme yapıyoruz.",
  aboutTextEn: "We handle sorting, roasting, and vacuum packaging at our Gaziantep plant.",
  trustBadges: ["Özel Markalı Dolum", "Parti İzlenebilirliği"],
  capacitySummary: "Aylık 420 ton işleme kapasitesi.",
  products: ["Kavrulmuş Antep Fıstığı", "Natürel Sızma Zeytinyağı", "Kırmızı Mercimek"],
  capabilities: ["Optik Ayıklama", "Vakumlu Ambalajlama"],
  certificates: ["ISO 22000", "BRCGS", "Özel Bölgesel Belge"],
  exportCountries: ["Almanya", "Hollanda", "Birleşik Krallık", "Körfez Serbest Bölge"],
};

const FURNITURE_NO_EN_CONFIG: UretimIhracatDemoConfig = {
  schemaVersion: 1,
  sector: "uretim_ihracat",
  businessName: "İnegöl Çınar Ahşap Mobilya",
  tagline: "Masif meşe yemek masası ve sandalye üretimi.",
  city: "Bursa",
  phone: "0224 715 30 40",
  email: "siparis@cinarahsap-ornek.com.tr",
  primaryColor: "#334155",
  accentColor: "#64748B",
  aboutText: "İnegöl'de masif ahşap yemek odası mobilyaları üretiyoruz.",
  products: ["Masif Meşe Yemek Masası", "Kayın Sandalye"],
};

const MINIMAL_PHONE_ONLY_CONFIG: UretimIhracatDemoConfig = {
  schemaVersion: 1,
  sector: "uretim_ihracat",
  businessName: "Yalın Ambalaj Kutu",
  tagline: "Oluklu mukavva ihracat kolisi üretimi.",
  city: "Konya",
  phone: "0332 239 42 10",
  primaryColor: "#FEF08A",
  accentColor: "#BAE6FD",
  products: ["Çift Oluklu İhracat Kolisi"],
};

describe("uretim_ihracat helpers", () => {
  it("resolves language parameter cleanly", () => {
    expect(resolveDemoLang("en")).toBe("en");
    expect(resolveDemoLang("EN")).toBe("en");
    expect(resolveDemoLang(["en", "tr"])).toBe("en");
    expect(resolveDemoLang("tr")).toBe("tr");
    expect(resolveDemoLang(undefined)).toBe("tr");
    expect(resolveDemoLang("fr")).toBe("tr");
  });

  it("formats Turkish phone numbers internationally in English and preserves them in Turkish", () => {
    expect(formatPhoneForLang("0342 360 40 50", "tr")).toBe("0342 360 40 50");
    expect(formatPhoneForLang("0342 360 40 50", "en")).toBe("+90 342 360 40 50");
    expect(formatPhoneForLang("0532 460 40 50", "en")).toBe("+90 532 460 40 50");
    expect(formatPhoneForLang("+90 224 411 28 60", "en")).toBe("+90 224 411 28 60");
    expect(buildTelHrefForLang("0342 360 40 50", "en")).toBe("tel:+903423604050");
  });

  it("translates known countries from fixed list and marks unknown ones as untranslated Turkish", () => {
    expect(localizeCountryName("Almanya", "en")).toEqual({
      label: "Germany",
      isUntranslatedTurkish: false,
    });
    expect(localizeCountryName("Birleşik Arap Emirlikleri", "en")).toEqual({
      label: "United Arab Emirates",
      isUntranslatedTurkish: false,
    });
    expect(localizeCountryName("Körfez Serbest Bölge", "en")).toEqual({
      label: "Körfez Serbest Bölge",
      isUntranslatedTurkish: true,
    });
    expect(localizeCountryName("Almanya", "tr")).toEqual({
      label: "Almanya",
      isUntranslatedTurkish: false,
    });
  });

  it("describes well-known standards generally without claiming product fulfillment", () => {
    expect(describeKnownStandard("ISO 9001", "en")).toContain("Quality management");
    expect(describeKnownStandard("ISO 22000", "tr")).toContain("Gıda güvenliği");
    expect(describeKnownStandard("OEKO-TEX Standard 100", "en")).toContain("textiles");
    expect(describeKnownStandard("Özel Bölgesel Belge", "en")).toBeNull();
  });

  it("builds structured quote messages with product, quantity, and country placeholders", () => {
    const trMsg = buildQuoteMessage("Örnek A.Ş.", "tr", "Paslanmaz Flanş");
    expect(trMsg).toContain("Ürün: Paslanmaz Flanş");
    expect(trMsg).toContain("Miktar:");
    expect(trMsg).toContain("Teslimat ülkesi:");

    const enMsg = buildQuoteMessage("Örnek A.Ş.", "en", "Paslanmaz Flanş");
    expect(enMsg).toContain("Product: Paslanmaz Flanş");
    expect(enMsg).toContain("Quantity:");
    expect(enMsg).toContain("Destination country:");
  });

  it("prioritizes WhatsApp -> Email -> Phone for quote links", () => {
    const wa = resolvePrimaryQuoteLink({
      businessName: "Firma",
      phone: "0342 360 40 50",
      whatsappPhone: "0532 460 40 50",
      email: "a@b.com",
      lang: "en",
      productName: "Flanş",
    });
    expect(wa?.channel).toBe("whatsapp");
    expect(wa?.href).toContain("https://wa.me/905324604050?text=");
    expect(decodeURIComponent(wa?.href ?? "")).toContain("Product: Flanş");

    const email = resolvePrimaryQuoteLink({
      businessName: "Firma",
      phone: "0224 715 30 40",
      email: "a@b.com",
      lang: "en",
      productName: "Masa",
    });
    expect(email?.channel).toBe("email");
    expect(email?.href).toMatch(/^mailto:a@b\.com\?subject=/);
    expect(decodeURIComponent(email?.href ?? "")).toContain("Product: Masa");

    const phone = resolvePrimaryQuoteLink({
      businessName: "Firma",
      phone: "0332 239 42 10",
      lang: "en",
    });
    expect(phone?.channel).toBe("phone");
    expect(phone?.href).toBe("tel:+903322394210");
  });

  it("guarantees WCAG AA contrast for light, dark, and mid-tone brand colors", () => {
    for (const [primary, accent] of [
      ["#FEF08A", "#BAE6FD"],
      ["#0A0A0A", "#111827"],
      ["#D97706", "#10B981"],
      ["#1B4332", "#0F766E"],
    ] as const) {
      const tokens = buildUretimThemeTokens(primary, accent);
      expect(getContrastRatio(tokens.ctaBg, tokens.ctaFg)).toBeGreaterThanOrEqual(4.5);
      expect(getContrastRatio(tokens.signalInk, URETIM_GROUND_BG)).toBeGreaterThanOrEqual(4.5);
    }
  });

  it("selects at most one matching neutral specimen plate from products", () => {
    expect(selectUretimSpecimenPlate(["Natürel Sızma Zeytinyağı"]).category).toBe("food");
    expect(selectUretimSpecimenPlate(["Paslanmaz Çelik Flanş", "CNC Torna Mili"]).category).toBe(
      "metal"
    );
    expect(selectUretimSpecimenPlate(["Masif Meşe Masa", "Pamuklu Havlu"]).category).toBe(
      "furniture_textile"
    );
    expect(selectUretimSpecimenPlate(["Özel Endüstriyel Ürün"]).category).toBe("general");
  });
});

describe("UretimIhracatTemplate", () => {
  it("renders full Turkish catalogue and switches instantaneously to English", () => {
    render(<UretimIhracatTemplate config={FOOD_FULL_CONFIG} />);

    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "İç Anadolu Doğal Gıda A.Ş."
    );
    expect(screen.getByText(FOOD_FULL_CONFIG.tagline)).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Ürün Kataloğu" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Üretim Kabiliyetleri" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Belgeler ve Standartlar" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "İhracat Ülkeleri" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Teklif Talebi" })).toBeInTheDocument();

    // Only one specimen image on the whole page
    const main = screen.getByRole("main");
    expect(within(main).getAllByRole("img")).toHaveLength(1);

    // Each product line links with its own product name
    const pistachioQuote = screen.getByRole("link", {
      name: /Kavrulmuş Antep Fıstığı için teklif iste/i,
    });
    expect(decodeURIComponent(pistachioQuote.getAttribute("href") ?? "")).toContain(
      "Ürün: Kavrulmuş Antep Fıstığı"
    );

    // Switch to English
    fireEvent.click(screen.getAllByRole("button", { name: "EN" })[0]!);

    expect(document.documentElement.lang).toBe("en");
    expect(screen.getByText(FOOD_FULL_CONFIG.taglineEn!)).toBeInTheDocument();
    expect(screen.getByText(FOOD_FULL_CONFIG.aboutTextEn!)).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Product Catalogue" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Standards & Certificates" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Export Countries" })).toBeInTheDocument();

    // Known countries translated; unknown country stays as written with lang="tr"
    expect(screen.getByText("Germany")).toBeInTheDocument();
    expect(screen.getByText("United Kingdom")).toBeInTheDocument();
    const unknownCountry = screen.getByText("Körfez Serbest Bölge");
    expect(unknownCountry).toHaveAttribute("lang", "tr");

    // Untranslated Turkish facts carry lang="tr" in English mode
    expect(screen.getByText("Kavrulmuş Antep Fıstığı")).toHaveAttribute("lang", "tr");
    expect(screen.getAllByText("Aylık 420 ton işleme kapasitesi.")[0]).toHaveAttribute(
      "lang",
      "tr"
    );

    // Phone formatted internationally in English
    expect(screen.getAllByText(/\+90 342 360 40 50/).length).toBeGreaterThanOrEqual(1);

    // Product quote link updated to English message
    const pistachioQuoteEn = screen.getByRole("link", {
      name: /Request a quote for Kavrulmuş Antep Fıstığı/i,
    });
    const decodedHref = decodeURIComponent(pistachioQuoteEn.getAttribute("href") ?? "");
    expect(decodedHref).toContain("Product: Kavrulmuş Antep Fıstığı");
    expect(decodedHref).toContain("Quantity:");
    expect(decodedHref).toContain("Destination country:");
  });

  it("keeps Turkish company copy with lang='tr' when no English texts exist and falls back to email without WhatsApp", () => {
    render(<UretimIhracatTemplate config={FURNITURE_NO_EN_CONFIG} initialLang="en" />);

    expect(screen.getByText(FURNITURE_NO_EN_CONFIG.tagline)).toHaveAttribute("lang", "tr");
    expect(screen.getByText(FURNITURE_NO_EN_CONFIG.aboutText!)).toHaveAttribute("lang", "tr");
    expect(screen.getByText("Original Turkish text")).toBeInTheDocument();

    // Optional sections omitted when not provided
    expect(screen.queryByRole("heading", { name: "Production Capabilities" })).toBeNull();
    expect(screen.queryByRole("heading", { name: "Standards & Certificates" })).toBeNull();
    expect(screen.queryByRole("heading", { name: "Export Countries" })).toBeNull();

    // Primary CTA falls back to mailto when no WhatsApp number exists
    const heroQuote = screen.getAllByRole("link", { name: "Request a quote" })[0];
    expect(heroQuote?.getAttribute("href")).toMatch(/^mailto:siparis@cinarahsap-ornek\.com\.tr/);
  });

  it("handles minimal 1-product phone-only config cleanly", () => {
    render(<UretimIhracatTemplate config={MINIMAL_PHONE_ONLY_CONFIG} />);

    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Yalın Ambalaj Kutu");
    expect(screen.getByText("Çift Oluklu İhracat Kolisi")).toBeInTheDocument();
    const heroQuote = screen.getAllByRole("link", { name: "Teklif iste" })[0];
    expect(heroQuote?.getAttribute("href")).toBe("tel:03322394210");
    expect(screen.queryByRole("heading", { name: "Firma Profili" })).toBeNull();
  });

  it("folds products past 10 into a disclosure while keeping all 20 accessible", () => {
    const twentyProducts = Array.from({ length: 20 }, (_, i) => `Endüstriyel Parça ${i + 1}`);
    render(
      <UretimIhracatTemplate config={{ ...MINIMAL_PHONE_ONLY_CONFIG, products: twentyProducts }} />
    );

    expect(screen.getByText("Endüstriyel Parça 1")).toBeInTheDocument();
    expect(screen.getByText("Endüstriyel Parça 10")).toBeInTheDocument();
    expect(screen.getByText("Diğer 10 ürün kalemini göster")).toBeInTheDocument();
    expect(screen.getByText("Endüstriyel Parça 20")).toBeInTheDocument();
  });
});
