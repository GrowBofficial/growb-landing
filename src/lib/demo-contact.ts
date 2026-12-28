import { SITE_CONFIG } from "@/lib/site-config";

export interface DemoContact {
  phone: string;
}

export const DEMO_CONTACT_CALL_LABEL = "Siteyi hazırlayanı ara";

/**
 * Validates and normalizes a Turkish mobile phone number to canonical E.164 (`+905XXXXXXXXX`).
 * Rejects landlines, short codes, foreign numbers, letters, control characters, and non-strings.
 */
export function normalizeTurkishMobileE164(value: unknown): string | null {
  if (typeof value !== "string") return null;
  if (/[\r\n\0]/.test(value)) return null;

  const trimmed = value.trim();
  if (!trimmed) return null;
  if (!/^\+?[\d\s().-]+$/.test(trimmed)) return null;

  const stripped = trimmed.replace(/[\s().-]+/g, "");

  let national: string | null = null;
  if (stripped.startsWith("+90") && stripped.length === 13) {
    national = stripped.slice(3);
  } else if (stripped.startsWith("0090") && stripped.length === 14) {
    national = stripped.slice(4);
  } else if (stripped.startsWith("90") && stripped.length === 12) {
    national = stripped.slice(2);
  } else if (stripped.startsWith("0") && stripped.length === 11) {
    national = stripped.slice(1);
  } else if (stripped.length === 10) {
    national = stripped;
  }

  if (!national || !/^5\d{9}$/.test(national)) {
    return null;
  }

  return `+90${national}`;
}

/**
 * Leniently parses an optional `contact` object from the Demo API contract.
 * Any missing, null, or invalid value safely becomes `null` without throwing.
 */
export function parseDemoContact(raw: unknown): DemoContact | null {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
    return null;
  }

  const record = raw as Record<string, unknown>;
  const phone = normalizeTurkishMobileE164(record.phone);
  return phone ? { phone } : null;
}

/**
 * Extracts and validates the optional top-level `contact` field from a raw API JSON body.
 */
export function parseDemoContactFromBody(rawBody: unknown): DemoContact | null {
  if (!rawBody || typeof rawBody !== "object" || Array.isArray(rawBody)) {
    return null;
  }

  return parseDemoContact((rawBody as Record<string, unknown>).contact);
}

function encodeWhatsAppText(message: string): string {
  return encodeURIComponent(message).replace(/'/g, "%27");
}

export function buildDemoPublishMessage(businessName: string): string {
  const cleanName = businessName.trim();
  return cleanName
    ? `Merhaba, ${cleanName} için hazırladığınız siteyi yayına almak istiyorum.`
    : "Merhaba, hazırladığınız siteyi yayına almak istiyorum.";
}

export function buildDemoExpiredMessage(code: "DEMO_EXPIRED" | "DEMO_REVOKED"): string {
  if (code === "DEMO_REVOKED") {
    return "Merhaba, hazırladığınız site önizlemesi artık açık değil, yeniden bakmak istiyorum.";
  }
  return "Merhaba, hazırladığınız site önizlemesinin süresi dolmuş, yeniden bakmak istiyorum.";
}

export interface ResolvedDemoContactLinks {
  hasCreatorContact: boolean;
  whatsappHref: string;
  telHref: string | null;
}

/**
 * Resolves the WhatsApp and optional `tel:` links for demo conversion CTAs.
 * Uses the creator's validated Turkish mobile number when present, and falls back
 * to GrowB's own WhatsApp (with no `tel:` button) when missing or invalid.
 */
export function resolveDemoContactLinks(
  contact: DemoContact | null | undefined,
  message: string
): ResolvedDemoContactLinks {
  const validPhone = normalizeTurkishMobileE164(contact?.phone);
  const encodedText = encodeWhatsAppText(message);

  if (validPhone) {
    const waDigits = validPhone.slice(1);
    return {
      hasCreatorContact: true,
      whatsappHref: `https://wa.me/${waDigits}?text=${encodedText}`,
      telHref: `tel:${validPhone}`,
    };
  }

  return {
    hasCreatorContact: false,
    whatsappHref: `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodedText}`,
    telHref: null,
  };
}
