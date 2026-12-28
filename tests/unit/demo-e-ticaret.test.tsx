import React from "react";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { getContrastRatio } from "@/lib/demo-theme";
import {
  DemoSiteConfigSchema,
  hasDemoTemplate,
  type ETicaretDemoConfig,
} from "@/lib/growb-demo-types";
import { ETicaretTemplate } from "@/components/demo/e-ticaret/e-ticaret-template";
import {
  buildETicaretThemeTokens,
  ETICARET_GROUND_BG,
  ETICARET_INK,
} from "@/components/demo/e-ticaret/e-ticaret-theme";

const fullShopConfig: ETicaretDemoConfig = {
  schemaVersion: 1,
  sector: "e_ticaret",
  businessName: "Güz İzi Doğal Bakım & Sabun Atölyesi",
  tagline: "İzmir Urla’da küçük partilerle hazırlanan zeytinyağlı sabunlar ve bakım ürünleri.",
  city: "İzmir",
  district: "Urla",
  phone: "0542 350 31 31",
  whatsappPhone: "0542 350 31 31",
  email: "siparis@guzizi-ornek.com.tr",
  address: "Sanat Sokağı Zafer Caddesi No: 22/A, Urla / İzmir",
  workingHours: "Salı – Pazar · 10:00 – 19:00",
  primaryColor: "#1B4332",
  accentColor: "#C86D3B",
  deliveryInfo: "Hafta içi siparişler özenle paketlenip kargoya veya mağaza teslimine hazırlanır.",
  aboutText:
    "Urla’daki atölyemizde sade içerikli sabunlar üretiyoruz.\nMağazadan teslim veya WhatsApp siparişiyle ulaşabilirsiniz.",
  trustBadges: ["Küçük Parti Üretim", "Urla Mağazadan Teslim"],
  categories: ["Soğuk İşlem Sabunlar", "Uçucu Yağlar", "El & Dudak Bakımı", "Hediye Kutuları"],
  products: [
    {
      name: "Zeytinyağlı Defne Sabunu",
      detail: "120 g klasik kalıp.",
      price: "195 ₺",
    },
    {
      name: "Lavanta Uçucu Yağı",
      detail: "20 ml amber şişe.",
    },
  ],
};

describe("E-Ticaret Demo Template", () => {
  it("e_ticaret sektörü IMPLEMENTED_DEMO_SECTORS içinde yer alır ve şemadan geçer", () => {
    expect(hasDemoTemplate("e_ticaret")).toBe(true);
    const parsed = DemoSiteConfigSchema.safeParse(fullShopConfig);
    expect(parsed.success).toBe(true);
  });

  it("tam veriyle teslimat bandı, kategori duvarı, fotoğrafsız ürün etiketleri ve WhatsApp sipariş bağlantılarını render eder", () => {
    const { container } = render(<ETicaretTemplate config={fullShopConfig} />);

    expect(
      screen.getByRole("heading", { level: 1, name: "Güz İzi Doğal Bakım & Sabun Atölyesi" })
    ).toBeTruthy();

    // Slim delivery bar at top
    expect(screen.getAllByText(fullShopConfig.deliveryInfo!).length).toBeGreaterThanOrEqual(1);

    // Categories as links with WhatsApp prefilled category name
    const soapCategoryLink = screen.getByRole("link", {
      name: /"Soğuk İşlem Sabunlar" kategorisi için WhatsApp/i,
    });
    expect(decodeURIComponent(soapCategoryLink.getAttribute("href") ?? "")).toContain(
      "Soğuk İşlem Sabunlar"
    );

    // Products section must NEVER contain images
    const productsSection = container.querySelector("#urunler");
    expect(productsSection).not.toBeNull();
    expect(productsSection?.querySelectorAll("img")).toHaveLength(0);

    // Price and missing-price fallback
    expect(screen.getByText("195 ₺")).toBeTruthy();
    expect(screen.getByText("Fiyat için yazın")).toBeTruthy();

    // Product WhatsApp order CTA includes product name
    const productOrderLink = screen.getByRole("link", {
      name: /"Zeytinyağlı Defne Sabunu" ürünü için WhatsApp’tan sipariş ver/i,
    });
    expect(decodeURIComponent(productOrderLink.getAttribute("href") ?? "")).toContain(
      "Zeytinyağlı Defne Sabunu"
    );

    // Single-line 3-step WhatsApp ordering strip
    expect(screen.getByText("Ürünü seçin")).toBeTruthy();
    expect(screen.getByText("WhatsApp’tan yazın")).toBeTruthy();
    expect(screen.getByText("Detay ve teslimatı netleştirin")).toBeTruthy();

    // Shop window rule: no fake basket, payment logos, countdowns, discounts, or stars
    expect(container.textContent).not.toMatch(
      /sepete ekle|kredi kartı|son 3 ürün|indirim|kampanya/i
    );
  });

  it("ürünsüz ve WhatsAppsız mağazada kategoriler sayfayı taşır ve tüm çağrılar telefona yönlenir", () => {
    const categoriesOnlyConfig: ETicaretDemoConfig = {
      schemaVersion: 1,
      sector: "e_ticaret",
      businessName: "Yalın Kumaş & Tuhafiye",
      tagline: "Konya’da günlük dikim ve ev tekstili için seçili kumaş çeşitleri.",
      city: "Konya",
      phone: "0535 420 33 33",
      primaryColor: "#5B2333",
      accentColor: "#D97706",
      categories: ["Pamuklu Poplin Kumaşlar", "Keten & Müslin Dokumalar"],
    };

    const { container } = render(<ETicaretTemplate config={categoriesOnlyConfig} />);

    expect(screen.getByRole("heading", { level: 1, name: "Yalın Kumaş & Tuhafiye" })).toBeTruthy();
    expect(container.querySelector("#urunler")).toBeNull();
    expect(container.querySelector("#hakkimizda")).toBeNull();
    expect(container.querySelector('[aria-label="Teslimat bilgisi"]')).toBeNull();

    // Zero WhatsApp links or mentions when whatsappPhone is omitted
    expect(container.querySelectorAll('a[href^="https://wa.me/"]')).toHaveLength(0);
    expect(container.textContent).not.toMatch(/WhatsApp/i);

    // Category cards link to tel:
    const catLink = screen.getByRole("link", {
      name: /"Pamuklu Poplin Kumaşlar" kategorisi için ara 0535 420 33 33/i,
    });
    expect(catLink.getAttribute("href")).toBe("tel:05354203333");

    // Ordering steps adapt truthfully to phone
    expect(screen.getByText("Mağazayı arayın")).toBeTruthy();
  });

  it("20 kategoriyi disclosure ile katlar, tek üründe tam genişlik kullanır ve geçersiz telefon/e-posta için link üretmez", () => {
    const twentyCategories = Array.from({ length: 20 }, (_, i) => `Kategori ${i + 1}`);
    const { container } = render(
      <ETicaretTemplate
        config={{
          ...fullShopConfig,
          phone: "javascript:alert(1)",
          whatsappPhone: "bad",
          email: "invalid-email",
          categories: twentyCategories,
          products: [{ name: "Tek Öne Çıkan Ürün", price: "890 ₺" }],
        }}
      />
    );

    expect(screen.getByText("Kategori 1")).toBeTruthy();
    expect(screen.getByText("Kategori 12")).toBeTruthy();
    expect(screen.getByText("Diğer kategoriler (8)")).toBeTruthy();
    expect(screen.getByText("Öne çıkan ürün")).toBeTruthy();
    expect(container.querySelectorAll('a:not([href^="#"])')).toHaveLength(0);
  });

  it("buildETicaretThemeTokens açık, koyu ve canlı marka renklerinde WCAG AA (>= 4.5) kontrast sağlar", () => {
    const palettes = [
      { primary: "#FEF08A", accent: "#BAE6FD" }, // very light butter yellow
      { primary: "#0A0A0A", accent: "#EAB308" }, // pure black
      { primary: "#1B4332", accent: "#C86D3B" }, // deep forest green
      { primary: "#DC2626", accent: "#1D4ED8" }, // bright red
      { primary: "#FFFFFF", accent: "#F3F4F6" }, // extreme white
    ];

    for (const { primary, accent } of palettes) {
      const tokens = buildETicaretThemeTokens(primary, accent);
      expect(getContrastRatio(tokens.brand, tokens.brandFg), primary).toBeGreaterThanOrEqual(4.5);
      expect(getContrastRatio(tokens.ctaBg, tokens.ctaFg), primary).toBeGreaterThanOrEqual(4.5);
      expect(getContrastRatio(tokens.brandInk, ETICARET_GROUND_BG), primary).toBeGreaterThanOrEqual(
        4.8
      );
      expect(getContrastRatio(tokens.tagTint, ETICARET_INK), primary).toBeGreaterThanOrEqual(9);
      expect(getContrastRatio(tokens.tagAccentTint, ETICARET_INK), accent).toBeGreaterThanOrEqual(
        9
      );
    }
  });
});
