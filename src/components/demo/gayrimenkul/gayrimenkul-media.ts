import type { DemoProcessStep } from "../shared/demo-process-steps";

export type GayrimenkulSpecialty = "konut" | "arsa" | "kiralama" | "yazlik" | "genel";

export interface GayrimenkulHeroPhoto {
  kind: GayrimenkulSpecialty;
  src: string;
  alt: string;
  caption: string;
}

export interface GayrimenkulResolvedService {
  name: string;
  description?: string;
}

export interface GayrimenkulOwnerPrepItem {
  title: string;
  detail: string;
}

export interface GayrimenkulCopyPack {
  sectorEyebrow: string;
  whatsappMessage: string;
  ownerWhatsappMessage: string;
  servicesIntro: string;
  areasIntro: string;
  ownerIntro: string;
  ownerPrepItems: readonly GayrimenkulOwnerPrepItem[];
  ownerSteps: readonly DemoProcessStep[];
  footerHeading: string;
  footerBody: string;
}

const ARSA_REGEX =
  /arsa|arazi|tarla|bağ\b|bahçe|zeytinlik|parsel|imar|kat\s*karşılığı|çiftlik|hobi\s*bahç/i;

const YAZLIK_REGEX =
  /yazlık|villa|müstakil|tatil\s*evi|sahil|deniz\s*manz|kır\s*evi|bağ\s*evi|dağ\s*evi|sezonluk|bungalov/i;

const KIRALAMA_REGEX = /kiralık|kiralama|kiracı|kira\s*yönet|dükkan\s*kiral|ofis\s*kiral/i;

const KONUT_REGEX =
  /konut|daire|ev\s*sat|rezidans|site\s*içi|dubleks|tripleks|oturum|apartman|proje\s*sat/i;

/**
 * Selects the dominant real-estate focus from the agent's declared services.
 * Returns "genel" whenever nothing matches or multiple specialties tie.
 */
export function selectGayrimenkulSpecialty(services: readonly string[]): GayrimenkulSpecialty {
  let konutScore = 0;
  let arsaScore = 0;
  let kiralamaScore = 0;
  let yazlikScore = 0;

  for (const raw of services) {
    const text = raw.toLocaleLowerCase("tr-TR");
    const isArsa = ARSA_REGEX.test(text);
    const isYazlik = YAZLIK_REGEX.test(text);
    const isKiralama = KIRALAMA_REGEX.test(text);
    const isKonut = KONUT_REGEX.test(text);

    if (isArsa) arsaScore += 2;
    if (isYazlik) yazlikScore += 2;
    if (isKiralama) {
      kiralamaScore += 2;
      if (isKonut) konutScore += 1;
    } else if (isKonut) {
      konutScore += 3;
    }
  }

  const maxScore = Math.max(konutScore, arsaScore, kiralamaScore, yazlikScore);
  if (maxScore === 0) return "genel";

  const winners = [
    konutScore === maxScore ? ("konut" as const) : null,
    arsaScore === maxScore ? ("arsa" as const) : null,
    kiralamaScore === maxScore ? ("kiralama" as const) : null,
    yazlikScore === maxScore ? ("yazlik" as const) : null,
  ].filter((v): v is Exclude<GayrimenkulSpecialty, "genel"> => v !== null);

  return winners.length === 1 && winners[0] ? winners[0] : "genel";
}

export const GAYRIMENKUL_HERO_PHOTOS: Record<GayrimenkulSpecialty, GayrimenkulHeroPhoto> = {
  konut: {
    kind: "konut",
    src: "/demo/gayrimenkul/konut-ic-mekan.webp",
    alt: "Gün ışığı alan ferah modern oturma odası, açık meşe zemin ve keten perdeli geniş pencere",
    caption: "Konut ve yaşam alanları",
  },
  arsa: {
    kind: "arsa",
    src: "/demo/gayrimenkul/arsa-arazi.webp",
    alt: "Sabah güneşinde taş sınır duvarlı açık Anadolu arazisi, zeytin ağaçları ve sakin ufuk hattı",
    caption: "Arsa, tarla ve arazi",
  },
  yazlik: {
    kind: "yazlik",
    src: "/demo/gayrimenkul/yazlik-teras.webp",
    alt: "Doğal taş zeminli, ahşap pergolalı ve kireç badanalı güneşli yazlık ev terası",
    caption: "Yazlık ve müstakil yaşam",
  },
  kiralama: {
    kind: "kiralama",
    src: "/demo/gayrimenkul/kiralama-ferah.webp",
    alt: "Sabah ışığında temiz, taşınmaya hazır parkeli modern daire odası ve aydınlık balkon girişi",
    caption: "Kiralık konut ve iş yerleri",
  },
  genel: {
    kind: "genel",
    src: "/demo/gayrimenkul/mimari-genel.webp",
    alt: "Sabah ışığında doğal traverten cephe ve ahşap gölgelikli sade mimari yapı detayı",
    caption: "Yerel gayrimenkul danışmanlığı",
  },
};

export const GAYRIMENKUL_OFFICE_PHOTO = {
  src: "/demo/gayrimenkul/ofis-danisma.webp",
  alt: "Gün ışığı alan meşe çalışma masası üzerinde katlı boş mimari plan, keten defter ve seramik fincanlar",
} as const;

export function selectGayrimenkulHeroPhoto(services: readonly string[]): GayrimenkulHeroPhoto {
  return GAYRIMENKUL_HERO_PHOTOS[selectGayrimenkulSpecialty(services)];
}

/**
 * Calm, truthful descriptions for real-estate services.
 * Strict invariant: NO TWO SERVICES in the same list ever receive the same description.
 * Never invents numbers, years, licence numbers, reviews, or promises about value, profit, or speed.
 */
const SERVICE_DESCRIPTION_RULES: ReadonlyArray<{ pattern: RegExp; description: string }> = [
  {
    pattern: /konut.*iş\s*yeri|iş\s*yeri.*konut/i,
    description:
      "Bölgedeki konut ve iş yeri seçeneklerinin yerinde görülmesi, şartların netleştirilmesi ve süreç takibi.",
  },
  {
    pattern: /konut\s*sat|daire\s*sat|ev\s*sat|daire\s*ve\s*rezidans|rezidans/i,
    description:
      "Bölgedeki konut seçeneklerinin incelenmesi, yer gösterimi ve tapu aşamasına kadar adım adım eşlik edilmesi.",
  },
  {
    pattern: /konut\s*kiral|daire\s*kiral|ev\s*kiral|kiralık\s*konut|kiralık\s*daire/i,
    description:
      "İhtiyaca uygun kiralık dairelerin görülmesi, şartların karşılıklı netleştirilmesi ve teslim süreci takibi.",
  },
  {
    pattern: /sezonluk\s*kiral|dönemsel\s*kiral/i,
    description:
      "Yaz ve dönemlik kullanım için uygun konutların yerinde görülmesi, tarih ve teslim şartlarının netleştirilmesi.",
  },
  {
    pattern: /ticari|dükkan|mağaza|ofis|iş\s*yeri|plaza/i,
    description:
      "Cadde cephesi, kullanım alanı ve ulaşım koşullarına göre iş yeri ve ofis seçeneklerinin değerlendirilmesi.",
  },
  {
    pattern: /depo|antrepo|sanayi|fabrika|atölye/i,
    description:
      "Giriş yüksekliği, yol erişimi ve kullanım amacına uygun depo ve sanayi alanlarının incelenmesi.",
  },
  {
    pattern: /imarlı\s*arsa|konut\s*arsa|arsa\s*sat|arsa\s*danış/i,
    description:
      "Ada-parsel bilgisi, imar durumu ve çevresel erişim koşulları dikkate alınarak arsa seçeneklerinin incelenmesi.",
  },
  {
    pattern: /tarla|tarım\s*arazi|bağ\b|bahçe|zeytinlik|hobi\s*bahç/i,
    description:
      "Yol durumu, sınır yapısı ve bölgesel kullanım özellikleri göz önünde bulundurularak arazi seçeneklerinin görülmesi.",
  },
  {
    pattern: /kat\s*karşılığı/i,
    description:
      "Arsa sahipleri ile yüklenici firmalar arasındaki görüşme ve şartların şeffaf biçimde ilerletilmesi.",
  },
  {
    pattern: /arsa|arazi/i,
    description:
      "Parsel konumu, ulaşım ve temel imar bilgileri doğrultusunda bölgedeki arazi alternatiflerinin değerlendirilmesi.",
  },
  {
    pattern: /taş\s*ev|köy\s*evi|bağ\s*evi|kır\s*evi/i,
    description:
      "Yapı dokusu, bahçe sınırı ve çevre sakinliği gözetilerek özgün taş ve kırsal konutların değerlendirilmesi.",
  },
  {
    pattern: /yazlık|tatil\s*evi/i,
    description:
      "Konum, cephe ve dönemsel kullanım ihtiyaçlarına uygun yazlık ve tatil konutu seçeneklerinin incelenmesi.",
  },
  {
    pattern: /villa|müstakil/i,
    description:
      "Bahçe alanı, mahremiyet ve çevre olanakları dikkate alınarak müstakil yapıların yerinde görülmesi.",
  },
  {
    pattern: /yatırım\s*danış|gayrimenkul\s*yatır|portföy\s*danış/i,
    description:
      "Bölgedeki güncel arz, konum dinamikleri ve uzun vadeli kullanım seçenekleri üzerine yerel bilgi paylaşımı.",
  },
  {
    pattern: /kentsel\s*dönüşüm/i,
    description:
      "Yenileme sürecindeki bina ve parsellerde maliklerin süreç adımlarını net biçimde takip edebilmesi için destek.",
  },
  {
    pattern: /proje\s*sat|sıfır\s*konut|yeni\s*proje/i,
    description:
      "Yeni konut projelerinde kat planı, cephe ve teslim koşullarının karşılaştırmalı olarak incelenmesi.",
  },
  {
    pattern:
      /piyasa.*(araştır|analiz|değer)|emsal\s*(araştır|analiz)|değerleme|ekspertiz|fiyat\s*analiz/i,
    description:
      "Aynı mahalle ve sokaktaki güncel emsal verileri üzerinden mülkün konumu hakkında ön bilgilendirme.",
  },
  {
    pattern: /tapu|süreç\s*takib|evrak|devir/i,
    description:
      "Alım-satım sırasında gereken belgelerin hazırlanması ve randevu adımlarının düzenli biçimde takibi.",
  },
  {
    pattern: /mülk\s*yönet|kira\s*yönet|kiracı\s*takip/i,
    description:
      "Kiraya verilen taşınmazlarda kontrat yenileme, teslim ve iletişim süreçlerinin düzenli yürütülmesi.",
  },
  {
    pattern: /yabancı|ikamet|vatandaşlık/i,
    description:
      "Yurt dışından alıcılar için yer gösterimi ve resmî başvuru adımlarında gereken belgelerin planlanması.",
  },
  {
    pattern: /kiralama|kiralık/i,
    description:
      "Mülk sahibi ve kiracı adayının beklentilerinin açıkça konuşulması ve yer gösterimlerinin düzenlenmesi.",
  },
  {
    pattern: /satış\s*danış|alım\s*satım|emlak\s*danış|gayrimenkul\s*danış/i,
    description:
      "Alıcı ve satıcı tarafında beklentilerin dinlenmesi, uygun yerlerin gösterilmesi ve sürecin düzenli takibi.",
  },
];

export function resolveGayrimenkulServices(
  services: readonly string[]
): GayrimenkulResolvedService[] {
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

export function buildGayrimenkulCopy(
  specialty: GayrimenkulSpecialty,
  businessName: string,
  city: string,
  hasWhatsapp: boolean
): GayrimenkulCopyPack {
  const contactAction = hasWhatsapp
    ? "WhatsApp’tan yazarak ya da telefonla arayarak"
    : "Telefonla arayarak";

  const ownerSteps: readonly DemoProcessStep[] = [
    {
      title: "Ön görüşme ve temel bilgiler",
      description: `${contactAction} mülkün konumunu, tipini ve satış ya da kiralama beklentinizi kısaca paylaşabilirsiniz.`,
    },
    {
      title: "Yerinde görme ve hazırlık",
      description:
        "Mülk yerinde görülür; tapu, kullanım durumu ve sunum için gereken temel bilgiler birlikte netleştirilir.",
    },
    {
      title: "Gösterim ve süreç takibi",
      description:
        "Uygun adaylarla planlı yer gösterimleri yapılır; anlaşma aşamasında gereken belgeler ve tapu adımları takip edilir.",
    },
  ];

  if (specialty === "arsa") {
    return {
      sectorEyebrow: "Arsa, Tarla & Arazi",
      whatsappMessage: `Merhaba ${businessName}, bölgenizdeki arsa ve arazi seçenekleri hakkında bilgi alabilir miyim?`,
      ownerWhatsappMessage: `Merhaba ${businessName}, arsa veya arazimi satmak için görüşmek istiyorum.`,
      servicesIntro:
        "Parsel yapısı, ulaşım ve bölgesel koşulları yakından bilerek her aşamada açık bilgi paylaşırız.",
      areasIntro: `${city} ve aşağıda yer alan bölgelerdeki arsa, tarla ve parsel hareketlerini yakından takip ediyoruz.`,
      ownerIntro:
        "Arsanızı veya tarlanızı satmayı düşünüyorsanız, görüşme öncesinde birkaç temel bilgiyi hazır tutmak ilk değerlendirmeyi kolaylaştırır.",
      ownerPrepItems: [
        {
          title: "Ada, parsel ve tapu türü",
          detail:
            "Müstakil ya da hisseli tapu durumu ile ilçe, mahalle/köy, ada ve parsel bilgileri ön inceleme için yeterlidir.",
        },
        {
          title: "Yol ve güncel kullanım durumu",
          detail:
            "Kadastro yolu, eğim, mevcut tarım kullanımı veya varsa belediye imar notlarını paylaşmak faydalı olur.",
        },
        {
          title: "Satış beklentiniz ve zamanlama",
          detail:
            "Düşündüğünüz satış koşullarını ve arazinin görülebileceği uygun günleri baştan konuşabilirsiniz.",
        },
      ],
      ownerSteps,
      footerHeading: "Bölgeyi bilen bir danışmanla görüşün.",
      footerBody: hasWhatsapp
        ? "Aradığınız arsayı ya da değerlendirmek istediğiniz araziyi WhatsApp’tan yazabilir veya doğrudan arayabilirsiniz."
        : "Aradığınız arsayı ya da değerlendirmek istediğiniz araziyi görüşmek için doğrudan arayabilirsiniz.",
    };
  }

  if (specialty === "kiralama") {
    return {
      sectorEyebrow: "Kiralama & Gayrimenkul",
      whatsappMessage: `Merhaba ${businessName}, bölgenizdeki güncel kiralık seçenekler hakkında bilgi alabilir miyim?`,
      ownerWhatsappMessage: `Merhaba ${businessName}, mülkümü kiraya vermek veya satmak için görüşmek istiyorum.`,
      servicesIntro:
        "İhtiyaca uygun seçenekleri yerinde görmek ve kiralama sürecini net şartlarla ilerletmek için yanınızdayız.",
      areasIntro: `${city} ve listelenen mahallelerdeki kiralık konut ve iş yeri seçenekleri için yerel bilgi sunuyoruz.`,
      ownerIntro:
        "Dairenizi, iş yerinizi kiraya vermek veya satmak istiyorsanız birkaç temel bilgiyle ilk adımı rahatça atabilirsiniz.",
      ownerPrepItems: [
        {
          title: "Konum, metrekare ve oda düzeni",
          detail:
            "Mahalle, bina katı, ısınma tipi ve varsa balkon, otopark gibi temel özellikler ilk görüşme için yeterlidir.",
        },
        {
          title: "Mevcut durum ve teslim tarihi",
          detail:
            "Mülkün boş olup olmadığı, aidat bilgisi ve ne zaman teslim edilebileceği adayların kararını kolaylaştırır.",
        },
        {
          title: "Gün ışığında birkaç fotoğraf",
          detail:
            "Odaların ve cephenin doğal ışıkta çekilmiş sade fotoğrafları, yerinde görmeden önce net bir fikir verir.",
        },
      ],
      ownerSteps,
      footerHeading: "Kiralık ya da satılık arayışınız için ulaşın.",
      footerBody: hasWhatsapp
        ? "Aradığınız bölge ve özellikleri WhatsApp’tan paylaşabilir ya da doğrudan arayarak bilgi alabilirsiniz."
        : "Aradığınız bölge ve özellikleri paylaşmak için doğrudan arayabilirsiniz.",
    };
  }

  if (specialty === "yazlik") {
    return {
      sectorEyebrow: "Yazlık & Müstakil Yaşam",
      whatsappMessage: `Merhaba ${businessName}, bölgenizdeki yazlık ve müstakil seçenekler hakkında bilgi alabilir miyim?`,
      ownerWhatsappMessage: `Merhaba ${businessName}, yazlık veya müstakil mülkümü satmak / kiraya vermek için görüşmek istiyorum.`,
      servicesIntro:
        "Konum, çevre olanakları ve dört mevsim kullanım detaylarını yerinde değerlendirerek yol alıyoruz.",
      areasIntro: `${city} çevresinde ve aşağıdaki bölgelerde yazlık, villa ve müstakil yaşam seçeneklerini yakından takip ediyoruz.`,
      ownerIntro:
        "Yazlık veya müstakil mülkünüzü satmayı ya da kiraya vermeyi düşünüyorsanız ilk görüşme öncesi şu bilgiler yeterli olur.",
      ownerPrepItems: [
        {
          title: "Tapu ve yapı kullanım bilgisi",
          detail:
            "Arsa payı, kat mülkiyeti ya da yapı kayıt durumu gibi temel belgeler süreci baştan netleştirir.",
        },
        {
          title: "Bahçe, site ve çevre notları",
          detail:
            "Bahçe kullanımı, ortak alanlar, aidat ve altyapı bilgilerini paylaşmak doğru alıcıyla buluşmayı kolaylaştırır.",
        },
        {
          title: "Mülkün fotoğrafları ve uygun günler",
          detail:
            "İç mekân ve bahçenin gün ışığında çekilmiş birkaç görüntüsü ile mülkün görülebileceği zaman aralığı yeterlidir.",
        },
      ],
      ownerSteps,
      footerHeading: "Bölge hakkında sakin bir görüşme yapalım.",
      footerBody: hasWhatsapp
        ? "Aklınızdaki konum ve beklentileri WhatsApp’tan yazabilir ya da doğrudan telefonla ulaşabilirsiniz."
        : "Aklınızdaki konum ve beklentileri paylaşmak için doğrudan telefonla ulaşabilirsiniz.",
    };
  }

  const eyebrow = specialty === "konut" ? "Konut & Gayrimenkul" : "Gayrimenkul Danışmanlığı";
  return {
    sectorEyebrow: eyebrow,
    whatsappMessage: `Merhaba ${businessName}, ${city} ve çevresindeki gayrimenkul seçenekleri hakkında bilgi alabilir miyim?`,
    ownerWhatsappMessage: `Merhaba ${businessName}, mülkümü satmak veya kiraya vermek için görüşmek istiyorum.`,
    servicesIntro:
      "Alım, satım veya kiralama kararlarında bölgeyi yakından tanıyarak sade ve şeffaf bir süreç yürütürüz.",
    areasIntro: `${city} ve aşağıda listelenen bölgelerde yerel piyasa koşullarını ve sokak düzeyinde dinamikleri yakından takip ediyoruz.`,
    ownerIntro:
      "Mülkünüzü satmak ya da kiraya vermek istiyorsanız, ilk görüşme öncesinde aşağıdaki temel bilgileri hazır bulundurmak süreci kolaylaştırır.",
    ownerPrepItems: [
      {
        title: "Tapu ve temel mülk bilgileri",
        detail:
          "Taşınmazın konumu, yaklaşık metrekaresi, oda sayısı ve tapu niteliği ilk değerlendirme için yeterlidir.",
      },
      {
        title: "Güncel kullanım ve gider notları",
        detail:
          "Mülkün boş veya kiracılı durumu, varsa iskan, aidat ve önemli bakım bilgileri süreci baştan netleştirir.",
      },
      {
        title: "Gün ışığında birkaç fotoğraf ve beklentiniz",
        detail:
          "Doğal ışıkta çekilmiş birkaç sade fotoğraf ile satış ya da kiralama koşullarınızı paylaşabilirsiniz.",
      },
    ],
    ownerSteps,
    footerHeading: "Bölgeyi bilen bir danışmanla konuşun.",
    footerBody: hasWhatsapp
      ? "Aradığınız mülkü, aklınızdaki soruları ya da değerlendirmek istediğiniz taşınmazı WhatsApp’tan yazabilir veya doğrudan arayabilirsiniz."
      : "Aradığınız mülkü, aklınızdaki soruları ya da değerlendirmek istediğiniz taşınmazı görüşmek için doğrudan arayabilirsiniz.",
  };
}
