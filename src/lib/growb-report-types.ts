export type ReportGoal =
  "more-leads" | "seo-and-speed" | "ads-performance" | "online-sales" | "brand-presence";

export interface CreateReportRequestPayload {
  url: string;
  phone: string;
  sector?: string;
  goal?: ReportGoal;
}

export interface ReportNote {
  title: string;
  detail: string;
}

export type KnownReportSectionId =
  "overview" | "performance" | "search" | "accessibility" | "trust" | "next-steps";

export interface ReportSection {
  id: string;
  score: number | null;
  status: string;
  findings: ReportNote[];
  recommendations: ReportNote[];
}

export interface ClientReportDocument {
  sections: ReportSection[];
  screenshotKey: string | null;
  screenshotUrl: string | null;
}

export interface ReportJobSummary {
  id: string;
  status: "queued" | "running";
  url: string;
  domain: string;
  reportDate: string;
}

export type CreateReportClientResponse =
  | {
      kind: "report";
      report: ClientReportDocument;
      url?: string;
      domain?: string;
      reportDate?: string;
    }
  | {
      kind: "job";
      job: ReportJobSummary;
    };

export interface JobStatusClientResponse {
  id: string;
  status: "queued" | "running" | "succeeded" | "failed";
  url: string;
  domain: string;
  reportDate: string;
  error: string | null;
  errorTr: string | null;
  report: ClientReportDocument | null;
}

export interface ReportByIdClientDocument {
  id: string;
  url: string;
  domain: string;
  reportDate: string;
  report: ClientReportDocument;
}

export interface ClientApiErrorResponse {
  statusCode: number;
  code: string;
  message: string;
  messageTr: string;
}

export const REPORT_SESSION_PREFIX = "growb_report_req_";

export const REPORT_GOAL_OPTIONS_TR: ReadonlyArray<{
  value: ReportGoal;
  label: string;
  description: string;
}> = [
  {
    value: "more-leads",
    label: "Daha Fazla Müşteri & Talep",
    description: "Form, telefon ve WhatsApp üzerinden nitelikli müşteri başvurularını artırmak",
  },
  {
    value: "seo-and-speed",
    label: "SEO & Sayfa Açılış Hızı",
    description: "Google organik görünürlüğünü ve sayfa yüklenme performansını yükseltmek",
  },
  {
    value: "ads-performance",
    label: "Reklam Verimliliği",
    description: "Google ve sosyal medya reklamlarından gelen ziyaretçi dönüşümünü artırmak",
  },
  {
    value: "online-sales",
    label: "Online Satış & E-Ticaret",
    description: "Sepet tamamlama oranını, ödeme akışını ve e-ticaret satışlarını büyütmek",
  },
  {
    value: "brand-presence",
    label: "Kurumsal Prestij & Güven",
    description: "Dijital marka algısını, mobil deneyimi ve kurumsal güvenilirliği güçlendirmek",
  },
];

const VALID_REPORT_GOALS = new Set<string>(REPORT_GOAL_OPTIONS_TR.map((opt) => opt.value));

export function isValidReportGoal(value: unknown): value is ReportGoal {
  return typeof value === "string" && VALID_REPORT_GOALS.has(value);
}

const SECTION_TITLES_TR: Record<KnownReportSectionId, string> = {
  overview: "Genel Bakış",
  performance: "Performans ve Hız",
  search: "SEO ve Arama Görünürlüğü",
  accessibility: "Erişilebilirlik",
  trust: "Güven ve Teknik Altyapı",
  "next-steps": "Sonraki Adımlar",
};

function humanizeIdentifier(raw: string): string {
  const cleaned = raw.trim().replace(/[-_\s]+/g, " ");
  if (!cleaned) return "Analiz Bölümü";
  return cleaned
    .split(" ")
    .filter(Boolean)
    .map((word) => word.charAt(0).toLocaleUpperCase("tr-TR") + word.slice(1))
    .join(" ");
}

export function getSectionTitleTr(id: string): string {
  const key = id.trim().toLowerCase() as KnownReportSectionId;
  if (key in SECTION_TITLES_TR) {
    return SECTION_TITLES_TR[key];
  }
  return humanizeIdentifier(id);
}

export function getStatusLabelTr(status: string): {
  label: string;
  tone: "good" | "warning" | "poor" | "info";
} {
  const normalized = status.trim().toLowerCase().replace(/_/g, "-");

  switch (normalized) {
    case "excellent":
      return { label: "Mükemmel", tone: "good" };
    case "good":
    case "pass":
    case "passed":
    case "strong":
    case "healthy":
    case "optimal":
      return { label: "İyi", tone: "good" };
    case "needs-improvement":
      return { label: "Geliştirilmeli", tone: "warning" };
    case "warning":
      return { label: "Dikkat", tone: "warning" };
    case "average":
    case "fair":
    case "moderate":
    case "medium":
      return { label: "Orta", tone: "warning" };
    case "critical":
      return { label: "Kritik", tone: "poor" };
    case "poor":
    case "bad":
    case "fail":
    case "failed":
    case "low":
    case "weak":
      return { label: "Zayıf", tone: "poor" };
    case "info":
    case "informational":
    case "neutral":
      return { label: "Bilgi", tone: "info" };
    case "summary":
      return { label: "Özet", tone: "info" };
    case "roadmap":
    case "action-plan":
      return { label: "Yol Haritası", tone: "info" };
    default: {
      const cleaned = status.trim();
      if (!cleaned) {
        return { label: "Bilgi", tone: "info" };
      }
      return { label: humanizeIdentifier(cleaned), tone: "info" };
    }
  }
}

const ERROR_MESSAGES_TR: Record<string, string> = {
  VALIDATION_ERROR:
    "Gönderilen bilgilerde eksik veya hatalı alanlar bulunuyor. Lütfen alanları kontrol edip tekrar deneyin.",
  INVALID_URL:
    "Lütfen geçerli ve herkese açık bir web sitesi adresi giriniz (Örn: https://ornekfirma.com).",
  INVALID_PHONE:
    "Lütfen 05 ile başlayan, 11 haneli geçerli bir Türkiye cep telefonu numarası giriniz (Örn: 05553332211).",
  INVALID_GOAL: "Seçilen öncelikli hedef geçersiz. Lütfen listeden geçerli bir hedef seçiniz.",
  INVALID_SECTOR:
    "Sektör bilgisi geçersiz veya 80 karakter sınırını aşıyor. Lütfen kısaltarak tekrar deneyin.",
  UNAUTHORIZED:
    "Analiz servisi yetkilendirme doğrulaması başarısız oldu. Lütfen daha sonra tekrar deneyin.",
  JOB_NOT_FOUND:
    "Aradığınız analiz raporu bulunamadı veya bağlantının geçerlilik süresi dolmuş olabilir.",
  REPORT_NOT_FOUND: "Aradığınız rapor bulunamadı veya bağlantı geçersiz olabilir.",
  NOT_FOUND: "İstenen analiz kaydı bulunamadı.",
  REPORT_ALREADY_QUEUED:
    "Bu web sitesi için şu anda devam eden bir analiz bulunuyor. Lütfen birkaç saniye bekleyin.",
  CONFLICT:
    "Bu web sitesi için eşzamanlı bir analiz işlemi devam ediyor. Lütfen kısa süre sonra tekrar deneyin.",
  DAILY_CAP_REACHED:
    "Günlük ücretsiz analiz kapasitemize ulaşıldı. Lütfen yarın tekrar deneyin veya ekibimizle iletişime geçin.",
  VISITOR_LIMIT_REACHED:
    "Günlük ücretsiz rapor oluşturma limitinize ulaştınız. Yeni bir analiz için yarın tekrar deneyebilirsiniz.",
  RATE_LIMITED:
    "Çok kısa sürede fazla sayıda analiz isteği gönderdiniz. Lütfen biraz bekleyip tekrar deneyin.",
  DATABASE_UNAVAILABLE:
    "Rapor servisi veritabanına şu anda geçici olarak ulaşılamıyor. Lütfen kısa süre sonra tekrar deneyin.",
  HTTP_ERROR: "Analiz servisi yanıt verirken beklenmeyen bir hata oluştu. Lütfen tekrar deneyin.",
  CONFIG_MISSING:
    "Performans analiz servisi şu anda bakımda veya yapılandırılıyor. Lütfen daha sonra tekrar deneyin.",
  UPSTREAM_UNREACHABLE:
    "Analiz motoruna şu anda ulaşılamıyor. Lütfen birkaç dakika içinde tekrar deneyin.",
  REPORT_FAILED:
    "Web sitesi analizi tamamlanamadı. Siteniz erişime kapalı veya güvenlik duvarı arkasında olabilir.",
};

export function getErrorMessageTr(code?: string): string {
  if (!code) {
    return "Analiz sırasında beklenmeyen bir hata oluştu. Lütfen bilgilerinizi kontrol edip tekrar deneyin.";
  }
  const normalized = code.trim().toUpperCase();
  return (
    ERROR_MESSAGES_TR[normalized] ??
    "Analiz işlemi sırasında bir sorun oluştu. Lütfen kısa bir süre sonra tekrar deneyin."
  );
}

function isPrivateOrReservedHostname(hostname: string): boolean {
  const host = hostname
    .toLowerCase()
    .trim()
    .replace(/^\[|\]$/g, "")
    .replace(/\.$/, "");

  if (!host) return true;

  if (
    host === "localhost" ||
    host.endsWith(".localhost") ||
    host.endsWith(".local") ||
    host.endsWith(".internal") ||
    host.endsWith(".lan") ||
    host.endsWith(".home") ||
    host.endsWith(".arpa") ||
    host === "metadata.google.internal"
  ) {
    return true;
  }

  // IPv6 literals (loopback, unspecified, link-local, unique-local, IPv4-mapped, or raw IPv6)
  if (host.includes(":")) {
    if (
      host === "::1" ||
      host === "::" ||
      host.startsWith("fe80:") ||
      host.startsWith("fc") ||
      host.startsWith("fd") ||
      host.startsWith("::ffff:") ||
      host.startsWith("0:0:0:0:0:")
    ) {
      return true;
    }
  }

  // IPv4 check (note: URL parser already normalizes hex/octal/integer IPv4 into dotted quad)
  const ipv4Match = host.match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/);
  if (ipv4Match) {
    const octets = ipv4Match.slice(1).map(Number);
    if (octets.some((o) => Number.isNaN(o) || o < 0 || o > 255)) {
      return true;
    }
    const a = octets[0] ?? 0;
    const b = octets[1] ?? 0;
    if (a === 0) return true; // 0.0.0.0/8
    if (a === 10) return true; // 10.0.0.0/8
    if (a === 100 && b >= 64 && b <= 127) return true; // 100.64.0.0/10 CGNAT
    if (a === 127) return true; // 127.0.0.0/8 Loopback
    if (a === 169 && b === 254) return true; // 169.254.0.0/16 Link-local / Cloud Metadata
    if (a === 172 && b >= 16 && b <= 31) return true; // 172.16.0.0/12 Private
    if (a === 192 && b === 168) return true; // 192.168.0.0/16 Private
    if (a >= 224) return true; // Multicast & Reserved
  }

  return false;
}

export function normalizeWebsiteUrl(
  raw: string
): { ok: true; url: string } | { ok: false; errorTr: string } {
  const trimmed = typeof raw === "string" ? raw.trim() : "";
  if (!trimmed) {
    return {
      ok: false,
      errorTr: "Lütfen analiz edilecek web sitesi adresini giriniz.",
    };
  }

  if (/\s/.test(trimmed)) {
    return {
      ok: false,
      errorTr: "Web sitesi adresi boşluk içeremez (Örn: https://ornekfirma.com).",
    };
  }

  let candidate = trimmed;
  const hasDoubleSlashScheme = /^[a-zA-Z][a-zA-Z\d+\-.]*:\/\//.test(candidate);
  if (!hasDoubleSlashScheme) {
    // Reject non-http schemes without // like javascript:, mailto:, data:, file:, tel:
    if (/^[a-zA-Z][a-zA-Z\d+\-]*:(?!\d+(?:\/|$))/.test(candidate)) {
      return {
        ok: false,
        errorTr: "Yalnızca http:// veya https:// protokolüne sahip web siteleri analiz edilebilir.",
      };
    }
    candidate = `https://${candidate}`;
  }

  let parsed: URL;
  try {
    parsed = new URL(candidate);
  } catch {
    return {
      ok: false,
      errorTr: "Geçerli bir web sitesi adresi giriniz (Örn: https://ornekfirma.com).",
    };
  }

  if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
    return {
      ok: false,
      errorTr: "Yalnızca http:// veya https:// protokolüne sahip web siteleri analiz edilebilir.",
    };
  }

  if (parsed.username || parsed.password) {
    return {
      ok: false,
      errorTr: "Güvenlik nedeniyle kullanıcı adı veya şifre içeren adresler analiz edilemez.",
    };
  }

  const hostname = parsed.hostname.toLowerCase().replace(/\.$/, "");
  if (!hostname) {
    return {
      ok: false,
      errorTr: "Geçerli bir alan adı giriniz (Örn: ornekfirma.com).",
    };
  }

  if (isPrivateOrReservedHostname(hostname)) {
    return {
      ok: false,
      errorTr:
        "Yerel veya özel ağ adresleri (localhost / iç IP) analiz edilemez. Lütfen herkese açık bir web sitesi giriniz.",
    };
  }

  const isIpv4 = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/.test(hostname);
  const isIpv6 = hostname.includes(":");

  if (!isIpv4 && !isIpv6) {
    if (!hostname.includes(".")) {
      return {
        ok: false,
        errorTr:
          "Alan adı uzantısı eksik görünüyor. Lütfen tam web adresini giriniz (Örn: ornekfirma.com).",
      };
    }

    const labels = hostname.split(".");
    if (labels.some((label) => !label || label.startsWith("-") || label.endsWith("-"))) {
      return {
        ok: false,
        errorTr: "Alan adı formatı geçersiz. Lütfen adresi kontrol ediniz (Örn: ornekfirma.com).",
      };
    }

    const tld = labels[labels.length - 1] ?? "";
    if (!/^(?:[a-z]{2,63}|xn--[a-z0-9-]{2,59})$/i.test(tld)) {
      return {
        ok: false,
        errorTr: "Geçerli bir alan adı uzantısı giriniz (Örn: .com, .com.tr, .net, .org).",
      };
    }
  }

  const normalizedHref = parsed.toString();
  if (normalizedHref.length > 2048) {
    return {
      ok: false,
      errorTr: "Web sitesi adresi çok uzun (en fazla 2048 karakter olabilir).",
    };
  }

  return { ok: true, url: normalizedHref };
}

function isSequentialDigits(digits: string): boolean {
  if (digits.length < 6) return false;
  let isAsc = true;
  let isDesc = true;

  for (let i = 1; i < digits.length; i++) {
    const prev = Number(digits[i - 1]);
    const curr = Number(digits[i]);
    if (curr !== (prev + 1) % 10) {
      isAsc = false;
    }
    if (curr !== (prev + 9) % 10) {
      isDesc = false;
    }
  }

  return isAsc || isDesc;
}

function hasRepeatingBlock(digits: string, blockSize: number): boolean {
  if (digits.length < blockSize * 2) return false;
  const block = digits.slice(0, blockSize);
  for (let i = 0; i < digits.length; i++) {
    if (digits[i] !== block[i % blockSize]) {
      return false;
    }
  }
  return true;
}

export function validateTurkishMobilePhone(
  raw: string
): { ok: true; phone: string } | { ok: false; errorTr: string } {
  const trimmed = typeof raw === "string" ? raw.trim() : "";
  if (!trimmed) {
    return {
      ok: false,
      errorTr: "Analiz raporunu başlatmak için cep telefonu numarası zorunludur.",
    };
  }

  // Strip common visual separators (spaces, dashes, parentheses, dots)
  let cleaned = trimmed.replace(/[\s\-().]/g, "");

  // Normalize optional +90 / 0090 / 90 or missing leading 0 for Turkish GSM numbers
  if (cleaned.startsWith("+90")) {
    cleaned = "0" + cleaned.slice(3);
  } else if (cleaned.startsWith("0090")) {
    cleaned = "0" + cleaned.slice(4);
  } else if (cleaned.startsWith("90") && cleaned.length === 12) {
    cleaned = "0" + cleaned.slice(2);
  } else if (cleaned.startsWith("5") && cleaned.length === 10) {
    cleaned = "0" + cleaned;
  }

  if (!/^\d+$/.test(cleaned)) {
    return {
      ok: false,
      errorTr: "Telefon numarası yalnızca rakamlardan oluşmalıdır (Örn: 05553332211).",
    };
  }

  if (!cleaned.startsWith("05")) {
    return {
      ok: false,
      errorTr:
        "Lütfen 05 ile başlayan geçerli bir Türkiye cep telefonu numarası giriniz (Örn: 05553332211).",
    };
  }

  if (cleaned.length !== 11) {
    return {
      ok: false,
      errorTr: "Telefon numarası eksiksiz 11 haneli olmalıdır (Örn: 05553332211).",
    };
  }

  // Turkish GSM operator prefixes start with 050, 051, 052 (virtual/M2M), 053, 054, 055, 056
  // Specifically reject 0500 / all-zero patterns or obvious fake patterns
  const tail9 = cleaned.slice(2); // 9 digits after "05"
  const subscriber7 = cleaned.slice(4); // 7 digits after "05XX"

  // 1. All identical digits in last 9 digits (e.g. 05555555555, 05000000000) or last 7 digits (e.g. 05321111111, 05320000000)
  if (/^(\d)\1{8}$/.test(tail9) || /^(\d)\1{6}$/.test(subscriber7)) {
    return {
      ok: false,
      errorTr:
        "Tekrarlayan rakamlardan oluşan geçersiz bir numara girdiniz. Lütfen gerçek cep telefonu numaranızı giriniz.",
    };
  }

  // 2. Repeating 2-digit pairs or 3-digit triplets (e.g. 05323232323, 05321212121, 05123123123)
  if (
    hasRepeatingBlock(tail9, 2) ||
    hasRepeatingBlock(subscriber7, 2) ||
    hasRepeatingBlock(tail9, 3)
  ) {
    return {
      ok: false,
      errorTr:
        "Tekrarlayan sayı dizisi içeren geçersiz bir telefon numarası girdiniz. Lütfen geçerli bir numara giriniz.",
    };
  }

  // 3. Straight ascending or descending sequences (e.g. 05123456789, 05987654321, 05321234567, 05327654321)
  if (isSequentialDigits(tail9) || isSequentialDigits(subscriber7)) {
    return {
      ok: false,
      errorTr:
        "Ardışık sıralı rakamlardan oluşan geçersiz bir numara girdiniz. Lütfen gerçek cep telefonu numaranızı giriniz.",
    };
  }

  return { ok: true, phone: cleaned };
}
