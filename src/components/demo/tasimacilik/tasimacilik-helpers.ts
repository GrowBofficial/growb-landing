import type { TasimacilikDemoConfig } from "@/lib/growb-demo-types";

export type TasimacilikIconKey =
  "home" | "office" | "storage" | "intercity" | "package" | "elevator" | "truck";

export function getServiceIconKey(modeName: string): TasimacilikIconKey {
  const normalized = modeName.toLocaleLowerCase("tr-TR");

  if (/(depo|sakla|arşiv|emanet)/.test(normalized)) {
    return "storage";
  }
  if (/(ofis|büro|kurumsal|iş\s*yeri|işyeri|fuar|mağaza)/.test(normalized)) {
    return "office";
  }
  if (/(asansör|vinç|yüksek\s*kat)/.test(normalized)) {
    return "elevator";
  }
  if (/(şehirler|arası|uzun\s*yol|uluslar|bölge)/.test(normalized)) {
    return "intercity";
  }
  if (/(parça|parsiyel|paket|ambalaj|koli|piyano|antika|özel\s*eşya)/.test(normalized)) {
    return "package";
  }
  if (/(ev|evden|konut|villa|daire|yazlık)/.test(normalized)) {
    return "home";
  }

  return "truck";
}

/**
 * Generates truthful, natural Turkish service copy based solely on what is generally true
 * of that service type — never inventing experience years, prices, or guarantees.
 */
export function getServiceDescriptionTr(modeName: string, locationLabel: string): string {
  const icon = getServiceIconKey(modeName);

  switch (icon) {
    case "home":
      return `${locationLabel} ve çevresinde ev eşyalarınızın düzenli hazırlık, kontrollü yükleme ve planlı teslimat ile yeni adresinize taşınması.`;
    case "office":
      return "Çalışma düzeninizi aksatmamaya özen göstererek mobilya, ekipman ve dokümanlarınız için planlı ofis ve iş yeri taşıma organizasyonu.";
    case "storage":
      return "Kısa veya uzun süreli eşya muhafaza ihtiyaçlarınız için düzenli yerleşim, erişim planlaması ve teslimat koordinasyonu.";
    case "intercity":
      return `${locationLabel} çıkışlı veya varışlı uzun mesafe taşınmalarda güzergâh ve zaman planlamasıyla düzenli şehirlerarası sevkiyat.`;
    case "package":
      return "Tam araç gerektirmeyen tekli veya kısmi eşyalarınız için düzenli yükleme ve adrese teslim taşıma planlaması.";
    case "elevator":
      return "Yüksek katlı yapılarda bina içi merdiven ve dar geçit zorluklarını azaltmaya yönelik dış cephe asansörlü taşıma planlaması.";
    default:
      return `${locationLabel} genelinde eşya yoğunluğunuza ve taşınma tarihinize göre planlanan düzenli ${modeName.toLocaleLowerCase("tr-TR")} desteği.`;
  }
}

export function buildTasimacilikWhatsAppMessage(businessName: string, topic?: string): string {
  if (topic) {
    return `Merhaba ${businessName}, ${topic} hizmeti için fiyat bilgisi ve uygun tarih öğrenmek istiyorum.`;
  }
  return `Merhaba ${businessName}, taşınma planım için fiyat bilgisi almak istiyorum.`;
}

export interface ProcessStepItem {
  id: string;
  code: string;
  shortTitle: string;
  headline: string;
  description: string;
  highlights: string[];
}

/**
 * Builds the 3-stage moving workflow strictly reflecting only the flags enabled in config.
 */
export function buildTasimacilikProcessSteps(config: TasimacilikDemoConfig): ProcessStepItem[] {
  const step2Parts: string[] = [];
  const step2Tags: string[] = ["Düzenli Yükleme"];

  if (config.hasPackagingService) {
    step2Parts.push("Eşyalarınız hassasiyetine göre koruyucu ambalaj malzemeleriyle paketlenir.");
    step2Tags.unshift("Profesyonel Paketleme");
  }
  if (config.hasElevatorService) {
    step2Parts.push(
      "Uygun binalarda dış cephe asansörü kurularak yüksek katlarda taşıma kolaylaştırılır."
    );
    step2Tags.push("Asansörlü Taşıma");
  }
  if (step2Parts.length === 0) {
    step2Parts.push(
      "Mobilya ve kolileriniz düzenli sırayla araca alınır, yol boyunca kayma ve darbelere karşı özenle yerleştirilir."
    );
    step2Tags.push("Özenli Yerleşim", "Zamanında Hareket");
  } else {
    step2Parts.push("Tüm parçalar düzenli yerleşim planıyla araca yüklenir.");
  }

  const step3Description = config.hasInsuredShipping
    ? "Belirlenen güzergâh üzerinden sigortalı taşıma kapsamında sevkiyat gerçekleştirilir; yeni adresinizde eşyalarınız odalara düzenli biçimde teslim edilir."
    : "Belirlenen güzergâh ve saat planı doğrultusunda sevkiyat gerçekleştirilir; yeni adresinizde eşyalarınız düzenli biçimde teslim edilir.";

  const step3Tags = config.hasInsuredShipping
    ? ["Sigortalı Taşımacılık", "Planlı Güzergâh", "Adrese Teslim"]
    : ["Planlı Güzergâh", "Düzenli Teslimat", "Doğrudan İletişim"];

  return [
    {
      id: "planlama",
      code: "ADIM 01",
      shortTitle: "Ön Bilgi & Planlama",
      headline: "Taşınma detaylarınızı paylaşın, net bir plan oluşturalım.",
      description:
        "Çıkış ve varış adresi, oda sayısı, kat durumu ve tercih ettiğiniz tarih bilgisiyle ihtiyacınıza uygun araç ve taşıma planı netleştirilir.",
      highlights: ["Adres & Kat Bilgisi", "Tarih Planlaması", "Doğrudan Fiyat Görüşmesi"],
    },
    {
      id: "hazirlik",
      code: "ADIM 02",
      shortTitle: config.hasPackagingService ? "Paketleme & Yükleme" : "Hazırlık & Yükleme",
      headline: "Eşyalarınız düzenli ve kontrollü biçimde yola hazırlanır.",
      description: step2Parts.join(" "),
      highlights: step2Tags,
    },
    {
      id: "teslimat",
      code: "ADIM 03",
      shortTitle: "Sevkiyat & Teslimat",
      headline: "Yeni adresinize planlanan düzende güvenle ulaşım.",
      description: step3Description,
      highlights: step3Tags,
    },
  ];
}
