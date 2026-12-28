import React from "react";
import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { DEMO_TEXT_WHITE, getContrastRatio } from "@/lib/demo-theme";
import {
  DemoSiteConfigSchema,
  hasDemoTemplate,
  type EgitimDemoConfig,
} from "@/lib/growb-demo-types";
import { EgitimTemplate } from "@/components/demo/egitim/egitim-template";
import { buildEgitimThemeTokens, EGITIM_BOARD_BG } from "@/components/demo/egitim/egitim-theme";

const fullLanguageSchoolConfig: EgitimDemoConfig = {
  schemaVersion: 1,
  sector: "egitim",
  businessName: "Kuzey Işığı Yabancı Dil Okulu",
  tagline: "Çankaya’da çocuklar, gençler ve yetişkinler için konuşma odaklı dil programları.",
  city: "Ankara",
  district: "Çankaya",
  phone: "0532 410 06 41",
  whatsappPhone: "0532 410 06 41",
  email: "bilgi@kuzeyisigidil-ornek.com.tr",
  address: "Kavaklıdere Mahallesi Bestekâr Sokak No: 28, Çankaya / Ankara",
  workingHours: "Pazartesi – Cumartesi · 09:00 – 20:30",
  primaryColor: "#1E4D40",
  accentColor: "#D97706",
  aboutText: "Her yaş grubunun dili rahatça kullanabilmesi için düzenli bir program sunuyoruz.",
  trustBadges: ["Konuşma Odaklı", "Yüz Yüze ve Çevrim İçi"],
  courses: [
    "Genel İngilizce",
    "İş İngilizcesi",
    "Almanca Konuşma",
    "Çocuklar İçin İngilizce",
    "İspanyolca Başlangıç",
    "Sınavlara Hazırlık İngilizce",
  ],
  ageGroups: ["İlkokul", "Gençler", "Yetişkinler"],
  lessonFormats: ["Sınıf Dersi", "Birebir Ders", "Çevrim İçi"],
  people: [
    { name: "Defne Şahin", title: "İngilizce Eğitmeni" },
    { name: "Çağrı Özdemir", title: "Almanca Eğitmeni" },
  ],
  hasTrialLesson: true,
};

const minimalMusicSchoolConfig: EgitimDemoConfig = {
  schemaVersion: 1,
  sector: "egitim",
  businessName: "Nota Müzik Atölyesi",
  tagline: "Eskişehir’de birebir piyano dersleri.",
  city: "Eskişehir",
  phone: "0535 222 26 42",
  primaryColor: "#7C2D3B",
  accentColor: "#C88A3B",
  courses: ["Piyano Eğitimi"],
  hasTrialLesson: true,
};

const twentyCourseTutoringConfig: EgitimDemoConfig = {
  schemaVersion: 1,
  sector: "egitim",
  businessName:
    "Anadolu Bilim Kültür Fen Matematik ve Yabancı Dil Etüt Özel Öğretim Kursu Ltd. Şti.",
  tagline: "Kayseri’de okul derslerine destek ve etüt programları.",
  city: "Kayseri",
  district: "Melikgazi",
  phone: "+90 533 380 38 43",
  whatsappPhone: "+90 533 380 38 43",
  primaryColor: "#0F172A",
  accentColor: "#2563EB",
  courses: Array.from({ length: 20 }, (_, i) => `Ders Programı ${i + 1}`),
  ageGroups: ["Ortaokul", "Lise"],
  lessonFormats: ["Grup Dersi", "Birebir Takviye"],
  people: [
    { name: "Oğuzhan Çelik", title: "Matematik" },
    { name: "Şeyma Karataş", title: "Fizik" },
    { name: "İlker Aydın", title: "Kimya" },
    { name: "Gülşen Yılmaz", title: "Biyoloji" },
    { name: "Tuğba Demir", title: "Türkçe" },
    { name: "Mertcan Kaya", title: "Geometri" },
    { name: "Özgür Şimşek", title: "Tarih" },
    { name: "Büşra Aksoy" },
  ],
  hasTrialLesson: false,
};

describe("Egitim demo template", () => {
  it("marks egitim as implemented and validates configs with DemoSiteConfigSchema", () => {
    expect(hasDemoTemplate("egitim")).toBe(true);
    expect(DemoSiteConfigSchema.safeParse(fullLanguageSchoolConfig).success).toBe(true);
    expect(DemoSiteConfigSchema.safeParse(minimalMusicSchoolConfig).success).toBe(true);
    expect(DemoSiteConfigSchema.safeParse(twentyCourseTutoringConfig).success).toBe(true);
  });

  it("renders full school in timetable section order with course-specific WhatsApp links and truthful copy", () => {
    const { container } = render(<EgitimTemplate config={fullLanguageSchoolConfig} />);

    expect(
      screen.getByRole("heading", { level: 1, name: "Ne öğrenmek istiyorsunuz?" })
    ).toBeInTheDocument();
    expect(screen.getAllByText("Kuzey Işığı Yabancı Dil Okulu").length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText("Çankaya, Ankara").length).toBeGreaterThanOrEqual(1);

    // Verify required section order in the DOM
    const sectionIds = Array.from(container.querySelectorAll("main > section, footer#iletisim"))
      .map((el) => el.id)
      .filter(Boolean);
    expect(sectionIds).toEqual([
      "programlar",
      "kimler-icin",
      "deneme-dersi",
      "egitmenler",
      "nasil-baslar",
      "hakkimizda",
      "iletisim",
    ]);

    // Course block opens WhatsApp naming that specific course
    const courseList = screen.getByRole("list", { name: "Eğitim programları" });
    const germanLink = within(courseList).getByRole("link", {
      name: /Almanca Konuşma için WhatsApp/i,
    });
    const href = germanLink.getAttribute("href") ?? "";
    expect(href).toContain("https://wa.me/905324100641");
    expect(decodeURIComponent(href)).toContain("Almanca Konuşma");

    // Main CTA reads "Deneme dersi iste" when hasTrialLesson is true
    expect(screen.getAllByText("Deneme dersi iste").length).toBeGreaterThanOrEqual(2);

    // Truthfulness: never invents "ücretsiz" or exam guarantees
    expect(container.textContent).not.toMatch(/ücretsiz|garantili|derece garantisi/i);

    // Teachers rendered in large type without circular initials badges
    const teachersSection = container.querySelector("#egitmenler");
    expect(teachersSection).not.toBeNull();
    expect(within(teachersSection as HTMLElement).getByText("Defne Şahin")).toBeInTheDocument();
    expect(within(teachersSection as HTMLElement).queryByText("DŞ")).not.toBeInTheDocument();
  });

  it("renders single-course poster mode cleanly when minimal facts and no WhatsApp are provided", () => {
    const { container } = render(<EgitimTemplate config={minimalMusicSchoolConfig} />);

    // Single course becomes poster link with tel: fallback
    const posterLink = screen.getByRole("link", {
      name: /Piyano Eğitimi için Deneme dersi iste/i,
    });
    expect(posterLink).toHaveAttribute("href", "tel:05352222642");

    // Optional sections omitted cleanly
    expect(container.querySelector("#kimler-icin")).toBeNull();
    expect(container.querySelector("#egitmenler")).toBeNull();
    expect(container.querySelector("#hakkimizda")).toBeNull();

    // Trial band still rendered because hasTrialLesson is true
    expect(container.querySelector("#deneme-dersi")).not.toBeNull();

    // Zero WhatsApp links anywhere on the page
    expect(container.querySelectorAll('a[href^="https://wa.me/"]').length).toBe(0);
  });

  it("handles 20 courses, 8 teachers, and hasTrialLesson=false with 'Bilgi al' CTA", () => {
    const { container } = render(<EgitimTemplate config={twentyCourseTutoringConfig} />);

    const courseList = screen.getByRole("list", { name: "Eğitim programları" });
    expect(within(courseList).getAllByRole("listitem")).toHaveLength(20);

    const teacherList = screen.getByRole("list", { name: "Eğitmenler" });
    expect(within(teacherList).getAllByRole("listitem")).toHaveLength(8);
    expect(within(teacherList).getByText("Büşra Aksoy")).toBeInTheDocument();

    // Trial band omitted when hasTrialLesson is false
    expect(container.querySelector("#deneme-dersi")).toBeNull();

    // Main CTA reads "Bilgi al" instead of "Deneme dersi iste"
    expect(screen.getAllByText("Bilgi al").length).toBeGreaterThanOrEqual(2);
    expect(screen.queryByText(/Deneme dersi iste/i)).not.toBeInTheDocument();
  });

  it("handles only lessonFormats without ageGroups cleanly", () => {
    const { container } = render(
      <EgitimTemplate
        config={{
          ...minimalMusicSchoolConfig,
          hasTrialLesson: false,
          lessonFormats: ["Birebir Ders", "Online Ders"],
        }}
      />
    );

    const overview = container.querySelector("#kimler-icin");
    expect(overview).not.toBeNull();
    expect(within(overview as HTMLElement).getByText("Ders düzeni")).toBeInTheDocument();
    expect(within(overview as HTMLElement).getByText("Birebir Ders")).toBeInTheDocument();
    expect(within(overview as HTMLElement).queryByText(/Yaş grupları/i)).not.toBeInTheDocument();
  });

  it("guarantees WCAG AA readable contrast on every timetable block across light and dark brand colours", () => {
    const pairs: Array<[string, string]> = [
      ["#1E4D40", "#D97706"],
      ["#7C2D3B", "#C88A3B"],
      ["#0F172A", "#2563EB"],
      ["#FEF08A", "#BAE6FD"],
      ["#FFFFFF", "#E2E8F0"],
      ["#0A0A0A", "#111827"],
      ["#EC4899", "#14B8A6"],
      ["#FDE047", "#FB923C"],
    ];

    for (const [primary, accent] of pairs) {
      const t = buildEgitimThemeTokens(primary, accent);

      expect(getContrastRatio(t.primaryInk, EGITIM_BOARD_BG)).toBeGreaterThanOrEqual(6);
      expect(getContrastRatio(t.primaryInk, DEMO_TEXT_WHITE)).toBeGreaterThanOrEqual(6);
      expect(getContrastRatio(t.tileStrongBg, t.tileStrongFg)).toBeGreaterThanOrEqual(4.5);
      expect(getContrastRatio(t.tilePrimarySoftBg, t.tilePrimarySoftFg)).toBeGreaterThanOrEqual(6);
      expect(getContrastRatio(t.tileAccentSoftBg, t.tileAccentSoftFg)).toBeGreaterThanOrEqual(6);
      expect(getContrastRatio(t.trialBandBg, t.trialBandFg)).toBeGreaterThanOrEqual(4.5);
      expect(getContrastRatio(t.trialBtnBg, t.trialBtnFg)).toBeGreaterThanOrEqual(4.5);
      expect(getContrastRatio(t.trialBtnBg, t.trialBandBg)).toBeGreaterThanOrEqual(3);
      expect(getContrastRatio(t.ctaBg, t.ctaFg)).toBeGreaterThanOrEqual(4.5);
      expect(getContrastRatio(t.ctaBorder, EGITIM_BOARD_BG)).toBeGreaterThanOrEqual(3);
    }
  });
});
