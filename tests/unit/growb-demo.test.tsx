import React from "react";
import { render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  buildDemoThemeTokens,
  DEMO_SURFACE_STONE,
  DEMO_TEXT_WHITE,
  getContrastRatio,
} from "@/lib/demo-theme";
import {
  buildMailtoHref,
  buildSafeHttpsUrl,
  buildTelHref,
  buildWhatsAppHref,
  DEMO_SECTORS,
  DemoSiteConfigSchema,
  formatRemainingTimeTr,
  getBusinessInitials,
  getContrastTextColor,
  hasDemoTemplate,
  isValidDemoToken,
  PublicDemoPayloadSchema,
  type DisKlinigiDemoConfig,
  type GayrimenkulDemoConfig,
  type SaglikDemoConfig,
  type TasimacilikDemoConfig,
  type YapiIsMakinesiDemoConfig,
  type YolYardimDemoConfig,
} from "@/lib/growb-demo-types";
import { fetchDemoByToken, getDemoApiConfig } from "@/lib/growb-demo-server";
import { DemoExpiredState } from "@/components/demo/demo-expired-state";
import { DemoPreviewBar } from "@/components/demo/demo-preview-bar";
import { DisKlinigiTemplate } from "@/components/demo/dis-klinigi-template";
import { selectDisHeroPhoto } from "@/components/demo/dis-klinigi/dis-media";
import { buildDisThemeTokens, DIS_PORCELAIN_BG } from "@/components/demo/dis-klinigi/dis-theme";
import { resolveDisTreatments } from "@/components/demo/dis-klinigi/dis-treatments-data";
import { GayrimenkulTemplate } from "@/components/demo/gayrimenkul-template";
import {
  resolveGayrimenkulServices,
  selectGayrimenkulHeroPhoto,
  selectGayrimenkulSpecialty,
} from "@/components/demo/gayrimenkul/gayrimenkul-media";
import {
  buildGayrimenkulThemeTokens,
  GAYRIMENKUL_ALABASTER_BG,
} from "@/components/demo/gayrimenkul/gayrimenkul-theme";
import { SaglikTemplate } from "@/components/demo/saglik-template";
import { selectSaglikHeroPhoto } from "@/components/demo/saglik/saglik-media";
import { buildSaglikThemeTokens, SAGLIK_LINEN_BG } from "@/components/demo/saglik/saglik-theme";
import { TasimacilikTemplate } from "@/components/demo/tasimacilik-template";
import { YapiIsMakinesiTemplate } from "@/components/demo/yapi-is-makinesi-template";
import {
  resolveYapiServiceItems,
  selectYapiHeroPhoto,
  selectYapiSpecialty,
} from "@/components/demo/yapi-is-makinesi/yapi-media";
import {
  buildYapiThemeTokens,
  YAPI_CONCRETE_BG,
  YAPI_STONE_BG,
} from "@/components/demo/yapi-is-makinesi/yapi-theme";
import { YolYardimTemplate } from "@/components/demo/yol-yardim-template";
import {
  buildYolYardimThemeTokens,
  YOL_YARDIM_MIST_BG,
} from "@/components/demo/yol-yardim/yol-yardim-theme";

const VALID_TOKEN = "aB3dE5fG7hI9jK1lM3nO5p";

const validYolYardimConfig: YolYardimDemoConfig = {
  schemaVersion: 1,
  sector: "yol_yardim",
  businessName: "Kapadokya Oto Kurtarma",
  tagline: "Nevşehir ve çevresinde 7/24 hızlı, güvenilir çekici ve yol yardım desteği.",
  city: "Nevşehir",
  district: "Ürgüp",
  phone: "0532 111 22 33",
  whatsappPhone: "0532 111 22 33",
  email: "destek@kapadokyaotokurtarma.com",
  address: "Ürgüp Sanayi Sitesi B Blok No:12, Nevşehir",
  workingHours: "7 Gün 24 Saat",
  primaryColor: "#1E3A8A",
  accentColor: "#F59E0B",
  aboutText: "15 yıllık saha tecrübesiyle kayar kasa araçlarımızla her saat yanınızdayız.",
  trustBadges: ["7/24 Kesintisiz", "Kaskolu Taşıma", "Şeffaf Fiyat", "15+ Yıl Tecrübe"],
  is24Hours: true,
  avgArrivalMinutes: 18,
  coverageAreas: ["Nevşehir Merkez", "Ürgüp", "Avanos", "Aksaray Yolu"],
  services: ["Çekici / Oto Kurtarma", "Akü Takviye", "Lastik Değişimi"],
  vehicleTypes: ["Otomobil", "SUV", "Ticari", "Motosiklet"],
};

const validTasimacilikConfig: TasimacilikDemoConfig = {
  schemaVersion: 1,
  sector: "tasimacilik",
  businessName: "Anadolu Ekspres Nakliyat",
  tagline: "Sigortalı, asansörlü ve zamanında evden eve & şehirlerarası taşımacılık.",
  city: "Nevşehir",
  district: "Merkez",
  phone: "+90 541 222 33 44",
  whatsappPhone: "905412223344",
  email: "teklif@anadoluekspres.com.tr",
  address: "Yeni Mahalle Lojistik Cad. No:8, Nevşehir",
  workingHours: "Pazartesi - Pazar 08:00 - 21:00",
  primaryColor: "#0F766E",
  accentColor: "#FBBF24",
  aboutText: "Türkiye'nin 81 iline kapalı çelik kasa araçlarla güvenli taşımacılık yapıyoruz.",
  trustBadges: ["Sözleşmeli Sigorta", "Zamanında Teslim", "Uzman Ekip"],
  serviceModes: ["Evden Eve Nakliyat", "Şehirlerarası Nakliyat", "Ofis Taşıma"],
  routes: ["Nevşehir - İstanbul", "Nevşehir - Ankara", "Nevşehir - İzmir"],
  hasInsuredShipping: true,
  hasElevatorService: true,
  hasPackagingService: true,
  fleetSummary: "6 adet kapalı çelik kasa kamyon ve 2 adet modüler dış cephe asansörü.",
};

const validSaglikConfig: SaglikDemoConfig = {
  schemaVersion: 1,
  sector: "saglik",
  businessName: "Kapadokya Fizyoterapi ve Hareket Merkezi",
  tagline: "Nevşehir Merkez’de kişiye özel fizyoterapi değerlendirmesi ve manuel terapi.",
  city: "Nevşehir",
  district: "Merkez",
  phone: "0551 310 50 50",
  whatsappPhone: "0551 310 50 50",
  email: "randevu@kapadokyafizyoterapi.com.tr",
  address: "Yeni Mahalle Lale Caddesi No: 42/B, Merkez / Nevşehir",
  workingHours: "Pazartesi – Cumartesi · 09:00 – 18:30",
  primaryColor: "#1D4E4F",
  accentColor: "#C48B5C",
  aboutText: "Sakin ve düzenli bir ortamda randevulu görüşmeler düzenliyoruz.",
  trustBadges: ["Randevulu Çalışma", "Sakin Görüşme Ortamı"],
  services: ["Ortopedik Rehabilitasyon", "Manuel Terapi", "Klinik Pilates"],
  people: [{ name: "İrem Karaca", title: "Fizyoterapist" }, { name: "Selin Yılmaz" }],
};

const validYapiConfig: YapiIsMakinesiDemoConfig = {
  schemaVersion: 1,
  sector: "yapi_is_makinesi",
  businessName: "Anadolu İzolasyon ve Su Yalıtımı",
  tagline: "Nevşehir’de teras, çatı ve temel su yalıtımı uygulamaları.",
  city: "Nevşehir",
  district: "Merkez",
  phone: "0532 510 50 18",
  whatsappPhone: "0532 510 50 18",
  email: "kesif@anadoluizolasyon.com.tr",
  address: "Yeni Sanayi Sitesi 7. Blok No: 24, Merkez / Nevşehir",
  workingHours: "Pazartesi – Cumartesi · 08:00 – 19:00",
  primaryColor: "#1F3A3D",
  accentColor: "#C26D1F",
  aboutText: "Yerinde inceleme sonrası açık uygulama planıyla çalışıyoruz.",
  trustBadges: ["Yerinde İnceleme", "Teras & Çatı"],
  services: ["Teras Su Yalıtımı", "Çatı İzolasyonu", "Temel Bohçalama"],
  coverageAreas: ["Nevşehir Merkez", "Ürgüp", "Avanos"],
  hasFreeSurvey: true,
};

const validDisConfig: DisKlinigiDemoConfig = {
  schemaVersion: 1,
  sector: "dis_klinigi",
  businessName: "Berrak Ağız ve Diş Sağlığı Kliniği",
  tagline: "Nevşehir Merkez’de genel diş muayenesi, koruyucu bakım ve estetik diş hekimliği.",
  city: "Nevşehir",
  district: "Merkez",
  phone: "0552 340 50 50",
  whatsappPhone: "0552 340 50 50",
  email: "randevu@berrakdis.com.tr",
  address: "Yeni Mahalle Milli İrade Caddesi No: 36/A, Merkez / Nevşehir",
  workingHours: "Pazartesi – Cumartesi · 09:00 – 19:00",
  primaryColor: "#0E9496",
  accentColor: "#38BDF8",
  aboutText: "Aydınlık ve ferah bir ortamda randevulu muayene düzenliyoruz.",
  trustBadges: ["Randevulu Muayene", "Ferah Ortam"],
  services: [
    "Genel Diş Muayenesi",
    "Diş Taşı Temizliği",
    "Diş Beyazlatma",
    "Dental İmplant",
    "Çocuk Diş Muayenesi",
  ],
  people: [{ name: "Dt. Ece Karahan", title: "Diş Hekimi" }, { name: "Sude Demir" }],
};

const commonNewSectorFields = {
  schemaVersion: 1 as const,
  businessName: "Örnek İşletme",
  tagline: "Kısa ve anlaşılır tanıtım cümlesi.",
  city: "Nevşehir",
  phone: "0532 111 22 33",
  primaryColor: "#1D4E4F",
  accentColor: "#D97706",
};

describe("GrowB Demo Types & Zod Validation (growb-demo-types)", () => {
  describe("DemoSiteConfigSchema", () => {
    it("geçerli yol_yardim konfigürasyonunu doğrular", () => {
      const parsed = DemoSiteConfigSchema.safeParse(validYolYardimConfig);
      expect(parsed.success).toBe(true);
      if (parsed.success) {
        expect(parsed.data.sector).toBe("yol_yardim");
      }
    });

    it("geçerli tasimacilik konfigürasyonunu doğrular", () => {
      const parsed = DemoSiteConfigSchema.safeParse(validTasimacilikConfig);
      expect(parsed.success).toBe(true);
      if (parsed.success) {
        expect(parsed.data.sector).toBe("tasimacilik");
      }
    });

    it("yeni yedi sektörün tüm sözleşme şemalarını doğrular ve liste sınırlarını uygular", () => {
      const validPayloads = [
        validSaglikConfig,
        {
          ...commonNewSectorFields,
          sector: "yapi_is_makinesi" as const,
          services: ["Kazı ve Hafriyat"],
          machines: ["Ekskavatör", "Kepçe"],
          coverageAreas: ["Nevşehir Merkez", "Ürgüp"],
          hasFreeSurvey: true,
        },
        {
          ...commonNewSectorFields,
          sector: "dis_klinigi" as const,
          services: ["Diş Muayenesi", "Dolgu"],
          people: [{ name: "Ayşe Kaya", title: "Diş Hekimi" }, { name: "Ali Demir" }],
        },
        {
          ...commonNewSectorFields,
          sector: "gayrimenkul" as const,
          services: ["Konut Satış Danışmanlığı"],
          coverageAreas: ["Çankaya", "Yenimahalle"],
          listings: [
            { title: "3+1 Aydınlık Daire", detail: "135 m², site içi", price: "4.850.000 TL" },
            { title: "Yatırımlık Arsa", price: "Fiyat için arayınız" },
          ],
        },
        {
          ...commonNewSectorFields,
          sector: "e_ticaret" as const,
          categories: ["Doğal Sabunlar", "Zeytinyağı"],
          products: [{ name: "Soğuk Sıkım Zeytinyağı 1L", detail: "Erken hasat", price: "490 TL" }],
          deliveryInfo: "Hafta içi verilen siparişler özenle paketlenir.",
        },
        {
          ...commonNewSectorFields,
          sector: "egitim" as const,
          courses: ["İngilizce Konuşma Atölyesi"],
          ageGroups: ["Yetişkin", "Lise"],
          lessonFormats: ["Yüz Yüze", "Online"],
          people: [{ name: "Deniz Arslan", title: "Eğitmen" }],
          hasTrialLesson: true,
        },
        {
          ...commonNewSectorFields,
          sector: "uretim_ihracat" as const,
          products: ["Endüstriyel Paslanmaz Tank", "Gıda Dolum Hattı"],
          capabilities: ["CNC Lazer Kesim", "Özel Ölçü Üretim"],
          certificates: ["ISO 9001"],
          exportCountries: ["Almanya", "Hollanda"],
          capacitySummary: "Aylık 40 ünite üretim kapasitesi.",
          taglineEn: "Custom stainless processing equipment from central Anatolia.",
          aboutTextEn: "We design and manufacture industrial equipment for food producers.",
        },
      ];

      expect(DEMO_SECTORS).toHaveLength(9);
      for (const payload of validPayloads) {
        const parsed = DemoSiteConfigSchema.safeParse(payload);
        expect(parsed.success, payload.sector).toBe(true);
      }

      // Only implemented templates return true from hasDemoTemplate
      expect(hasDemoTemplate("yol_yardim")).toBe(true);
      expect(hasDemoTemplate("tasimacilik")).toBe(true);
      expect(hasDemoTemplate("saglik")).toBe(true);
      expect(hasDemoTemplate("yapi_is_makinesi")).toBe(true);
      expect(hasDemoTemplate("dis_klinigi")).toBe(true);
      expect(hasDemoTemplate("gayrimenkul")).toBe(true);
      expect(hasDemoTemplate("e_ticaret")).toBe(false);
      expect(hasDemoTemplate("egitim")).toBe(false);
      expect(hasDemoTemplate("uretim_ihracat")).toBe(false);

      // Required lists reject 0 and 21 entries; accept 20
      const listOf20 = Array.from({ length: 20 }, (_, i) => `Öğe ${i + 1}`);
      const listOf21 = [...listOf20, "Öğe 21"];
      expect(DemoSiteConfigSchema.safeParse({ ...validSaglikConfig, services: [] }).success).toBe(
        false
      );
      expect(
        DemoSiteConfigSchema.safeParse({ ...validSaglikConfig, services: listOf20 }).success
      ).toBe(true);
      expect(
        DemoSiteConfigSchema.safeParse({ ...validSaglikConfig, services: listOf21 }).success
      ).toBe(false);

      // Optional text lists cap at 20
      expect(
        DemoSiteConfigSchema.safeParse({
          ...commonNewSectorFields,
          sector: "uretim_ihracat",
          products: ["Ürün 1"],
          exportCountries: listOf21,
        }).success
      ).toBe(false);

      // people, listings, e_ticaret.products cap at 8
      const ninePeople = Array.from({ length: 9 }, (_, i) => ({ name: `Kişi ${i + 1}` }));
      expect(
        DemoSiteConfigSchema.safeParse({ ...validSaglikConfig, people: ninePeople }).success
      ).toBe(false);
      expect(
        DemoSiteConfigSchema.safeParse({ ...validSaglikConfig, people: ninePeople.slice(0, 8) })
          .success
      ).toBe(true);

      const nineListings = Array.from({ length: 9 }, (_, i) => ({ title: `İlan ${i + 1}` }));
      expect(
        DemoSiteConfigSchema.safeParse({
          ...commonNewSectorFields,
          sector: "gayrimenkul",
          services: ["Satış"],
          coverageAreas: ["Merkez"],
          listings: nineListings,
        }).success
      ).toBe(false);

      const nineProducts = Array.from({ length: 9 }, (_, i) => ({ name: `Ürün ${i + 1}` }));
      expect(
        DemoSiteConfigSchema.safeParse({
          ...commonNewSectorFields,
          sector: "e_ticaret",
          categories: ["Kategori 1"],
          products: nineProducts,
        }).success
      ).toBe(false);
    });

    it("bilinmeyen veya eksik sektör değerlerini kesin olarak reddeder", () => {
      const unknownSector = DemoSiteConfigSchema.safeParse({
        ...validYolYardimConfig,
        sector: "restoran",
      });
      expect(unknownSector.success).toBe(false);

      const { sector: _omitted, ...withoutSector } = validYolYardimConfig;
      const missingSector = DemoSiteConfigSchema.safeParse(withoutSector);
      expect(missingSector.success).toBe(false);
    });

    it("geçersiz hex renk kodlarını reddeder ve #RRGGBB formatını kabul eder", () => {
      expect(
        DemoSiteConfigSchema.safeParse({
          ...validYolYardimConfig,
          primaryColor: "#a1B2c3",
          accentColor: "#00ff99",
        }).success
      ).toBe(true);

      for (const badColor of ["#FFF", "red", "123456", "#GGGGGG", "#1234567", "javascript:x"]) {
        expect(
          DemoSiteConfigSchema.safeParse({
            ...validYolYardimConfig,
            primaryColor: badColor,
          }).success
        ).toBe(false);

        expect(
          DemoSiteConfigSchema.safeParse({
            ...validTasimacilikConfig,
            accentColor: badColor,
          }).success
        ).toBe(false);
      }
    });

    it("trustBadges alanını en fazla 4 rozet ile sınırlar", () => {
      expect(
        DemoSiteConfigSchema.safeParse({
          ...validYolYardimConfig,
          trustBadges: ["1", "2", "3", "4"],
        }).success
      ).toBe(true);

      expect(
        DemoSiteConfigSchema.safeParse({
          ...validYolYardimConfig,
          trustBadges: ["1", "2", "3", "4", "5"],
        }).success
      ).toBe(false);
    });

    it("PublicDemoPayloadSchema üst düzey sector ile config.sector uyuşmazlığını reddeder", () => {
      const mismatched = PublicDemoPayloadSchema.safeParse({
        token: VALID_TOKEN,
        sector: "tasimacilik",
        businessName: validYolYardimConfig.businessName,
        config: validYolYardimConfig,
        expiresAt: new Date(Date.now() + 3600_000).toISOString(),
        remainingSeconds: 3600,
      });
      expect(mismatched.success).toBe(false);
    });
  });

  describe("Safe Link Builders", () => {
    it("buildTelHref yalnızca güvenli tel: bağlantıları üretir", () => {
      expect(buildTelHref("0532 111 22 33")).toBe("tel:05321112233");
      expect(buildTelHref("+90 (532) 111-22-33")).toBe("tel:+905321112233");
      expect(buildTelHref("444 1 234")).toBe("tel:4441234");
      expect(buildTelHref("javascript:alert(1)")).toBeNull();
      expect(buildTelHref("tel:05321112233")).toBeNull();
      expect(buildTelHref("123")).toBeNull();
      expect(buildTelHref("")).toBeNull();
    });

    it("buildWhatsAppHref Türk numaralarını normalize eder ve yalnızca https://wa.me/ üretir", () => {
      expect(buildWhatsAppHref("0532 111 22 33")).toBe("https://wa.me/905321112233");
      expect(buildWhatsAppHref("532 111 22 33")).toBe("https://wa.me/905321112233");
      expect(buildWhatsAppHref("+90 532 111 22 33")).toBe("https://wa.me/905321112233");
      expect(buildWhatsAppHref("0090 532 111 22 33")).toBe("https://wa.me/905321112233");
      expect(buildWhatsAppHref("05321112233", "Merhaba konum")).toBe(
        "https://wa.me/905321112233?text=Merhaba%20konum"
      );
      expect(buildWhatsAppHref("javascript:alert(1)")).toBeNull();
      expect(buildWhatsAppHref("12345")).toBeNull();
    });

    it("buildMailtoHref yalnızca güvenli mailto: bağlantıları üretir", () => {
      expect(buildMailtoHref("info@ornek.com.tr")).toBe("mailto:info@ornek.com.tr");
      expect(buildMailtoHref("info@ornek.com", "Teklif Talebi")).toBe(
        "mailto:info@ornek.com?subject=Teklif%20Talebi"
      );
      expect(buildMailtoHref("bad-email")).toBeNull();
      expect(buildMailtoHref("a@b.com\r\nBcc:evil@x.com")).toBeNull();
    });

    it("buildSafeHttpsUrl yalnızca https:// bağlantıları kabul eder", () => {
      expect(buildSafeHttpsUrl("https://growbdijital.com/demo")).toBe(
        "https://growbdijital.com/demo"
      );
      expect(buildSafeHttpsUrl("http://growbdijital.com")).toBeNull();
      expect(buildSafeHttpsUrl("javascript:alert(1)")).toBeNull();
      expect(buildSafeHttpsUrl("data:text/html,<script>alert(1)</script>")).toBeNull();
      expect(buildSafeHttpsUrl("https://user:pass@growbdijital.com")).toBeNull();
    });
  });

  describe("Turkish Initials & Countdown Helpers", () => {
    it("getBusinessInitials Türkçe büyük harf kurallarıyla 1-2 karakter üretir", () => {
      expect(getBusinessInitials("istanbul çekici")).toBe("İÇ");
      expect(getBusinessInitials("ışık nakliyat")).toBe("IN");
      expect(getBusinessInitials("Kapadokya Oto Kurtarma")).toBe("KO");
      expect(getBusinessInitials("ipek")).toBe("İP");
      expect(getBusinessInitials("7/24 Nevşehir Yol Yardım")).toBe("NY");
      expect(getBusinessInitials("   ")).toBe("DM");
    });

    it("formatRemainingTimeTr kalan süreyi anlaşılır Türkçe formata çevirir", () => {
      expect(formatRemainingTimeTr(47 * 3600 + 12 * 60)).toBe("47 sa 12 dk");
      expect(formatRemainingTimeTr(18 * 60)).toBe("18 dk");
      expect(formatRemainingTimeTr(48 * 3600)).toBe("48 sa");
      expect(formatRemainingTimeTr(45)).toBe("1 dk'dan az");
      expect(formatRemainingTimeTr(0)).toBe("Süresi doldu");
      expect(formatRemainingTimeTr(-100)).toBe("Süresi doldu");
    });

    it("isValidDemoToken base64url token biçimini doğrular ve path traversal'ı engeller", () => {
      expect(isValidDemoToken(VALID_TOKEN)).toBe(true);
      expect(isValidDemoToken("abc_123-XYZ_7890-abcdef")).toBe(true);
      expect(isValidDemoToken("short")).toBe(false);
      expect(isValidDemoToken("../admin/demos")).toBe(false);
      expect(isValidDemoToken("token with spaces!!")).toBe(false);
    });

    it("getContrastTextColor açık ve koyu renkler için okunabilir metin rengi seçer", () => {
      expect(getContrastTextColor("#FFFFFF")).toBe("#0F172A");
      expect(getContrastTextColor("#FFC300")).toBe("#0F172A");
      expect(getContrastTextColor("#0F172A")).toBe("#FFFFFF");
      expect(getContrastTextColor("#1E3A8A")).toBe("#FFFFFF");
    });
  });
});

describe("GrowB Demo Server Client (growb-demo-server)", () => {
  const originalEnv = { ...process.env };
  const fetchMock = vi.fn();

  beforeEach(() => {
    vi.stubGlobal("fetch", fetchMock);
    fetchMock.mockReset();
    delete process.env.GROWB_DEMO_API_BASE_URL;
    delete process.env.GROWB_DEMO_API_KEY;
    process.env.GROWB_REPORT_API_BASE_URL = "https://api.growbdijital.com/";
    process.env.GROWB_REPORT_API_KEY = "test-report-key";
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    process.env = { ...originalEnv };
  });

  it("GROWB_DEMO_API_* tanımlı değilse GROWB_REPORT_API_* değişkenlerini kullanır, tanımlıysa önceliklendirir", () => {
    expect(getDemoApiConfig()).toEqual({
      ok: true,
      baseUrl: "https://api.growbdijital.com",
      apiKey: "test-report-key",
    });

    process.env.GROWB_DEMO_API_BASE_URL = "https://demo-api.growbdijital.com///";
    process.env.GROWB_DEMO_API_KEY = "test-demo-key";
    expect(getDemoApiConfig()).toEqual({
      ok: true,
      baseUrl: "https://demo-api.growbdijital.com",
      apiKey: "test-demo-key",
    });
  });

  it("geçersiz token formatında upstream isteği atmadan not_found döner", async () => {
    const result = await fetchDemoByToken("../invalid");
    expect(result).toEqual({ status: "not_found" });
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("200 yanıtında geçerli demo verisini döner ve x-api-key + no-store gönderir", async () => {
    const payload = {
      token: VALID_TOKEN,
      sector: "yol_yardim",
      businessName: validYolYardimConfig.businessName,
      config: validYolYardimConfig,
      expiresAt: new Date(Date.now() + 47 * 3600_000).toISOString(),
      remainingSeconds: 47 * 3600,
    };

    fetchMock.mockResolvedValueOnce(
      new Response(JSON.stringify(payload), {
        status: 200,
        headers: { "content-type": "application/json" },
      })
    );

    const result = await fetchDemoByToken(VALID_TOKEN);
    expect(result.status).toBe("ok");
    if (result.status === "ok") {
      expect(result.demo.businessName).toBe("Kapadokya Oto Kurtarma");
      expect(result.demo.sector).toBe("yol_yardim");
    }

    expect(fetchMock).toHaveBeenCalledTimes(1);
    const [url, init] = fetchMock.mock.calls[0] as [string, RequestInit];
    expect(url).toBe(`https://api.growbdijital.com/v1/demos/${VALID_TOKEN}`);
    expect(init.cache).toBe("no-store");
    expect((init.headers as Record<string, string>)["x-api-key"]).toBe("test-report-key");
  });

  it("preview=true verildiğinde ?preview=1 sorgu parametresini ekler", async () => {
    const payload = {
      token: VALID_TOKEN,
      sector: "tasimacilik",
      businessName: validTasimacilikConfig.businessName,
      config: validTasimacilikConfig,
      expiresAt: new Date(Date.now() + 3600_000).toISOString(),
      remainingSeconds: 3600,
    };

    fetchMock.mockResolvedValueOnce(
      new Response(JSON.stringify(payload), {
        status: 200,
        headers: { "content-type": "application/json" },
      })
    );

    const result = await fetchDemoByToken(VALID_TOKEN, { preview: true });
    expect(result.status).toBe("ok");
    const [url] = fetchMock.mock.calls[0] as [string, RequestInit];
    expect(url).toBe(`https://api.growbdijital.com/v1/demos/${VALID_TOKEN}?preview=1`);
  });

  it("404 yanıtında not_found döner", async () => {
    fetchMock.mockResolvedValueOnce(
      new Response(JSON.stringify({ code: "NOT_FOUND" }), { status: 404 })
    );
    const result = await fetchDemoByToken(VALID_TOKEN);
    expect(result).toEqual({ status: "not_found" });
  });

  it("410 DEMO_EXPIRED ve 410 DEMO_REVOKED yanıtlarını ayırt eder", async () => {
    fetchMock.mockResolvedValueOnce(
      new Response(JSON.stringify({ code: "DEMO_EXPIRED" }), { status: 410 })
    );
    expect(await fetchDemoByToken(VALID_TOKEN)).toEqual({
      status: "expired",
      code: "DEMO_EXPIRED",
    });

    fetchMock.mockResolvedValueOnce(
      new Response(JSON.stringify({ code: "DEMO_REVOKED" }), { status: 410 })
    );
    expect(await fetchDemoByToken(VALID_TOKEN)).toEqual({
      status: "expired",
      code: "DEMO_REVOKED",
    });
  });

  it("200 yanıtında bilinmeyen sektör gelirse not_found döner (fallback yok)", async () => {
    fetchMock.mockResolvedValueOnce(
      new Response(
        JSON.stringify({
          token: VALID_TOKEN,
          sector: "bilinmeyen_sektor",
          businessName: "Test",
          config: { ...validYolYardimConfig, sector: "bilinmeyen_sektor" },
          expiresAt: new Date(Date.now() + 3600_000).toISOString(),
          remainingSeconds: 3600,
        }),
        { status: 200 }
      )
    );

    expect(await fetchDemoByToken(VALID_TOKEN)).toEqual({ status: "not_found" });
  });

  it("500 veya ağ hatasında error döner", async () => {
    fetchMock.mockResolvedValueOnce(new Response("server error", { status: 500 }));
    expect(await fetchDemoByToken(VALID_TOKEN)).toEqual({ status: "error" });

    fetchMock.mockRejectedValueOnce(new Error("ECONNREFUSED"));
    expect(await fetchDemoByToken(VALID_TOKEN)).toEqual({ status: "error" });
  });
});

describe("Demo UI Components", () => {
  it("YolYardimTemplate 7/24 rozeti, varış süresi, hizmetler, güvenlik ve güvenli linkleri render eder", () => {
    render(<YolYardimTemplate config={validYolYardimConfig} />);

    expect(screen.getByRole("heading", { level: 1, name: "Kapadokya Oto Kurtarma" })).toBeTruthy();
    expect(screen.getByText(/Ortalama 18 dk varış/i)).toBeTruthy();
    expect(screen.getByText("7/24 Açık")).toBeTruthy();
    expect(screen.getByText("Çekici / Oto Kurtarma")).toBeTruthy();
    expect(screen.getByText("Aksaray Yolu")).toBeTruthy();
    expect(screen.getByText("Motosiklet")).toBeTruthy();
    expect(screen.getByRole("heading", { name: /Aradıktan sonra nasıl ilerler/i })).toBeTruthy();
    expect(screen.getByRole("heading", { name: /Yardım beklerken güvende kalın/i })).toBeTruthy();

    const telLinks = screen.getAllByRole("link", { name: /Hemen Ara|0532 111 22 33/ });
    expect(telLinks.some((el) => el.getAttribute("href") === "tel:05321112233")).toBe(true);

    const waLinks = screen.getAllByRole("link", { name: /WhatsApp/i });
    expect(
      waLinks.some((el) => el.getAttribute("href")?.startsWith("https://wa.me/905321112233"))
    ).toBe(true);
  });

  it("YolYardimTemplate yalnızca zorunlu alanlarla uydurma 7/24 veya varış süresi göstermeden render edilir", () => {
    const minimalRoadside: YolYardimDemoConfig = {
      schemaVersion: 1,
      sector: "yol_yardim",
      businessName: "Yalın Oto Çekici",
      tagline: "Konya içi araç arızalarında doğrudan çekici yönlendirmesi.",
      city: "Konya",
      phone: "0535 420 42 42",
      primaryColor: "#0F766E",
      accentColor: "#D97706",
      is24Hours: false,
      coverageAreas: [],
      services: ["Oto Çekici"],
    };

    render(<YolYardimTemplate config={minimalRoadside} />);

    expect(screen.getByRole("heading", { level: 1, name: "Yalın Oto Çekici" })).toBeTruthy();
    expect(screen.getAllByText("Oto Çekici").length).toBeGreaterThanOrEqual(1);
    expect(screen.getByRole("heading", { name: /Aradıktan sonra nasıl ilerler/i })).toBeTruthy();
    expect(screen.getByRole("heading", { name: /Yardım beklerken güvende kalın/i })).toBeTruthy();

    expect(screen.queryByText(/7\/24|24 Saat/i)).toBeNull();
    expect(screen.queryByText(/Ortalama .* dk|dakika/i)).toBeNull();
    expect(screen.queryByRole("link", { name: /WhatsApp/i })).toBeNull();
    expect(screen.queryByRole("heading", { name: /Nerelere geliyoruz/i })).toBeNull();
    expect(screen.queryByRole("heading", { name: /Destek verilen araç türleri/i })).toBeNull();
  });

  it("YolYardimTemplate 20 hizmet bölgesini disclosure ile katlar ve geçersiz iletişim verisinde link üretmez", () => {
    const twentyAreas = Array.from({ length: 20 }, (_, i) => `Bölge ${i + 1}`);
    const { container } = render(
      <YolYardimTemplate
        config={{
          ...validYolYardimConfig,
          phone: "javascript:alert(1)",
          whatsappPhone: "bad",
          email: "not-an-email",
          coverageAreas: twentyAreas,
        }}
      />
    );

    expect(screen.getByText("Bölge 1")).toBeTruthy();
    expect(screen.getByText("Bölge 8")).toBeTruthy();
    expect(screen.getByText("Diğer hizmet bölgeleri (12)")).toBeTruthy();
    expect(container.querySelectorAll('a:not([href^="#"])')).toHaveLength(0);
  });

  it("SaglikTemplate tam veriyle WhatsApp öncelikli CTA, hizmetler, ekip, ilk görüşme ve konum bilgilerini render eder", () => {
    const { container } = render(<SaglikTemplate config={validSaglikConfig} />);

    expect(
      screen.getByRole("heading", { level: 1, name: "Kapadokya Fizyoterapi ve Hareket Merkezi" })
    ).toBeTruthy();
    expect(screen.getAllByText("Ortopedik Rehabilitasyon").length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText("İrem Karaca")).toBeTruthy();
    expect(screen.getByText("Fizyoterapist")).toBeTruthy();
    expect(screen.getByText("Selin Yılmaz")).toBeTruthy();
    expect(screen.getByRole("heading", { name: /İlk ziyaret nasıl ilerler/i })).toBeTruthy();
    expect(screen.getByRole("heading", { name: /Bize nasıl ulaşırsınız/i })).toBeTruthy();

    // No invented doctor or specialist titles
    expect(container.textContent).not.toMatch(/doktor|uzman/i);

    const waLinks = screen.getAllByRole("link", { name: /WhatsApp/i });
    expect(
      waLinks.some((el) => el.getAttribute("href")?.startsWith("https://wa.me/905513105050"))
    ).toBe(true);

    const telLinks = screen.getAllByRole("link", { name: /0551 310 50 50|Ara/i });
    expect(telLinks.some((el) => el.getAttribute("href") === "tel:05513105050")).toBe(true);
  });

  it("SaglikTemplate az veriyle (ekipsiz, ilçesiz, WhatsAppsız, tek hizmet) yalnızca gerçek veriyi gösterir", () => {
    const minimalSaglik: SaglikDemoConfig = {
      schemaVersion: 1,
      sector: "saglik",
      businessName: "Defne Beslenme Danışmanlığı",
      tagline: "Konya’da günlük yaşama uyumlu beslenme görüşmeleri.",
      city: "Konya",
      phone: "0533 420 42 18",
      primaryColor: "#2D6A4F",
      accentColor: "#D97706",
      services: ["Bireysel Beslenme Danışmanlığı"],
    };

    const { container } = render(<SaglikTemplate config={minimalSaglik} />);

    expect(
      screen.getByRole("heading", { level: 1, name: "Defne Beslenme Danışmanlığı" })
    ).toBeTruthy();
    expect(screen.getAllByText("Bireysel Beslenme Danışmanlığı").length).toBeGreaterThanOrEqual(1);
    expect(screen.queryByRole("link", { name: /WhatsApp/i })).toBeNull();
    expect(container.textContent).not.toMatch(/WhatsApp/i);
    expect(container.textContent).toMatch(/beslenme yaklaşımı/i);
    expect(container.querySelector("#ekip")).toBeNull();
    expect(container.querySelector("#hakkimizda")).toBeNull();
    expect(container.textContent).not.toMatch(/doktor|uzman/i);

    const telLinks = screen.getAllByRole("link", { name: /Randevu İçin Ara/i });
    expect(telLinks.some((el) => el.getAttribute("href") === "tel:05334204218")).toBe(true);
  });

  it("SaglikTemplate 20 hizmeti disclosure ile katlar ve geçersiz iletişim verisinde link üretmez", () => {
    const twentyServices = Array.from({ length: 20 }, (_, i) => `Sağlık Hizmeti ${i + 1}`);
    const { container } = render(
      <SaglikTemplate
        config={{
          ...validSaglikConfig,
          phone: "javascript:alert(1)",
          whatsappPhone: "bad",
          email: "not-an-email",
          services: twentyServices,
        }}
      />
    );

    expect(screen.getAllByText("Sağlık Hizmeti 1").length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText("Sağlık Hizmeti 8")).toBeTruthy();
    expect(screen.getByText("Diğer çalışma alanları (12)")).toBeTruthy();
    expect(container.querySelectorAll('a:not([href^="#"])')).toHaveLength(0);
  });

  it("selectSaglikHeroPhoto hizmetlere göre uygun görseli seçer ve çok branşlı klinikte genel görsele döner", () => {
    expect(selectSaglikHeroPhoto(["Manuel Terapi", "Ortopedik Rehabilitasyon"]).kind).toBe(
      "physio"
    );
    expect(selectSaglikHeroPhoto(["Bireysel Psikolojik Danışmanlık", "Çift Terapisi"]).kind).toBe(
      "psychology"
    );
    expect(selectSaglikHeroPhoto(["Kilo Yönetimi ve Beslenme Danışmanlığı"]).kind).toBe(
      "nutrition"
    );
    expect(selectSaglikHeroPhoto(["Genel Muayene", "Kan Tahlili"]).kind).toBe("general");
    expect(selectSaglikHeroPhoto(["Manuel Terapi", "Beslenme Danışmanlığı"]).kind).toBe("general");
  });

  it("YapiIsMakinesiTemplate su yalıtımı tam verisiyle arama öncelikli CTA, ücretsiz keşif ve bölgeleri render eder", () => {
    const { container } = render(<YapiIsMakinesiTemplate config={validYapiConfig} />);

    expect(
      screen.getByRole("heading", { level: 1, name: "Anadolu İzolasyon ve Su Yalıtımı" })
    ).toBeTruthy();
    expect(screen.getAllByText(/Ücretsiz Keşif/i).length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText("Teras Su Yalıtımı").length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText("Ürgüp")).toBeTruthy();
    expect(screen.getByRole("heading", { name: /Nerelerde çalışıyoruz/i })).toBeTruthy();
    expect(screen.getByRole("heading", { name: /İş nasıl ilerler/i })).toBeTruthy();
    expect(container.querySelector("#makineler")).toBeNull();

    const telLinks = screen.getAllByRole("link", { name: /Hemen Ara|0532 510 50 18/i });
    expect(telLinks.some((el) => el.getAttribute("href") === "tel:05325105018")).toBe(true);

    const waLinks = screen.getAllByRole("link", { name: /WhatsApp/i });
    expect(
      waLinks.some((el) => el.getAttribute("href")?.startsWith("https://wa.me/905325105018"))
    ).toBe(true);
  });

  it("YapiIsMakinesiTemplate az veriyle (makinesiz, ilçesiz, WhatsAppsız, hasFreeSurvey=false) ücretsiz keşif ve WhatsApp göstermez", () => {
    const minimalYapi: YapiIsMakinesiDemoConfig = {
      schemaVersion: 1,
      sector: "yapi_is_makinesi",
      businessName: "Yalın Hafriyat",
      tagline: "Konya içi arsa temel kazısı ve saha hafriyat çalışmaları.",
      city: "Konya",
      phone: "0535 420 42 70",
      primaryColor: "#57534E",
      accentColor: "#B45309",
      services: ["Temel Kazısı ve Hafriyat"],
      coverageAreas: ["Konya Merkez", "Selçuklu"],
      hasFreeSurvey: false,
    };

    const { container } = render(<YapiIsMakinesiTemplate config={minimalYapi} />);

    expect(screen.getByRole("heading", { level: 1, name: "Yalın Hafriyat" })).toBeTruthy();
    expect(screen.getAllByText("Temel Kazısı ve Hafriyat").length).toBeGreaterThanOrEqual(1);
    expect(screen.queryByRole("link", { name: /WhatsApp/i })).toBeNull();
    expect(container.textContent).not.toMatch(/WhatsApp/i);
    expect(container.textContent).not.toMatch(/ücretsiz/i);
    expect(container.querySelector("#makineler")).toBeNull();
    expect(container.querySelector("#hakkimizda")).toBeNull();

    const telLinks = screen.getAllByRole("link", { name: /Hemen Ara/i });
    expect(telLinks.some((el) => el.getAttribute("href") === "tel:05354204270")).toBe(true);
  });

  it("YapiIsMakinesiTemplate aynı listedeki iki hizmete asla aynı açıklamayı vermez ve 20 öğelik listeleri katlar", () => {
    const twentyServices = [
      "Teras Su Yalıtımı",
      "Balkon Su Yalıtımı",
      "Parapet Su Yalıtımı",
      ...Array.from({ length: 17 }, (_, i) => `Özel Saha İşi ${i + 1}`),
    ];
    const twentyMachines = Array.from({ length: 20 }, (_, i) => `İş Makinesi ${i + 1}`);
    const twentyAreas = Array.from({ length: 20 }, (_, i) => `Çalışma Bölgesi ${i + 1}`);

    const resolved = resolveYapiServiceItems(twentyServices);
    const nonEmptyDescriptions = resolved
      .map((item) => item.description)
      .filter((d): d is string => Boolean(d));
    expect(new Set(nonEmptyDescriptions).size).toBe(nonEmptyDescriptions.length);
    // Teras gets the description; Balkon and Parapet share the same category so they show title alone
    expect(resolved[0]?.description).toBeTruthy();
    expect(resolved[1]?.description).toBeUndefined();
    expect(resolved[2]?.description).toBeUndefined();
    expect(resolved[3]?.description).toBeUndefined();

    const { container } = render(
      <YapiIsMakinesiTemplate
        config={{
          ...validYapiConfig,
          phone: "javascript:alert(1)",
          whatsappPhone: "bad",
          email: "not-an-email",
          services: twentyServices,
          machines: twentyMachines,
          coverageAreas: twentyAreas,
          hasFreeSurvey: false,
        }}
      />
    );

    expect(screen.getByText("Diğer hizmetler (12)")).toBeTruthy();
    expect(screen.getByText("Diğer makineler (10)")).toBeTruthy();
    expect(screen.getByText("Diğer çalışma bölgeleri (10)")).toBeTruthy();
    expect(container.querySelectorAll('a:not([href^="#"])')).toHaveLength(0);
  });

  it("selectYapiSpecialty ve selectYapiHeroPhoto üç alt sektörü ve nötr seçimi doğru ayırır", () => {
    expect(selectYapiSpecialty(["Teras Su Yalıtımı", "Çatı İzolasyonu"])).toBe("waterproofing");
    expect(selectYapiHeroPhoto(["Teras Su Yalıtımı"]).kind).toBe("waterproofing");

    expect(
      selectYapiSpecialty(["Temel Kazısı", "Arazi Tesviye", "Moloz Alımı"], ["Ekskavatör"])
    ).toBe("excavation");
    expect(selectYapiHeroPhoto(["Temel Kazısı", "Hafriyat"]).kind).toBe("excavation");

    expect(
      selectYapiSpecialty(["Ekskavatör Kiralama", "Beko Loder Kiralama"], ["22 Ton Ekskavatör"])
    ).toBe("machine_rental");
    expect(selectYapiHeroPhoto(["İş Makinesi Kiralama"], ["Kepçe"]).kind).toBe("machine_rental");

    // Mixed or unmatched falls back to neutral general
    expect(selectYapiSpecialty(["Teras Su Yalıtımı", "Temel Kazısı"])).toBe("general");
    expect(selectYapiSpecialty(["Genel Şantiye Uygulaması"])).toBe("general");
    expect(selectYapiHeroPhoto(["Genel Şantiye Uygulaması"]).kind).toBe("general");
  });

  it("DisKlinigiTemplate tam veriyle WhatsApp öncelikli CTA, gruplanmış tedaviler, ekip, ilk muayene ve ani diş ağrısı rehberini render eder", () => {
    const { container } = render(<DisKlinigiTemplate config={validDisConfig} />);

    expect(
      screen.getByRole("heading", { level: 1, name: "Berrak Ağız ve Diş Sağlığı Kliniği" })
    ).toBeTruthy();
    expect(screen.getByRole("navigation", { name: "Tedavi grupları" })).toBeTruthy();
    expect(screen.getByText("Koruyucu ve Genel Bakım")).toBeTruthy();
    expect(screen.getByText("Estetik ve Gülüş")).toBeTruthy();
    expect(screen.getByText("Cerrahi, İmplant ve Protez")).toBeTruthy();
    expect(screen.getByText("Çocuk Diş Hekimliği")).toBeTruthy();
    expect(screen.getByText("Dt. Ece Karahan")).toBeTruthy();
    expect(screen.getByText("Sude Demir")).toBeTruthy();
    expect(
      screen.getByRole("heading", { name: /İlk muayene genel olarak nasıl ilerler/i })
    ).toBeTruthy();
    expect(
      screen.getByRole("heading", { name: /Diş hekimi randevusundan çekiniyor musunuz/i })
    ).toBeTruthy();
    expect(
      screen.getByRole("heading", { name: /Randevuya kadar neler yapabilirsiniz/i })
    ).toBeTruthy();
    expect(screen.getByRole("heading", { name: /Kliniğe nasıl ulaşırsınız/i })).toBeTruthy();

    // No painlessness promise or invented specialist titles
    expect(container.textContent).not.toMatch(/ağrısız|acısız|uzman/i);

    const waLinks = screen.getAllByRole("link", { name: /WhatsApp/i });
    expect(
      waLinks.some((el) => el.getAttribute("href")?.startsWith("https://wa.me/905523405050"))
    ).toBe(true);

    const telLinks = screen.getAllByRole("link", { name: /0552 340 50 50|Ara/i });
    expect(telLinks.some((el) => el.getAttribute("href") === "tel:05523405050")).toBe(true);
  });

  it("DisKlinigiTemplate az veriyle (ekipsiz, ilçesiz, WhatsAppsız, tek tedavi) aramayı ana buton yapar ve yalnızca gerçek veriyi gösterir", () => {
    const minimalDis: DisKlinigiDemoConfig = {
      schemaVersion: 1,
      sector: "dis_klinigi",
      businessName: "Mavi İnci Diş Muayenehanesi",
      tagline: "Konya’da düzenli diş kontrolü ve temel ağız sağlığı muayeneleri.",
      city: "Konya",
      phone: "0534 420 42 80",
      primaryColor: "#0284C7",
      accentColor: "#0EA5E9",
      services: ["Diş Muayenesi ve Çürük Tedavisi"],
    };

    const { container } = render(<DisKlinigiTemplate config={minimalDis} />);

    expect(
      screen.getByRole("heading", { level: 1, name: "Mavi İnci Diş Muayenehanesi" })
    ).toBeTruthy();
    expect(screen.getByText("Diş Muayenesi ve Çürük Tedavisi")).toBeTruthy();
    expect(screen.queryByRole("link", { name: /WhatsApp/i })).toBeNull();
    expect(container.textContent).not.toMatch(/WhatsApp/i);
    expect(container.querySelector("#ekip")).toBeNull();
    expect(container.querySelector("#hakkimizda")).toBeNull();
    expect(container.textContent).not.toMatch(/ağrısız|acısız|uzman/i);

    const telLinks = screen.getAllByRole("link", { name: /Randevu İçin Ara/i });
    expect(telLinks.some((el) => el.getAttribute("href") === "tel:05344204280")).toBe(true);
  });

  it("resolveDisTreatments aynı listedeki iki tedaviye asla aynı açıklamayı vermez ve gruplandırmayı doğru uygular", () => {
    const twentyTreatments = [
      "Kompozit Dolgu",
      "Çürük Tedavisi",
      "Diş Dolgusu",
      "Dental İmplant",
      "Tek Diş İmplant",
      "Diş Beyazlatma",
      "Çocuk Diş Muayenesi",
      ...Array.from({ length: 13 }, (_, i) => `Özel Klinik Uygulaması ${i + 1}`),
    ];

    const resolved = resolveDisTreatments(twentyTreatments);
    expect(resolved.isGrouped).toBe(true);

    const descriptions = resolved.flatItems
      .map((item) => item.description)
      .filter((d): d is string => Boolean(d));
    expect(new Set(descriptions).size).toBe(descriptions.length);

    // First dolgu gets description; colliding second/third omit description
    expect(resolved.flatItems[0]?.description).toBeTruthy();
    expect(resolved.flatItems[1]?.description).toBeUndefined();
    expect(resolved.flatItems[2]?.description).toBeUndefined();
    // First implant gets description; colliding second omits description
    expect(resolved.flatItems[3]?.description).toBeTruthy();
    expect(resolved.flatItems[4]?.description).toBeUndefined();
    // Unmatched item omits description cleanly
    expect(resolved.flatItems[7]?.description).toBeUndefined();

    // Ungrouped 20 unmatched treatments fold behind disclosure and block unsafe links
    const unmatchedTwenty = Array.from({ length: 20 }, (_, i) => `Klinik Uygulaması ${i + 1}`);
    expect(resolveDisTreatments(unmatchedTwenty).isGrouped).toBe(false);

    const { container } = render(
      <DisKlinigiTemplate
        config={{
          ...validDisConfig,
          phone: "javascript:alert(1)",
          whatsappPhone: "bad",
          email: "not-an-email",
          services: unmatchedTwenty,
        }}
      />
    );
    expect(screen.getByText("Diğer tedaviler (12)")).toBeTruthy();
    expect(container.querySelectorAll('a:not([href^="#"])')).toHaveLength(0);
  });

  it("selectDisHeroPhoto tedavi ağırlığına göre uygun klinik görselini seçer", () => {
    expect(selectDisHeroPhoto(["Diş Beyazlatma", "Porselen Lamina", "Gülüş Tasarımı"]).kind).toBe(
      "aesthetic"
    );
    expect(
      selectDisHeroPhoto(["Çocuk Diş Muayenesi", "Süt Dişi Tedavisi", "Yer Tutucu"]).kind
    ).toBe("pediatric");
    expect(
      selectDisHeroPhoto(["Genel Diş Muayenesi", "Kanal Tedavisi", "Diş Beyazlatma"]).kind
    ).toBe("general");
  });

  it("GayrimenkulTemplate portföy kayıtlarını fotoğrafsız, fiyat/WhatsApp bağlantılarıyla ve mülk sahibi rehberiyle render eder", () => {
    const gayrimenkulConfig: GayrimenkulDemoConfig = {
      schemaVersion: 1,
      sector: "gayrimenkul",
      businessName: "Kaya & Ortakları Gayrimenkul",
      tagline: "Çankaya’da konut satış, kiralama ve yerel danışmanlık.",
      city: "Ankara",
      district: "Çankaya",
      phone: "0532 410 06 10",
      whatsappPhone: "0532 410 06 10",
      email: "iletisim@kayaortaklari-ornek.com.tr",
      address: "İran Caddesi No: 34, Çankaya / Ankara",
      workingHours: "Pazartesi – Cumartesi · 09:30 – 19:00",
      primaryColor: "#243B35",
      accentColor: "#9A6F3B",
      aboutText: "Bölgeyi sokak düzeyinde tanıyarak şeffaf süreç yürütüyoruz.",
      trustBadges: ["Yerinde Gösterim", "Tapu Süreç Takibi"],
      services: ["Konut Satış Danışmanlığı", "Konut Kiralama", "Yatırım Danışmanlığı"],
      coverageAreas: ["Gaziosmanpaşa", "Çayyolu", "Oran"],
      listings: [
        {
          title: "Gaziosmanpaşa 3+1 Güney Cepheli Daire",
          detail: "Brüt 155 m², kapalı otoparklı.",
          price: "9.450.000 TL",
        },
        {
          title: "Çayyolu Bahçeli Müstakil Konut",
        },
      ],
    };

    const { container } = render(<GayrimenkulTemplate config={gayrimenkulConfig} />);

    expect(
      screen.getByRole("heading", { level: 1, name: "Kaya & Ortakları Gayrimenkul" })
    ).toBeTruthy();
    expect(screen.getByRole("heading", { name: /Mülkünüzü satmak mı istiyorsunuz/i })).toBeTruthy();

    const listingsSection = container.querySelector("#portfoy");
    expect(listingsSection).not.toBeNull();
    // Strict rule: never render any generic photo inside listings
    expect(listingsSection?.querySelectorAll("img")).toHaveLength(0);

    expect(screen.getByText("9.450.000 TL")).toBeTruthy();
    expect(screen.getByText("Fiyat için sorun")).toBeTruthy();

    const listingLinks = Array.from(
      listingsSection?.querySelectorAll('a[href^="https://wa.me/"]') ?? []
    );
    expect(listingLinks).toHaveLength(2);
    expect(decodeURIComponent(listingLinks[0]?.getAttribute("href") ?? "")).toContain(
      "Gaziosmanpaşa 3+1 Güney Cepheli Daire"
    );
    expect(decodeURIComponent(listingLinks[1]?.getAttribute("href") ?? "")).toContain(
      "Çayyolu Bahçeli Müstakil Konut"
    );
  });

  it("GayrimenkulTemplate az veriyle, ilansız ve WhatsApp olmadan eksiksiz render edilir", () => {
    const minimalGayrimenkul: GayrimenkulDemoConfig = {
      schemaVersion: 1,
      sector: "gayrimenkul",
      businessName: "Sade Emlak Ofisi",
      tagline: "Konya’da yerel konut ve iş yeri danışmanlığı.",
      city: "Konya",
      phone: "0533 420 42 90",
      primaryColor: "#1E2F42",
      accentColor: "#A37B4C",
      services: ["Konut ve İş Yeri Danışmanlığı"],
      coverageAreas: ["Konya Merkez"],
    };

    const { container } = render(<GayrimenkulTemplate config={minimalGayrimenkul} />);

    expect(screen.getByRole("heading", { level: 1, name: "Sade Emlak Ofisi" })).toBeTruthy();
    expect(container.querySelector("#portfoy")).toBeNull();
    expect(container.querySelector("#hakkimizda")).toBeNull();
    expect(screen.queryByRole("link", { name: /WhatsApp/i })).toBeNull();
    expect(container.textContent).not.toMatch(/WhatsApp/i);
    expect(screen.getByRole("heading", { name: /Mülkünüzü satmak mı istiyorsunuz/i })).toBeTruthy();

    const telLinks = screen.getAllByRole("link", { name: /0533 420 42 90/i });
    expect(telLinks.some((el) => el.getAttribute("href") === "tel:05334204290")).toBe(true);
  });

  it("resolveGayrimenkulServices iki hizmete asla aynı açıklamayı vermez ve selectGayrimenkulHeroPhoto doğru uzmanlığı seçer", () => {
    const twentyServices = [
      "Konut Satış Danışmanlığı",
      "Daire Satış Danışmanlığı",
      "İmarlı Arsa Satışı",
      "Arsa Danışmanlığı",
      "Tarla ve Bağ Arazisi",
      ...Array.from({ length: 15 }, (_, i) => `Özel Danışmanlık Hizmeti ${i + 1}`),
    ];

    const resolved = resolveGayrimenkulServices(twentyServices);
    const descriptions = resolved
      .map((item) => item.description)
      .filter((d): d is string => Boolean(d));
    expect(new Set(descriptions).size).toBe(descriptions.length);

    expect(resolved[0]?.description).toBeTruthy();
    expect(resolved[1]?.description).toBeUndefined();
    expect(resolved[5]?.description).toBeUndefined();

    expect(selectGayrimenkulSpecialty(["İmarlı Arsa", "Tarla ve Bağ"])).toBe("arsa");
    expect(selectGayrimenkulHeroPhoto(["Yazlık ve Villa Satışı", "Müstakil Ev"]).kind).toBe(
      "yazlik"
    );
    expect(selectGayrimenkulHeroPhoto(["Konut Kiralama", "Ofis Kiralama"]).kind).toBe("kiralama");
    expect(selectGayrimenkulHeroPhoto(["Konut Satış Danışmanlığı", "Daire Satışı"]).kind).toBe(
      "konut"
    );
    expect(selectGayrimenkulHeroPhoto(["Özel Portföy Hizmeti"]).kind).toBe("genel");
  });

  it("TasimacilikTemplate sigorta/asansör/paketleme vurguları, hikaye, güzergâhlar ve filoyu render eder", () => {
    render(<TasimacilikTemplate config={validTasimacilikConfig} />);

    expect(screen.getAllByText(validTasimacilikConfig.businessName).length).toBeGreaterThanOrEqual(
      1
    );
    expect(screen.getByText("Sigortalı Taşıma Seçeneği")).toBeTruthy();
    expect(screen.getByText("Asansörlü Taşıma")).toBeTruthy();
    expect(screen.getByText("Paketleme")).toBeTruthy();
    expect(screen.getByText(/eski evinizden yeni adresinize/i)).toBeTruthy();
    expect(screen.getByRole("heading", { name: "Bizi tanıyın" })).toBeTruthy();
    expect(screen.getByRole("heading", { name: "Araçlarımız" })).toBeTruthy();
    expect(screen.getByRole("heading", { name: /Taşınma nasıl ilerler/i })).toBeTruthy();
    expect(screen.getByRole("heading", { name: /Taşınma planınızı birlikte/i })).toBeTruthy();
    expect(screen.getByText(validTasimacilikConfig.workingHours!)).toBeTruthy();
    expect(screen.getByText(validTasimacilikConfig.address!)).toBeTruthy();
    expect(screen.queryByText(/Planlı Teslimat Takibi/i)).toBeNull();
    expect(screen.getByText("Nevşehir - İstanbul")).toBeTruthy();
    expect(screen.getByText(/6 adet kapalı çelik kasa/)).toBeTruthy();
  });

  it("DemoExpiredState süre dolumu ve iptal mesajlarını müşteri bilgisi sızdırmadan gösterir", () => {
    const { rerender } = render(<DemoExpiredState code="DEMO_EXPIRED" />);
    expect(
      screen.getByRole("heading", {
        level: 1,
        name: "Bu demo bağlantısının süresi doldu (48 saat)",
      })
    ).toBeTruthy();

    rerender(<DemoExpiredState code="DEMO_REVOKED" />);
    expect(
      screen.getByRole("heading", { level: 1, name: "Bu demo bağlantısı iptal edildi" })
    ).toBeTruthy();
  });

  it("DemoPreviewBar kalan süreyi ve GrowB WhatsApp yayına alma CTA'sını gösterir", () => {
    render(
      <DemoPreviewBar
        businessName="Kapadokya Oto Kurtarma"
        expiresAt={new Date(Date.now() + 47 * 3600_000 + 12 * 60_000).toISOString()}
        remainingSeconds={47 * 3600 + 12 * 60}
      />
    );

    expect(screen.getByText("47 sa 12 dk")).toBeTruthy();
    const cta = screen.getByRole("link", { name: /Bu siteyi yayına al/ });
    expect(cta.getAttribute("href")).toMatch(/^https:\/\/wa\.me\/905414842426\?text=/);
  });

  it("TasimacilikTemplate yalnızca zorunlu alanlarla eksiksiz render edilir ve kapalı özellikleri iddia etmez", () => {
    const minimalConfig: TasimacilikDemoConfig = {
      schemaVersion: 1,
      sector: "tasimacilik",
      businessName: "Yalın Nakliyat",
      tagline: "Konya içi düzenli ev ve iş yeri taşımacılığı.",
      city: "Konya",
      phone: "0532 500 42 42",
      primaryColor: "#1E3A8A",
      accentColor: "#F59E0B",
      serviceModes: ["Evden Eve Nakliyat"],
      routes: [],
      hasInsuredShipping: false,
      hasElevatorService: false,
      hasPackagingService: false,
    };

    render(<TasimacilikTemplate config={minimalConfig} />);

    expect(screen.getAllByText(/Yalın Nakliyat/).length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText("Evden Eve Nakliyat")).toBeTruthy();
    expect(screen.getByText(minimalConfig.tagline)).toBeTruthy();
    expect(screen.getByRole("heading", { name: /Taşınma nasıl ilerler/i })).toBeTruthy();
    expect(screen.getByRole("heading", { name: /Aramadan önce aklınızda olsun/i })).toBeTruthy();
    expect(screen.getByRole("heading", { name: /Taşınma planınızı birlikte/i })).toBeTruthy();
    expect(screen.queryByText(/sigorta|asansör|paketleme|ambalaj|teslimat|takip/i)).toBeNull();
    expect(screen.queryByRole("link", { name: /WhatsApp/ })).toBeNull();
    expect(screen.getByRole("navigation")).toBeTruthy();
    expect(screen.getByRole("contentinfo")).toBeTruthy();
  });

  it("geçersiz iletişim alanları bağlantı oluşturmaz", () => {
    const { container } = render(
      <TasimacilikTemplate
        config={{
          ...validTasimacilikConfig,
          phone: "javascript:alert(1)",
          email: "bad-email",
          whatsappPhone: "123",
        }}
      />
    );
    expect(container.querySelectorAll('a:not([href^="#"])')).toHaveLength(0);
  });

  it("aynı hizmeti hizmet adı, rozet ve seçenek olarak tekrarlamaz", () => {
    const manyServicesConfig: TasimacilikDemoConfig = {
      ...validTasimacilikConfig,
      businessName:
        "Kapadokya İç Anadolu Uluslararası Asansörlü Sigortalı Evden Eve Nakliyat Lojistik ve Depolama Ltd. Şti.",
      trustBadges: ["Dış Cephe Asansör Desteği", "Özenli Ambalajlama", "Planlı Teslimat Takibi"],
      serviceModes: [
        "Evden Eve Nakliyat",
        "Şehirlerarası Nakliyat",
        "Eşya Depolama",
        "Ofis Taşıma",
        "Asansörlü Taşıma",
        "Parça Eşya Taşıma",
        "Fuar Taşımacılığı",
        "Piyano Taşıma",
      ],
    };

    render(<TasimacilikTemplate config={manyServicesConfig} />);

    expect(screen.getByText("Piyano Taşıma")).toBeTruthy();
    expect(screen.getByText("Asansörlü Taşıma")).toBeTruthy();
    expect(screen.getByText("Paketleme")).toBeTruthy();
    expect(screen.getByText("Planlı Teslimat Takibi")).toBeTruthy();
    expect(screen.queryByText(/Dış Cephe Asansör Desteği|Özenli Ambalajlama/)).toBeNull();
  });
});

describe("Demo Theme Adaptive Contrast Engine (demo-theme)", () => {
  const colorPairs: Array<[string, string]> = [
    ["#FFFFFF", "#F8FAFC"],
    ["#FEF08A", "#BAE6FD"],
    ["#FFC300", "#0A0A0A"],
    ["#000000", "#111827"],
    ["#0F766E", "#D97706"],
    ["#767676", "#888888"],
    ["#DC2626", "#1E3A8A"],
  ];

  it("herhangi bir marka renk çifti için WCAG AA (>= 4.5:1) okunabilirlik sağlar", () => {
    for (const [primary, accent] of colorPairs) {
      const tokens = buildDemoThemeTokens(primary, accent);

      expect(getContrastRatio(tokens.primary, tokens.primaryFg)).toBeGreaterThanOrEqual(4.5);
      expect(getContrastRatio(tokens.primaryInk, DEMO_SURFACE_STONE)).toBeGreaterThanOrEqual(6);
      expect(getContrastRatio(tokens.primaryInk, DEMO_TEXT_WHITE)).toBeGreaterThanOrEqual(6);
      expect(getContrastRatio(tokens.accent, DEMO_SURFACE_STONE)).toBeGreaterThanOrEqual(3);
      expect(getContrastRatio(tokens.footer, DEMO_TEXT_WHITE)).toBeGreaterThanOrEqual(8);
      expect(getContrastRatio(tokens.footerAccent, tokens.footer)).toBeGreaterThanOrEqual(3);

      const yyTokens = buildYolYardimThemeTokens(primary, accent);
      expect(getContrastRatio(yyTokens.nightBg, DEMO_TEXT_WHITE)).toBeGreaterThanOrEqual(12);
      expect(getContrastRatio(yyTokens.heroCallBg, yyTokens.heroCallFg)).toBeGreaterThanOrEqual(
        4.5
      );
      expect(getContrastRatio(yyTokens.heroCallBg, yyTokens.nightBg)).toBeGreaterThanOrEqual(3);
      expect(getContrastRatio(yyTokens.heroAccent, yyTokens.nightBg)).toBeGreaterThanOrEqual(4.5);
      expect(getContrastRatio(yyTokens.primaryInk, YOL_YARDIM_MIST_BG)).toBeGreaterThanOrEqual(6);

      const sgTokens = buildSaglikThemeTokens(primary, accent);
      expect(getContrastRatio(sgTokens.ctaBg, sgTokens.ctaFg)).toBeGreaterThanOrEqual(4.5);
      expect(getContrastRatio(sgTokens.ctaBorder, sgTokens.heroBg)).toBeGreaterThanOrEqual(3);
      expect(getContrastRatio(sgTokens.primaryInk, SAGLIK_LINEN_BG)).toBeGreaterThanOrEqual(6);
      expect(getContrastRatio(sgTokens.primaryInk, DEMO_TEXT_WHITE)).toBeGreaterThanOrEqual(6);
      expect(getContrastRatio(sgTokens.footer, DEMO_TEXT_WHITE)).toBeGreaterThanOrEqual(8);
      expect(getContrastRatio(sgTokens.footerAccent, sgTokens.footer)).toBeGreaterThanOrEqual(4.5);
      expect(getContrastRatio(sgTokens.footerCtaBg, sgTokens.footerCtaFg)).toBeGreaterThanOrEqual(
        4.5
      );
      expect(getContrastRatio(sgTokens.footerCtaBg, sgTokens.footer)).toBeGreaterThanOrEqual(3);

      const ymTokens = buildYapiThemeTokens(primary, accent);
      expect(getContrastRatio(ymTokens.ctaBg, ymTokens.ctaFg)).toBeGreaterThanOrEqual(4.5);
      expect(getContrastRatio(ymTokens.ctaBorder, ymTokens.heroBg)).toBeGreaterThanOrEqual(3);
      expect(getContrastRatio(ymTokens.primaryInk, YAPI_CONCRETE_BG)).toBeGreaterThanOrEqual(6);
      expect(getContrastRatio(ymTokens.primaryInk, YAPI_STONE_BG)).toBeGreaterThanOrEqual(6);
      expect(getContrastRatio(ymTokens.primaryInk, DEMO_TEXT_WHITE)).toBeGreaterThanOrEqual(6);
      expect(getContrastRatio(ymTokens.footer, DEMO_TEXT_WHITE)).toBeGreaterThanOrEqual(8.5);
      expect(getContrastRatio(ymTokens.footerAccent, ymTokens.footer)).toBeGreaterThanOrEqual(4.5);
      expect(getContrastRatio(ymTokens.footerCtaBg, ymTokens.footerCtaFg)).toBeGreaterThanOrEqual(
        4.5
      );
      expect(getContrastRatio(ymTokens.footerCtaBg, ymTokens.footer)).toBeGreaterThanOrEqual(3);
      expect(getContrastRatio(ymTokens.surveyBg, ymTokens.surveyFg)).toBeGreaterThanOrEqual(7);
      expect(getContrastRatio(ymTokens.surveyDot, ymTokens.surveyBg)).toBeGreaterThanOrEqual(4.5);

      const dkTokens = buildDisThemeTokens(primary, accent);
      expect(getContrastRatio(dkTokens.ctaBg, dkTokens.ctaFg)).toBeGreaterThanOrEqual(4.5);
      expect(getContrastRatio(dkTokens.ctaBorder, DEMO_TEXT_WHITE)).toBeGreaterThanOrEqual(3);
      expect(getContrastRatio(dkTokens.primaryInk, DIS_PORCELAIN_BG)).toBeGreaterThanOrEqual(6);
      expect(getContrastRatio(dkTokens.primaryInk, dkTokens.bandTint)).toBeGreaterThanOrEqual(6);
      expect(getContrastRatio(dkTokens.primaryInk, dkTokens.glazeBg)).toBeGreaterThanOrEqual(6);
      expect(getContrastRatio(dkTokens.primaryInk, DEMO_TEXT_WHITE)).toBeGreaterThanOrEqual(6);
      expect(getContrastRatio(dkTokens.footer, DEMO_TEXT_WHITE)).toBeGreaterThanOrEqual(8.5);
      expect(getContrastRatio(dkTokens.footerAccent, dkTokens.footer)).toBeGreaterThanOrEqual(4.5);
      expect(getContrastRatio(dkTokens.footerCtaBg, dkTokens.footerCtaFg)).toBeGreaterThanOrEqual(
        4.5
      );
      expect(getContrastRatio(dkTokens.footerCtaBg, dkTokens.footer)).toBeGreaterThanOrEqual(3);

      const gmTokens = buildGayrimenkulThemeTokens(primary, accent);
      expect(getContrastRatio(gmTokens.ctaBg, gmTokens.ctaFg)).toBeGreaterThanOrEqual(4.5);
      expect(getContrastRatio(gmTokens.ctaBorder, gmTokens.bandBg)).toBeGreaterThanOrEqual(3);
      expect(
        getContrastRatio(gmTokens.primaryInk, GAYRIMENKUL_ALABASTER_BG)
      ).toBeGreaterThanOrEqual(6);
      expect(getContrastRatio(gmTokens.primaryInk, gmTokens.bandBg)).toBeGreaterThanOrEqual(6);
      expect(getContrastRatio(gmTokens.primaryInk, gmTokens.tintBg)).toBeGreaterThanOrEqual(6);
      expect(getContrastRatio(gmTokens.primaryInk, DEMO_TEXT_WHITE)).toBeGreaterThanOrEqual(6);
      expect(getContrastRatio(gmTokens.footer, DEMO_TEXT_WHITE)).toBeGreaterThanOrEqual(8.5);
      expect(getContrastRatio(gmTokens.footerAccent, gmTokens.footer)).toBeGreaterThanOrEqual(4.5);
      expect(getContrastRatio(gmTokens.footerCtaBg, gmTokens.footerCtaFg)).toBeGreaterThanOrEqual(
        4.5
      );
      expect(getContrastRatio(gmTokens.footerCtaBg, gmTokens.footer)).toBeGreaterThanOrEqual(3);
    }
  });
});
