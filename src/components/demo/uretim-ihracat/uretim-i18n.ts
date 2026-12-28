import { buildMailtoHref, buildTelHref, buildWhatsAppHref } from "@/lib/growb-demo-types";
import type { DemoLang } from "./standards-reference";

export function resolveDemoLang(raw?: string | string[] | null): DemoLang {
  const value = Array.isArray(raw) ? raw[0] : raw;
  return value?.trim().toLowerCase() === "en" ? "en" : "tr";
}

/**
 * Formats Turkish local phone numbers into international `+90 ...` format for
 * English-speaking buyers while preserving original formatting in Turkish.
 */
export function formatPhoneForLang(phone: string, lang: DemoLang): string {
  const clean = phone.trim();
  if (lang === "tr") return clean;

  const digits = clean.replace(/\D/g, "");
  if (clean.startsWith("+")) {
    return clean;
  }

  let intlDigits = digits;
  if (digits.startsWith("00") && digits.length >= 12) {
    intlDigits = digits.slice(2);
  } else if (digits.startsWith("0") && digits.length === 11) {
    intlDigits = `90${digits.slice(1)}`;
  } else if (digits.length === 10 && /^[23458]/.test(digits)) {
    intlDigits = `90${digits}`;
  } else {
    return clean;
  }

  if (intlDigits.startsWith("90") && intlDigits.length === 12) {
    const rest = intlDigits.slice(2);
    return `+90 ${rest.slice(0, 3)} ${rest.slice(3, 6)} ${rest.slice(6, 8)} ${rest.slice(8, 10)}`;
  }

  return `+${intlDigits}`;
}

export function buildTelHrefForLang(phone: string, lang: DemoLang): string | null {
  return buildTelHref(formatPhoneForLang(phone, lang));
}

export function buildQuoteMessage(
  businessName: string,
  lang: DemoLang,
  productName?: string
): string {
  if (lang === "en") {
    const productLine = productName
      ? `Product: ${productName}`
      : "Product: [Please specify product]";
    return [
      `Hello ${businessName}, I would like to request a quote.`,
      productLine,
      "Quantity: [Please specify quantity]",
      "Destination country: [Please specify country]",
    ].join("\n");
  }

  const productLine = productName ? `Ürün: ${productName}` : "Ürün: [Ürün adını yazınız]";
  return [
    `Merhaba ${businessName}, teklif almak istiyorum.`,
    productLine,
    "Miktar: [Miktarı yazınız]",
    "Teslimat ülkesi: [Ülkeyi yazınız]",
  ].join("\n");
}

export function buildEmailQuoteHref(
  email: string | undefined,
  businessName: string,
  lang: DemoLang,
  productName?: string
): string | null {
  const subject =
    lang === "en"
      ? productName
        ? `Quote Request — ${productName}`
        : `Quote Request — ${businessName}`
      : productName
        ? `Teklif Talebi — ${productName}`
        : `Teklif Talebi — ${businessName}`;

  const baseMailto = buildMailtoHref(email, subject);
  if (!baseMailto) return null;

  const body = buildQuoteMessage(businessName, lang, productName);
  return `${baseMailto}&body=${encodeURIComponent(body)}`;
}

export interface PrimaryQuoteLink {
  channel: "whatsapp" | "email" | "phone";
  href: string;
  isExternal: boolean;
}

export function resolvePrimaryQuoteLink(params: {
  businessName: string;
  phone: string;
  whatsappPhone?: string;
  email?: string;
  lang: DemoLang;
  productName?: string;
}): PrimaryQuoteLink | null {
  const message = buildQuoteMessage(params.businessName, params.lang, params.productName);
  const waHref = buildWhatsAppHref(params.whatsappPhone, message);
  if (waHref) {
    return { channel: "whatsapp", href: waHref, isExternal: true };
  }

  const mailHref = buildEmailQuoteHref(
    params.email,
    params.businessName,
    params.lang,
    params.productName
  );
  if (mailHref) {
    return { channel: "email", href: mailHref, isExternal: false };
  }

  const telHref = buildTelHrefForLang(params.phone, params.lang);
  if (telHref) {
    return { channel: "phone", href: telHref, isExternal: false };
  }

  return null;
}

export interface UretimCopy {
  catalogueEyebrow: string;
  languageSwitchLabel: string;
  navAriaLabel: string;
  navProducts: string;
  navCapabilities: string;
  navCertificates: string;
  navCountries: string;
  navAbout: string;
  navQuote: string;
  requestQuote: string;
  requestQuoteShort: string;
  factsAriaLabel: string;
  factProducts: string;
  factCapacity: string;
  factCertificates: string;
  factCountries: string;
  factOrigin: string;
  itemCount: (n: number) => string;
  standardCount: (n: number) => string;
  countryCount: (n: number) => string;
  productsTitle: string;
  productsColIndex: string;
  productsColName: string;
  productsColAction: string;
  productQuoteAction: string;
  productQuoteAria: (product: string) => string;
  moreProductsLabel: (count: number) => string;
  capabilitiesTitle: string;
  moreCapabilitiesLabel: (count: number) => string;
  certificatesTitle: string;
  certificatesColName: string;
  certificatesColScope: string;
  certificateFallbackScope: string;
  certificatesFootnote: string;
  countriesTitle: string;
  countriesSubnote: (count: number) => string;
  aboutTitle: string;
  aboutCapacityLabel: string;
  aboutHighlightsLabel: string;
  untranslatedNote: string;
  rfqTitle: string;
  rfqLead: string;
  rfqFieldsLabel: string;
  rfqFieldProduct: string;
  rfqFieldQuantity: string;
  rfqFieldCountry: string;
  channelWhatsapp: string;
  channelEmail: string;
  channelPhone: string;
  contactAddress: string;
  contactHours: string;
  contactLocation: string;
  contactEmail: string;
  contactPhone: string;
  originCountry: string;
}

export const URETIM_COPY: Record<DemoLang, UretimCopy> = {
  tr: {
    catalogueEyebrow: "ÜRETİM & İHRACAT KATALOĞU",
    languageSwitchLabel: "Dil seçimi",
    navAriaLabel: "Katalog bölümleri",
    navProducts: "Ürünler",
    navCapabilities: "Kabiliyetler",
    navCertificates: "Belgeler",
    navCountries: "İhracat",
    navAbout: "Hakkımızda",
    navQuote: "Teklif İste",
    requestQuote: "Teklif iste",
    requestQuoteShort: "Teklif iste",
    factsAriaLabel: "Temel üretim bilgileri",
    factProducts: "Ürün Gamı",
    factCapacity: "Kapasite",
    factCertificates: "Belgeler & Standartlar",
    factCountries: "İhracat Pazarları",
    factOrigin: "Üretim Yeri",
    itemCount: (n) => `${n} ürün kalemi`,
    standardCount: (n) => `${n} kayıtlı standart`,
    countryCount: (n) => `${n} ülke`,
    productsTitle: "Ürün Kataloğu",
    productsColIndex: "NO.",
    productsColName: "ÜRÜN ADI",
    productsColAction: "TALEP",
    productQuoteAction: "Teklif iste",
    productQuoteAria: (product) => `${product} için teklif iste`,
    moreProductsLabel: (count) => `Diğer ${count} ürün kalemini göster`,
    capabilitiesTitle: "Üretim Kabiliyetleri",
    moreCapabilitiesLabel: (count) => `Diğer ${count} üretim kabiliyetini göster`,
    certificatesTitle: "Belgeler ve Standartlar",
    certificatesColName: "STANDART / BELGE",
    certificatesColScope: "GENEL KAPSAM",
    certificateFallbackScope: "İşletme tarafından beyan edilen belge.",
    certificatesFootnote:
      "Genel kapsam açıklamaları ilgili standardın konusunu özetler; ürün bazlı kapsam ve güncel belge kopyası teklif aşamasında teyit edilir.",
    countriesTitle: "İhracat Ülkeleri",
    countriesSubnote: (count) => `İşletmenin ihracat gerçekleştirdiği ${count} ülke`,
    aboutTitle: "Firma Profili",
    aboutCapacityLabel: "Üretim Kapasitesi",
    aboutHighlightsLabel: "Öne Çıkan Bilgiler",
    untranslatedNote: "Türkçe kaynak metin",
    rfqTitle: "Teklif Talebi",
    rfqLead: "Ürün, miktar ve teslimat ülkesini paylaşarak doğrudan teklif isteyebilirsiniz.",
    rfqFieldsLabel: "Mesajda belirtebileceğiniz bilgiler",
    rfqFieldProduct: "Ürün adı",
    rfqFieldQuantity: "Miktar",
    rfqFieldCountry: "Teslimat ülkesi",
    channelWhatsapp: "WhatsApp ile teklif iste",
    channelEmail: "E-posta ile teklif iste",
    channelPhone: "Telefonla ara",
    contactAddress: "Adres",
    contactHours: "Çalışma Saatleri",
    contactLocation: "Konum",
    contactEmail: "E-posta",
    contactPhone: "Telefon",
    originCountry: "Türkiye",
  },
  en: {
    catalogueEyebrow: "MANUFACTURING & EXPORT CATALOGUE",
    languageSwitchLabel: "Language switcher",
    navAriaLabel: "Catalogue sections",
    navProducts: "Products",
    navCapabilities: "Capabilities",
    navCertificates: "Standards",
    navCountries: "Export",
    navAbout: "Company",
    navQuote: "Request a Quote",
    requestQuote: "Request a quote",
    requestQuoteShort: "Request quote",
    factsAriaLabel: "Key manufacturing specifications",
    factProducts: "Product Range",
    factCapacity: "Capacity",
    factCertificates: "Standards & Certificates",
    factCountries: "Export Markets",
    factOrigin: "Origin",
    itemCount: (n) => (n === 1 ? "1 product line" : `${n} product lines`),
    standardCount: (n) => (n === 1 ? "1 listed standard" : `${n} listed standards`),
    countryCount: (n) => (n === 1 ? "1 country" : `${n} countries`),
    productsTitle: "Product Catalogue",
    productsColIndex: "NO.",
    productsColName: "PRODUCT LINE",
    productsColAction: "INQUIRY",
    productQuoteAction: "Request quote",
    productQuoteAria: (product) => `Request a quote for ${product}`,
    moreProductsLabel: (count) => `Show ${count} more product lines`,
    capabilitiesTitle: "Production Capabilities",
    moreCapabilitiesLabel: (count) => `Show ${count} more capabilities`,
    certificatesTitle: "Standards & Certificates",
    certificatesColName: "STANDARD / CERTIFICATE",
    certificatesColScope: "GENERAL SCOPE",
    certificateFallbackScope: "Certificate listed by the manufacturer.",
    certificatesFootnote:
      "General scope notes summarize what each standard covers; current scope and certificate copies are confirmed upon inquiry.",
    countriesTitle: "Export Countries",
    countriesSubnote: (count) =>
      count === 1 ? "1 listed export destination" : `${count} listed export destinations`,
    aboutTitle: "Company Profile",
    aboutCapacityLabel: "Production Capacity",
    aboutHighlightsLabel: "Key Notes",
    untranslatedNote: "Original Turkish text",
    rfqTitle: "Request a Quote",
    rfqLead:
      "Share the product, required quantity, and destination country to request an export quotation directly.",
    rfqFieldsLabel: "Details included in the inquiry template",
    rfqFieldProduct: "Product",
    rfqFieldQuantity: "Quantity",
    rfqFieldCountry: "Destination country",
    channelWhatsapp: "Request via WhatsApp",
    channelEmail: "Request via Email",
    channelPhone: "Call directly",
    contactAddress: "Address",
    contactHours: "Working Hours",
    contactLocation: "Location",
    contactEmail: "Email",
    contactPhone: "Telephone",
    originCountry: "Turkey",
  },
};
