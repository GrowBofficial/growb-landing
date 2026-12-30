import { z } from "zod";
import { parseDemoContact, type DemoContact } from "@/lib/demo-contact";

export type { DemoContact };

export const DEMO_SECTORS = [
  "yol_yardim",
  "tasimacilik",
  "saglik",
  "yapi_is_makinesi",
  "dis_klinigi",
  "gayrimenkul",
  "e_ticaret",
  "egitim",
  "uretim_ihracat",
] as const;
export type DemoSector = (typeof DEMO_SECTORS)[number];

export const IMPLEMENTED_DEMO_SECTORS = [
  "yol_yardim",
  "tasimacilik",
  "saglik",
  "yapi_is_makinesi",
  "dis_klinigi",
  "gayrimenkul",
  "e_ticaret",
  "uretim_ihracat",
  "egitim",
] as const;
export type ImplementedDemoSector = (typeof IMPLEMENTED_DEMO_SECTORS)[number];

export function hasDemoTemplate(sector: DemoSector): sector is ImplementedDemoSector {
  return (IMPLEMENTED_DEMO_SECTORS as readonly string[]).includes(sector);
}

export const HEX_COLOR_REGEX = /^#[0-9a-fA-F]{6}$/;
export const DEMO_TOKEN_REGEX = /^[A-Za-z0-9_-]{16,64}$/;

const optionalTrimmedString = (maxLength: number) =>
  z.preprocess((value) => {
    if (value === null || value === undefined) return undefined;
    if (typeof value === "string") {
      const trimmed = value.trim();
      return trimmed.length === 0 ? undefined : trimmed;
    }
    return value;
  }, z.string().min(1).max(maxLength).optional());

const requiredTrimmedString = (maxLength: number) => z.string().trim().min(1).max(maxLength);

const stringListSchema = (maxItems: number, maxItemLength = 120) =>
  z.array(z.string().trim().min(1).max(maxItemLength)).max(maxItems);

const requiredStringListSchema = (maxItems: number, maxItemLength = 120) =>
  z.array(z.string().trim().min(1).max(maxItemLength)).min(1).max(maxItems);

export const DemoPersonSchema = z.object({
  name: requiredTrimmedString(120),
  title: optionalTrimmedString(120),
});

export const DemoListingSchema = z.object({
  title: requiredTrimmedString(160),
  detail: optionalTrimmedString(400),
  price: optionalTrimmedString(80),
});

export const DemoProductItemSchema = z.object({
  name: requiredTrimmedString(160),
  detail: optionalTrimmedString(400),
  price: optionalTrimmedString(80),
});

export type DemoPerson = z.infer<typeof DemoPersonSchema>;
export type DemoListing = z.infer<typeof DemoListingSchema>;
export type DemoProductItem = z.infer<typeof DemoProductItemSchema>;

const HexColorSchema = z
  .string()
  .trim()
  .regex(HEX_COLOR_REGEX, "Geçerli bir #RRGGBB hex renk kodu olmalıdır.");

const DemoCommonConfigShape = {
  schemaVersion: z.literal(1),
  businessName: requiredTrimmedString(160),
  tagline: requiredTrimmedString(240),
  city: requiredTrimmedString(80),
  district: optionalTrimmedString(80),
  phone: requiredTrimmedString(40),
  whatsappPhone: optionalTrimmedString(40),
  email: optionalTrimmedString(160),
  address: optionalTrimmedString(300),
  workingHours: optionalTrimmedString(160),
  primaryColor: HexColorSchema,
  accentColor: HexColorSchema,
  aboutText: optionalTrimmedString(1500),
  trustBadges: z.array(z.string().trim().min(1).max(80)).max(4).optional(),
};

export const YolYardimDemoConfigSchema = z.object({
  ...DemoCommonConfigShape,
  sector: z.literal("yol_yardim"),
  is24Hours: z.boolean(),
  avgArrivalMinutes: z.number().int().min(1).max(1440).optional(),
  coverageAreas: stringListSchema(30, 100).default([]),
  services: stringListSchema(30, 120).default([]),
  vehicleTypes: stringListSchema(20, 80).optional(),
});

export const TasimacilikDemoConfigSchema = z.object({
  ...DemoCommonConfigShape,
  sector: z.literal("tasimacilik"),
  serviceModes: stringListSchema(30, 120).default([]),
  routes: stringListSchema(40, 120).default([]),
  hasInsuredShipping: z.boolean(),
  hasElevatorService: z.boolean(),
  hasPackagingService: z.boolean(),
  fleetSummary: optionalTrimmedString(600),
});

export const SaglikDemoConfigSchema = z.object({
  ...DemoCommonConfigShape,
  sector: z.literal("saglik"),
  services: requiredStringListSchema(20, 120),
  people: z.array(DemoPersonSchema).max(8).optional(),
});

export const YapiIsMakinesiDemoConfigSchema = z.object({
  ...DemoCommonConfigShape,
  sector: z.literal("yapi_is_makinesi"),
  services: requiredStringListSchema(20, 120),
  machines: stringListSchema(20, 120).optional(),
  coverageAreas: requiredStringListSchema(20, 100),
  hasFreeSurvey: z.boolean(),
});

export const DisKlinigiDemoConfigSchema = z.object({
  ...DemoCommonConfigShape,
  sector: z.literal("dis_klinigi"),
  services: requiredStringListSchema(20, 120),
  people: z.array(DemoPersonSchema).max(8).optional(),
});

export const GayrimenkulDemoConfigSchema = z.object({
  ...DemoCommonConfigShape,
  sector: z.literal("gayrimenkul"),
  services: requiredStringListSchema(20, 120),
  coverageAreas: requiredStringListSchema(20, 100),
  listings: z.array(DemoListingSchema).max(8).optional(),
});

export const ETicaretDemoConfigSchema = z.object({
  ...DemoCommonConfigShape,
  sector: z.literal("e_ticaret"),
  categories: requiredStringListSchema(20, 120),
  products: z.array(DemoProductItemSchema).max(8).optional(),
  deliveryInfo: optionalTrimmedString(400),
});

export const EgitimDemoConfigSchema = z.object({
  ...DemoCommonConfigShape,
  sector: z.literal("egitim"),
  courses: requiredStringListSchema(20, 120),
  ageGroups: stringListSchema(20, 100).optional(),
  lessonFormats: stringListSchema(20, 100).optional(),
  people: z.array(DemoPersonSchema).max(8).optional(),
  hasTrialLesson: z.boolean(),
});

export const UretimIhracatDemoConfigSchema = z.object({
  ...DemoCommonConfigShape,
  sector: z.literal("uretim_ihracat"),
  products: requiredStringListSchema(20, 120),
  capabilities: stringListSchema(20, 120).optional(),
  certificates: stringListSchema(20, 120).optional(),
  exportCountries: stringListSchema(20, 100).optional(),
  capacitySummary: optionalTrimmedString(600),
  taglineEn: optionalTrimmedString(240),
  aboutTextEn: optionalTrimmedString(1500),
});

export const DemoSiteConfigSchema = z.discriminatedUnion("sector", [
  YolYardimDemoConfigSchema,
  TasimacilikDemoConfigSchema,
  SaglikDemoConfigSchema,
  YapiIsMakinesiDemoConfigSchema,
  DisKlinigiDemoConfigSchema,
  GayrimenkulDemoConfigSchema,
  ETicaretDemoConfigSchema,
  EgitimDemoConfigSchema,
  UretimIhracatDemoConfigSchema,
]);

export type YolYardimDemoConfig = z.infer<typeof YolYardimDemoConfigSchema>;
export type TasimacilikDemoConfig = z.infer<typeof TasimacilikDemoConfigSchema>;
export type SaglikDemoConfig = z.infer<typeof SaglikDemoConfigSchema>;
export type YapiIsMakinesiDemoConfig = z.infer<typeof YapiIsMakinesiDemoConfigSchema>;
export type DisKlinigiDemoConfig = z.infer<typeof DisKlinigiDemoConfigSchema>;
export type GayrimenkulDemoConfig = z.infer<typeof GayrimenkulDemoConfigSchema>;
export type ETicaretDemoConfig = z.infer<typeof ETicaretDemoConfigSchema>;
export type EgitimDemoConfig = z.infer<typeof EgitimDemoConfigSchema>;
export type UretimIhracatDemoConfig = z.infer<typeof UretimIhracatDemoConfigSchema>;
export type DemoSiteConfig = z.infer<typeof DemoSiteConfigSchema>;

export const PublicDemoPayloadSchema = z
  .object({
    token: z.string().trim().regex(DEMO_TOKEN_REGEX),
    sector: z.enum(DEMO_SECTORS),
    businessName: requiredTrimmedString(160),
    config: DemoSiteConfigSchema,
    expiresAt: z.string().trim().min(1),
    remainingSeconds: z.number().finite().min(0),
    startsWhenSent: z.boolean().optional(),
    contact: z
      .unknown()
      .optional()
      .transform((value) => parseDemoContact(value) ?? undefined),
  })
  .refine((data) => data.sector === data.config.sector, {
    message: "Demo sector must match config.sector",
    path: ["config", "sector"],
  });

export type PublicDemoPayload = z.infer<typeof PublicDemoPayloadSchema>;

export function isDemoSector(value: unknown): value is DemoSector {
  return typeof value === "string" && (DEMO_SECTORS as readonly string[]).includes(value);
}

export function isValidDemoToken(value: unknown): value is string {
  return typeof value === "string" && DEMO_TOKEN_REGEX.test(value.trim());
}

/**
 * Strictly builds a safe `tel:` href.
 * Rejects strings containing letters/schemes and strips formatting punctuation safely.
 */
export function buildTelHref(phone: string | null | undefined): string | null {
  if (!phone) return null;
  const trimmed = phone.trim();
  if (!trimmed || /[a-zA-Z]/.test(trimmed)) {
    return null;
  }

  const hasLeadingPlus = trimmed.startsWith("+");
  const digits = trimmed.replace(/\D/g, "");
  if (digits.length < 7 || digits.length > 15) {
    return null;
  }

  return `tel:${hasLeadingPlus ? "+" : ""}${digits}`;
}

/**
 * Strictly builds a safe `https://wa.me/<digits>` href.
 * Normalizes Turkish 05xx / 5xx / 0090 numbers to international `90...` format.
 */
export function buildWhatsAppHref(
  phone: string | null | undefined,
  message?: string
): string | null {
  if (!phone) return null;
  const trimmed = phone.trim();
  if (!trimmed || /[a-zA-Z]/.test(trimmed)) {
    return null;
  }

  let digits = trimmed.replace(/\D/g, "");
  if (digits.startsWith("00") && digits.length >= 12) {
    digits = digits.slice(2);
  } else if (digits.startsWith("0") && digits.length === 11) {
    digits = `90${digits.slice(1)}`;
  } else if (digits.startsWith("5") && digits.length === 10) {
    digits = `90${digits}`;
  }

  if (!/^\d{10,15}$/.test(digits)) {
    return null;
  }

  const base = `https://wa.me/${digits}`;
  const cleanMessage = message?.trim();
  if (cleanMessage) {
    return `${base}?text=${encodeURIComponent(cleanMessage)}`;
  }
  return base;
}

const STRICT_EMAIL_REGEX =
  /^[^\s@<>()[\]\\,;:"']+@[^\s@<>()[\]\\,;:"']+\.[^\s@<>()[\]\\,;:"']{2,}$/;

/**
 * Strictly builds a safe `mailto:` href.
 */
export function buildMailtoHref(email: string | null | undefined, subject?: string): string | null {
  if (!email) return null;
  const trimmed = email.trim();
  if (!trimmed || /[\r\n\0]/.test(trimmed) || !STRICT_EMAIL_REGEX.test(trimmed)) {
    return null;
  }

  const base = `mailto:${trimmed}`;
  const cleanSubject = subject?.trim();
  if (cleanSubject) {
    return `${base}?subject=${encodeURIComponent(cleanSubject)}`;
  }
  return base;
}

/**
 * Strictly enforces `https://` URLs without embedded credentials.
 */
export function buildSafeHttpsUrl(url: string | null | undefined): string | null {
  if (!url) return null;
  const trimmed = url.trim();
  if (!trimmed || /[\r\n\0]/.test(trimmed)) {
    return null;
  }

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== "https:") {
      return null;
    }
    if (parsed.username || parsed.password) {
      return null;
    }
    if (!parsed.hostname || !parsed.hostname.includes(".")) {
      return null;
    }
    return parsed.href;
  } catch {
    return null;
  }
}

/**
 * Derives a clean 1–2 character Turkish-locale-aware uppercase wordmark initials string
 * from a business name (e.g. "İstanbul Çekici" -> "İÇ", "ışık" -> "IŞ").
 */
export function getBusinessInitials(businessName: string): string {
  const cleaned = businessName.trim();
  if (!cleaned) return "DM";

  const rawTokens = cleaned.split(/[\s\-–—_/|&.,:;()]+/).filter(Boolean);
  const letterTokens = rawTokens
    .map((token) =>
      Array.from(token)
        .filter((ch) => /\p{L}/u.test(ch))
        .join("")
    )
    .filter((token) => token.length > 0);

  if (letterTokens.length >= 2) {
    const first = Array.from(letterTokens[0] ?? "")[0] ?? "";
    const second = Array.from(letterTokens[1] ?? "")[0] ?? "";
    const combined = `${first}${second}`.toLocaleUpperCase("tr-TR");
    if (combined) return combined;
  }

  if (letterTokens.length === 1) {
    const chars = Array.from(letterTokens[0] ?? "")
      .slice(0, 2)
      .join("");
    const upper = chars.toLocaleUpperCase("tr-TR");
    if (upper) return upper;
  }

  const fallbackChars = Array.from(cleaned)
    .filter((ch) => /[\p{L}\p{N}]/u.test(ch))
    .slice(0, 2)
    .join("")
    .toLocaleUpperCase("tr-TR");

  return fallbackChars || "DM";
}

export const DEMO_SECTOR_LABELS_TR: Record<DemoSector, string> = {
  yol_yardim: "Yol Yardım & Çekici",
  tasimacilik: "Taşımacılık & Nakliyat",
  saglik: "Sağlık & Klinik",
  yapi_is_makinesi: "Yapı & İş Makinesi",
  dis_klinigi: "Diş Kliniği",
  gayrimenkul: "Gayrimenkul & Emlak",
  e_ticaret: "E-Ticaret",
  egitim: "Eğitim & Kurs",
  uretim_ihracat: "Üretim & İhracat",
};

export function getDemoSectorLabelTr(sector: DemoSector): string {
  return DEMO_SECTOR_LABELS_TR[sector];
}

/**
 * Formats remaining seconds into concise Turkish countdown text
 * (e.g. "47 sa 12 dk", "18 dk", "1 dk'dan az", "Süresi doldu").
 */
export function formatRemainingTimeTr(remainingSeconds: number): string {
  if (!Number.isFinite(remainingSeconds) || remainingSeconds <= 0) {
    return "Süresi doldu";
  }

  if (remainingSeconds < 60) {
    return "1 dk'dan az";
  }

  const totalMinutes = Math.floor(remainingSeconds / 60);
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;

  if (hours <= 0) {
    return `${minutes} dk`;
  }

  if (minutes === 0) {
    return `${hours} sa`;
  }

  return `${hours} sa ${minutes} dk`;
}

/**
 * Computes a high-contrast foreground color (#FFFFFF or #0F172A) for any #RRGGBB background
 * using WCAG 2.x relative luminance.
 */
export function getContrastTextColor(hexColor: string): "#FFFFFF" | "#0F172A" {
  if (!HEX_COLOR_REGEX.test(hexColor)) {
    return "#FFFFFF";
  }

  const r = parseInt(hexColor.slice(1, 3), 16) / 255;
  const g = parseInt(hexColor.slice(3, 5), 16) / 255;
  const b = parseInt(hexColor.slice(5, 7), 16) / 255;

  const toLinear = (c: number) => (c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4));
  const luminance = 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);

  return luminance > 0.42 ? "#0F172A" : "#FFFFFF";
}

export function formatLocationLabel(city: string, district?: string): string {
  const cleanCity = city.trim();
  const cleanDistrict = district?.trim();
  if (cleanDistrict && cleanCity) {
    return `${cleanDistrict}, ${cleanCity}`;
  }
  return cleanCity || cleanDistrict || "";
}
