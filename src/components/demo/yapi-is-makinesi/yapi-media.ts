import type { DemoProcessStep } from "../shared/demo-process-steps";

export type YapiSpecialtyKind = "waterproofing" | "excavation" | "machine_rental" | "general";

export interface YapiHeroPhoto {
  kind: YapiSpecialtyKind;
  src: string;
  alt: string;
}

export interface YapiResolvedService {
  name: string;
  description?: string;
}

export interface YapiSiteNote {
  title: string;
  detail: string;
}

export interface YapiCopyPack {
  sectorEyebrow: string;
  whatsappMessage: string;
  servicesIntro: string;
  processIntro: string;
  processSteps: readonly DemoProcessStep[];
  siteNotes: readonly YapiSiteNote[];
  footerHeading: string;
  footerBody: string;
}

const WATERPROOFING_REGEX =
  /yalıtım|izolasyon|su sızıntı|sızıntı|çatı|teras|balkon|membran|poliüretan|epoksi|mantolama|bohçalama|perde beton|ıslak hacim|drenaj|enjeksiyon|derz|nem|rutubet|ısı yalıt|ses yalıt/i;

const EXCAVATION_REGEX =
  /hafriyat|kazı|temel kazı|yıkım|kırım|tesviye|dolgu|moloz|altyapı|kanal kazı|arazi düzen|peyzaj kazı|kaya kırma|toprak nakl|şev|çevre düzenleme/i;

const RENTAL_SERVICE_REGEX =
  /kiralık|kiralama|operatörlü|saatlik|günlük|aylık|makine kiral|ekipman kiral|iş makinesi|filo/i;

const MACHINE_NAME_REGEX =
  /ekskavatör|kepçe|beko\s*loder|bobcat|mini yükleyici|yükleyici|loder|dozer|greyder|silindir|vinç|hiyap|manlift|sepetli|platform|forklift|telehandler|kırıcı|kompaktör|kamyon|damperli|traktör|jcb/i;

export function selectYapiSpecialty(
  services: readonly string[],
  machines: readonly string[] = []
): YapiSpecialtyKind {
  let waterproofingScore = 0;
  let excavationScore = 0;
  let rentalScore = 0;

  for (const raw of services) {
    const text = raw.toLocaleLowerCase("tr-TR");
    const isRental = RENTAL_SERVICE_REGEX.test(text);
    const isMachineName = MACHINE_NAME_REGEX.test(text);
    const isWaterproofing = WATERPROOFING_REGEX.test(text);
    const isExcavation = EXCAVATION_REGEX.test(text);

    if (isWaterproofing) waterproofingScore += 2;
    if (isExcavation && !isRental) excavationScore += 2;
    if (isRental) rentalScore += 3;
    else if (isMachineName && !isExcavation) rentalScore += 2;
  }

  // Machines list supports machine_rental only when services are rental-oriented or unmatched.
  if (machines.length > 0 && waterproofingScore === 0 && excavationScore === 0) {
    rentalScore += 2;
  }

  const maxScore = Math.max(waterproofingScore, excavationScore, rentalScore);
  if (maxScore === 0) return "general";

  const winners = [
    waterproofingScore === maxScore ? ("waterproofing" as const) : null,
    excavationScore === maxScore ? ("excavation" as const) : null,
    rentalScore === maxScore ? ("machine_rental" as const) : null,
  ].filter((v): v is Exclude<YapiSpecialtyKind, "general"> => v !== null);

  return winners.length === 1 && winners[0] ? winners[0] : "general";
}

export const YAPI_HERO_PHOTOS: Record<YapiSpecialtyKind, YapiHeroPhoto> = {
  waterproofing: {
    kind: "waterproofing",
    src: "/demo/yapi-is-makinesi/su-yalitimi.webp",
    alt: "Düz beton teras zemininde su yalıtımı membran ruloları ve temiz parapet duvarı",
  },
  excavation: {
    kind: "excavation",
    src: "/demo/yapi-is-makinesi/hafriyat-kazi.webp",
    alt: "Kademeli olarak açılmış temel kazısı, sıkıştırılmış çakıl tabanı ve kalıp hattı",
  },
  machine_rental: {
    kind: "machine_rental",
    src: "/demo/yapi-is-makinesi/is-makinesi.webp",
    alt: "Sıkıştırılmış çakıl saha üzerinde park hâlinde paletli hidrolik ekskavatör",
  },
  general: {
    kind: "general",
    src: "/demo/yapi-is-makinesi/yapi-genel.webp",
    alt: "Brüt beton duvarlar, çelik profil ve temiz hazırlanmış şantiye zemini",
  },
};

export const YAPI_DETAIL_PHOTO = {
  src: "/demo/yapi-is-makinesi/saha-detay.webp",
  alt: "Beton yüzey üzerinde su terazisi, çelik metre ve katlanmış saha planı",
} as const;

export function selectYapiHeroPhoto(
  services: readonly string[],
  machines: readonly string[] = []
): YapiHeroPhoto {
  return YAPI_HERO_PHOTOS[selectYapiSpecialty(services, machines)];
}

/**
 * Specific, factual, non-promising descriptions for common construction, waterproofing,
 * excavation, and machine-rental services.
 *
 * Strict invariant: NO TWO SERVICES in the same list ever receive the same description.
 * When nothing distinct fits — or when a category was already used — `description` is omitted
 * so the UI renders the service name alone, large and well set.
 */
const SERVICE_DESCRIPTION_RULES: ReadonlyArray<{ pattern: RegExp; description: string }> = [
  {
    pattern: /çatı.*(yalıtım|izolasyon|aktarma|onarım|kaplama)|kiremit|shingle/i,
    description:
      "Çatı eğimi, dere ve baca dipleri yerinde incelenerek uygun yalıtım uygulaması konuşulur.",
  },
  {
    pattern: /teras|balkon|parapet/i,
    description:
      "Açık zeminlerde su birikimi, derz açıklığı ve gider eğimi kontrol edilerek çözüm planlanır.",
  },
  {
    pattern: /temel.*(yalıtım|izolasyon|bohça)|bohçalama|perde\s*beton|bodrum/i,
    description:
      "Toprak altı duvar ve temel çevresinde su girişine karşı zemin durumuna göre uygulama seçilir.",
  },
  {
    pattern: /poliüretan|polyurea|sürme\s*esaslı|likit\s*membran/i,
    description:
      "Ek yeri bırakmayan sürme veya sprey katmanlar için yüzey hazırlığı ve kuruma koşulları değerlendirilir.",
  },
  {
    pattern: /bitümlü|membran/i,
    description:
      "Yüzey astarı ve bindirme detayları alanın maruz kaldığı hava koşullarına göre belirlenir.",
  },
  {
    pattern: /epoksi|zemin\s*kaplama/i,
    description:
      "Beton zeminin nem ve sağlamlık durumu incelenerek uygun kaplama katmanı konuşulur.",
  },
  {
    pattern: /mantolama|dış\s*cephe|ısı\s*yalıtım/i,
    description:
      "Cephe yüzeyi, levha kalınlığı ve iskele erişimi yerinde görülerek uygulama kapsamı netleştirilir.",
  },
  {
    pattern: /ses\s*yalıtım|akustik/i,
    description:
      "Duvar, tavan veya döşeme yapısına göre uygun malzeme ve katman düzeni değerlendirilir.",
  },
  {
    pattern: /enjeksiyon|çatlak|derz|dilatasyon/i,
    description:
      "Aktif sızıntı veya yapısal çatlak hattı incelenerek bölgesel onarım yöntemi belirlenir.",
  },
  {
    pattern: /ıslak\s*hacim|banyo|havuz|su\s*deposu/i,
    description:
      "Sürekli suya maruz kalan yüzeylerde seramik veya kaplama altı katman detayları planlanır.",
  },
  {
    pattern: /drenaj|su\s*tahliye/i,
    description:
      "Bina çevresinde biriken yeraltı veya yağmur suyunun yönlendirilmesi için hat eğimi incelenir.",
  },
  {
    pattern: /su\s*yalıtım|su\s*izolasyon/i,
    description:
      "Sızıntının kaynağı ve yüzey yapısı incelenerek alan için uygun yalıtım sistemi konuşulur.",
  },
  {
    pattern: /temel\s*kazı|bina\s*temel|hafriyat\s*kazı/i,
    description:
      "Parsel sınırları, zemin sertliği ve kazı kotu incelenerek çalışma düzeni planlanır.",
  },
  {
    pattern: /yıkım|bina\s*yıkım|beton\s*kırım|kırım/i,
    description:
      "Yapının konumu, çevre mesafesi ve çıkacak malzemenin tahliyesi önceden değerlendirilir.",
  },
  {
    pattern: /tesviye|dolgu|zemin\s*düzenleme|arazi\s*temiz/i,
    description: "Arsanın eğimi, dolgu ihtiyacı ve giriş genişliği görülerek uygun makine seçilir.",
  },
  {
    pattern: /kanal|altyapı|hendek|boru\s*hattı/i,
    description:
      "Hat güzergâhı, derinlik ve mevcut altyapı geçişlerine göre dar veya geniş kova planlanır.",
  },
  {
    pattern: /moloz|hafriyat\s*nakl|toprak\s*nakl|atık/i,
    description:
      "Çıkacak malzemenin hacmi ve kamyon yanaşma alanı dikkate alınarak yükleme düzeni kurulur.",
  },
  {
    pattern: /kaya\s*kırma|kırıcılı/i,
    description:
      "Sert zemin veya kaya tabakası için hidrolik kırıcı ataşman ihtiyacı önceden belirlenir.",
  },
  {
    pattern: /peyzaj|bahçe\s*düzen/i,
    description:
      "Bahçe kotu, bitkisel toprak serimi ve dar alan erişimine uygun kompakt ekipman konuşulur.",
  },
  {
    pattern: /hafriyat/i,
    description:
      "Alan büyüklüğü, zemin yapısı ve araç giriş koşullarına göre kazı ve taşıma adımları konuşulur.",
  },
  {
    pattern: /ekskavatör/i,
    description:
      "Derin kazı, yükleme veya kırıcı işleri için zemin ve alan genişliğine uygun tonaj seçilir.",
  },
  {
    pattern: /beko\s*loder|kazıcı\s*yükleyici|jcb|kepçe/i,
    description:
      "Hem kazı hem yükleme gereken orta ölçekli saha işleri için günlük veya süreli kullanım konuşulur.",
  },
  {
    pattern: /bobcat|mini\s*yükleyici|mini\s*ekskavatör|mini\s*kepçe/i,
    description:
      "Dar sokak, bahçe içi veya kapalı otopark gibi kısıtlı girişli alanlar için kompakt makine seçilir.",
  },
  {
    pattern: /vinç|hiyap|mobil\s*vinç/i,
    description:
      "Kaldırılacak yükün ağırlığı, uzanma mesafesi ve zemin eğimine göre uygun kapasite belirlenir.",
  },
  {
    pattern: /manlift|sepetli|platform|makaslı/i,
    description:
      "Çalışma yüksekliği ve zemin koşuluna göre akülü veya dizel yükseltici platform konuşulur.",
  },
  {
    pattern: /silindir|kompaktör/i,
    description:
      "Dolgu, yol alt tabanı veya saha sıkıştırma işleri için alan genişliğine uygun makine seçilir.",
  },
  {
    pattern: /forklift|telehandler|teleskopik/i,
    description:
      "Şantiye içi paletli malzeme taşıma ve yüksek kata aktarım ihtiyacına göre planlama yapılır.",
  },
  {
    pattern: /damperli|kamyon|lowbed|makine\s*nakl/i,
    description:
      "Taşınacak malzeme veya ekipmanın ağırlığına ve güzergâha göre araç yönlendirmesi konuşulur.",
  },
];

export function resolveYapiServiceItems(services: readonly string[]): YapiResolvedService[] {
  const usedDescriptions = new Set<string>();

  return services.map((service) => {
    const normalized = service.toLocaleLowerCase("tr-TR");
    for (const rule of SERVICE_DESCRIPTION_RULES) {
      if (rule.pattern.test(normalized)) {
        if (usedDescriptions.has(rule.description)) {
          return { name: service };
        }
        usedDescriptions.add(rule.description);
        return { name: service, description: rule.description };
      }
    }
    return { name: service };
  });
}

export function buildYapiCopy(
  specialty: YapiSpecialtyKind,
  businessName: string,
  hasFreeSurvey: boolean,
  hasWhatsapp: boolean
): YapiCopyPack {
  const photoHint = hasWhatsapp
    ? "Telefonla arayıp ya da WhatsApp’tan alanın birkaç fotoğrafını göndererek durumu kısaca anlatabilirsiniz."
    : "Telefonla arayarak yapılacak işi, adresi ve alanın durumunu kısaca anlatabilirsiniz.";

  if (specialty === "waterproofing") {
    return {
      sectorEyebrow: "Su Yalıtımı & İzolasyon",
      whatsappMessage: `Merhaba ${businessName}, su yalıtımı ve izolasyon için yerin fotoğrafını ve konum bilgisini paylaşmak istiyorum.`,
      servicesIntro:
        "Sızıntının kaynağı, yüzeyin durumu ve yapılacak yalıtım katmanı uygulama öncesi yerinde görülerek netleştirilir.",
      processIntro:
        "Doğru yalıtım uygulaması önce sorunun kaynağını görmekle başlar. Genel olarak üç açık adımda ilerlenir.",
      processSteps: [
        {
          title: hasWhatsapp ? "Durumu anlatın veya fotoğraf gönderin" : "Arayıp durumu paylaşın",
          description: photoHint,
        },
        {
          title: hasFreeSurvey ? "Yerinde ücretsiz keşif" : "Yerinde inceleme ve ölçü",
          description: hasFreeSurvey
            ? "Alan yerinde incelenir, nem veya sızıntı noktası ile metrekare ölçüsü ücretsiz keşifle belirlenir."
            : "Alan yerinde görülerek sızıntı kaynağı, yüzey hazırlığı ve yaklaşık metrekare netleştirilir.",
        },
        {
          title: "Yöntem ve takvim netleşir",
          description:
            "Kullanılacak malzeme türü, uygulama adımları ve uygun çalışma günü karşılıklı olarak kararlaştırılır.",
        },
      ],
      siteNotes: [
        {
          title: "Sorunlu bölgenin fotoğrafı",
          detail:
            "Tavan, duvar, teras gideri veya çatı birleşim yerinin uzaktan ve yakından çekilmiş birer fotoğrafı ön değerlendirmeyi kolaylaştırır.",
        },
        {
          title: "Yaklaşık alan ve kat bilgisi",
          detail:
            "Uygulama yapılacak teras, çatı veya cephenin tahmini metrekaresini ve bina yüksekliğini paylaşmak yeterlidir.",
        },
        {
          title: "Eski uygulama veya onarım notu",
          detail:
            "Daha önce yapılmış kaplama, şap ya da yalıtım katmanı varsa belirtmek doğru yüzey hazırlığı için yararlıdır.",
        },
      ],
      footerHeading: hasFreeSurvey
        ? "Yerinde ücretsiz keşif için ulaşın."
        : "Yalıtım ihtiyacınız için doğrudan ulaşın.",
      footerBody: hasWhatsapp
        ? "Sızıntı ya da izolasyon gereken alanın konumunu ve fotoğrafını paylaşın, yapılacak işlemi birlikte netleştirelim."
        : "Sızıntı ya da izolasyon gereken alanın konumunu ve özetini paylaşın, yapılacak işlemi birlikte netleştirelim.",
    };
  }

  if (specialty === "excavation") {
    return {
      sectorEyebrow: "Hafriyat & Kazı",
      whatsappMessage: `Merhaba ${businessName}, kazı ve hafriyat işi için alanın fotoğrafını ve konum bilgisini paylaşmak istiyorum.`,
      servicesIntro:
        "Zemin yapısı, parsel erişimi ve çıkacak malzeme hacmine göre uygun makine ve çalışma düzeni baştan konuşulur.",
      processIntro:
        "Sahaya girmeden önce giriş koşullarının ve kazı sınırlarının görülmesi işi temiz ve planlı ilerletir.",
      processSteps: [
        {
          title: hasWhatsapp ? "Konumu ve saha fotoğrafını paylaşın" : "Arayıp işin özetini verin",
          description: photoHint,
        },
        {
          title: hasFreeSurvey ? "Sahada ücretsiz keşif" : "Saha ve zemin kontrolü",
          description: hasFreeSurvey
            ? "Arsa girişi, zemin yapısı ve kazı alanı ücretsiz keşifle yerinde görülerek gerekli makine belirlenir."
            : "Arsa girişi, zemin durumu ve çalışma sınırları görülerek hangi makine ve aracın gerekeceği netleştirilir.",
        },
        {
          title: "Çalışma günü ve kapsam belirlenir",
          description:
            "Kazı, dolgu veya moloz alımı kapsamı ile başlangıç günü sahaya çıkmadan önce netleştirilir.",
        },
      ],
      siteNotes: [
        {
          title: "Arsa konumu ve yol genişliği",
          detail:
            "Kamyon ve iş makinesinin gireceği sokağın genişliği veya eğimi hakkında kısa bilgi vermek doğru makine seçimini kolaylaştırır.",
        },
        {
          title: "Yaklaşık alan ve derinlik",
          detail:
            "Temel kazısı, tesviye veya kanal işi için tahmini metrekare ya da derinlik bilgisini paylaşabilirsiniz.",
        },
        {
          title: "Varsa proje veya altyapı notu",
          detail:
            "Aplikasyon krokisi, su-elektrik hattı ya da komşu duvar mesafesi varsa önceden belirtmek önemlidir.",
        },
      ],
      footerHeading: hasFreeSurvey
        ? "Saha incelemesi ve ücretsiz keşif için arayın."
        : "Kazı ve hafriyat planı için ulaşın.",
      footerBody: hasWhatsapp
        ? "Arsanın konumunu ve birkaç fotoğrafını iletin, gereken ekipmanı ve çalışma gününü birlikte konuşalım."
        : "Arsanın konumunu ve yapılacak işi paylaşın, gereken ekipmanı ve çalışma gününü birlikte konuşalım.",
    };
  }

  if (specialty === "machine_rental") {
    return {
      sectorEyebrow: "İş Makinesi Kiralama",
      whatsappMessage: `Merhaba ${businessName}, iş makinesi kiralama için çalışma alanının bilgisini ve süreyi paylaşmak istiyorum.`,
      servicesIntro:
        "Yapılacak işin türüne, çalışma alanının genişliğine ve süreye göre uygun makine seçeneği birlikte belirlenir.",
      processIntro:
        "İhtiyacınız olan makineyi doğru kapasitede seçmek saha süresini ve maliyeti dengede tutar.",
      processSteps: [
        {
          title: "İşi, yeri ve süreyi paylaşın",
          description: hasWhatsapp
            ? "Arayarak ya da WhatsApp’tan çalışma alanının fotoğrafını göndererek hangi iş için ne zaman makine gerektiğini iletin."
            : "Telefonla arayarak yapılacak işi, çalışma adresini ve ihtiyaç duyulan gün bilgisini paylaşın.",
        },
        {
          title: hasFreeSurvey
            ? "Gerekirse ücretsiz keşif ve makine seçimi"
            : "Uygun makine ve ataşman seçimi",
          description: hasFreeSurvey
            ? "Dar girişli veya zorlu zeminlerde ücretsiz keşifle alan görülür; uygun tonaj ve ataşman belirlenir."
            : "Zemin durumu, giriş yüksekliği ve yapılacak işe göre uygun tonajda makine ile kova veya kırıcı ataşmanı konuşulur.",
        },
        {
          title: "Sevk ve çalışma düzeni netleşir",
          description:
            "Makinenin sahaya ulaşım zamanı, çalışma kapsamı ve koşullar sahaya çıkmadan önce karşılıklı netleştirilir.",
        },
      ],
      siteNotes: [
        {
          title: "Çalışma alanı ve giriş ölçüsü",
          detail:
            "Bahçe kapısı, sokak genişliği veya üstten geçen hatlar varsa önceden söylemek doğru boyutlu makineyi seçtirir.",
        },
        {
          title: "Tahmini süre ve tarih",
          detail:
            "Makineye saatlik, günlük mü yoksa daha uzun süre mi ihtiyaç duyulduğunu ve hedef günü paylaşabilirsiniz.",
        },
        {
          title: "Zemin ve ataşman ihtiyacı",
          detail:
            "Kaya kırma, yükleme, derin kazı veya dar kanal gibi işlerde kırıcı ya da özel kova gereksinimi baştan konuşulur.",
        },
      ],
      footerHeading: "İşinize uygun makine için şimdi arayın.",
      footerBody: hasWhatsapp
        ? "Çalışma adresini, işin özetini veya alan fotoğrafını paylaşın; uygun makine ve zamanlamayı konuşalım."
        : "Çalışma adresini, işin özetini ve hedef günü paylaşın; uygun makine ve zamanlamayı konuşalım.",
    };
  }

  return {
    sectorEyebrow: "Yapı & Saha Hizmetleri",
    whatsappMessage: `Merhaba ${businessName}, yapılacak iş için alanın fotoğrafını ve konum bilgisini paylaşmak istiyorum.`,
    servicesIntro:
      "Yapılacak işin kapsamı, saha koşulları ve gerekli ekipman işe başlamadan önce açık biçimde konuşulur.",
    processIntro:
      "Sahaya çıkmadan önce alanı ve işi doğru anlamak sürprizleri azaltır. Süreç üç net adımda ilerler.",
    processSteps: [
      {
        title: hasWhatsapp ? "Arayın veya alanın fotoğrafını gönderin" : "Arayıp işi anlatın",
        description: photoHint,
      },
      {
        title: hasFreeSurvey ? "Yerinde ücretsiz keşif" : "Yerinde inceleme ve kapsam",
        description: hasFreeSurvey
          ? "Çalışma alanı yerinde görülür, ölçü ve saha koşulları ücretsiz keşifle netleştirilir."
          : "Çalışma alanının durumu, erişim koşulları ve işin kapsamı karşılıklı olarak değerlendirilir.",
      },
      {
        title: "Plan ve gün belirlenir",
        description:
          "Uygulama yöntemi, gerekli ekipman ve uygun çalışma takvimi işe başlamadan önce kararlaştırılır.",
      },
    ],
    siteNotes: [
      {
        title: "Alanın fotoğrafı ve konumu",
        detail:
          "Çalışılacak yerin güncel görünümü ve mahalle/ilçe bilgisi ön değerlendirme için en hızlı yoldur.",
      },
      {
        title: "Yaklaşık ölçü ve işin özeti",
        detail:
          "Alan büyüklüğü, zemin veya yapı durumu hakkında kısa bilgi paylaşmak kapsamı netleştirir.",
      },
      {
        title: "Giriş ve zamanlama bilgisi",
        detail:
          "Araç veya malzeme girişinde kısıt varsa ve hedeflenen bir tarih bulunuyorsa baştan belirtmek yararlıdır.",
      },
    ],
    footerHeading: hasFreeSurvey
      ? "Ücretsiz keşif ve bilgi için doğrudan arayın."
      : "İşinizi görüşmek için doğrudan arayın.",
    footerBody: hasWhatsapp
      ? "Konumu ve alanın fotoğrafını paylaşın, yapılacak adımı ve uygun zamanı birlikte netleştirelim."
      : "Konumu ve yapılacak işin özetini paylaşın, yapılacak adımı ve uygun zamanı birlikte netleştirelim.",
  };
}
