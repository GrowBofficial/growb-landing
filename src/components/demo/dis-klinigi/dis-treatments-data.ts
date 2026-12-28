export type DisTreatmentGroupKey = "bakim" | "estetik" | "cerrahi" | "cocuk" | "diger";

export interface DisResolvedTreatment {
  name: string;
  description?: string;
  group: DisTreatmentGroupKey;
}

export interface DisTreatmentGroup {
  key: DisTreatmentGroupKey;
  id: string;
  label: string;
  shortLabel: string;
  items: DisResolvedTreatment[];
}

export interface DisTreatmentLayout {
  isGrouped: boolean;
  groups: DisTreatmentGroup[];
  flatItems: DisResolvedTreatment[];
}

const GROUP_META: Record<DisTreatmentGroupKey, { id: string; label: string; shortLabel: string }> =
  {
    bakim: {
      id: "tedavi-bakim",
      label: "Koruyucu ve Genel Bakım",
      shortLabel: "Bakım",
    },
    estetik: {
      id: "tedavi-estetik",
      label: "Estetik ve Gülüş",
      shortLabel: "Estetik",
    },
    cerrahi: {
      id: "tedavi-cerrahi",
      label: "Cerrahi, İmplant ve Protez",
      shortLabel: "Cerrahi & İmplant",
    },
    cocuk: {
      id: "tedavi-cocuk",
      label: "Çocuk Diş Hekimliği",
      shortLabel: "Çocuk",
    },
    diger: {
      id: "tedavi-diger",
      label: "Diğer Uygulamalar",
      shortLabel: "Diğer",
    },
  };

const GROUP_ORDER: readonly DisTreatmentGroupKey[] = [
  "bakim",
  "estetik",
  "cerrahi",
  "cocuk",
  "diger",
];

/**
 * Classifies a treatment name into a natural dental group when its wording clearly fits.
 * Pediatric is checked first so "Çocuk Diş Muayenesi" or "Süt Dişi Dolgusu" stays under Çocuk.
 */
export function classifyDisTreatment(name: string): DisTreatmentGroupKey {
  const n = name.toLocaleLowerCase("tr-TR");

  if (/çocuk|pedodonti|süt\s*diş|yer\s*tutucu|fissür\s*örtücü|flor\s*uygula|bebek\s*diş/.test(n)) {
    return "cocuk";
  }

  if (
    /implant|all[\s-]*on|20['’]?lik|yirmilik|gömülü|diş\s*çekim|çekimi|cerrahi|sinüs\s*lift|kemik\s*greft|kemik\s*toz|kist|apikal|protez|köprü/.test(
      n
    )
  ) {
    return "cerrahi";
  }

  if (
    /beyazlat|bleaching|zirkonyum|lamina|yaprak\s*porselen|veneer|e-?max|gülüş\s*tasar|bonding|pembe\s*estetik|estetik\s*diş|estetik\s*dolgu|ortodonti|şeffaf\s*plak|diş\s*teli|tel\s*tedavi|porselen\s*kaplama|kuron/.test(
      n
    )
  ) {
    return "estetik";
  }

  if (
    /muayene|kontrol|diş\s*taşı|detertraj|polisaj|dolgu|çürük|kanal|endodonti|diş\s*eti|küretaj|periodont|gece\s*plağ|bruksizm|diş\s*sıkma|eklem|tme|röntgen|panoramik|tomografi|hassasiyet|ağız\s*kokusu|koruyucu|diş\s*temiz/.test(
      n
    )
  ) {
    return "bakim";
  }

  return "diger";
}

/**
 * Calm, factual, non-promising descriptions for common dental treatments.
 * Strict invariant: NO TWO TREATMENTS in the same list ever get the same description.
 * Never promises painlessness, lasting outcomes, brands, prices, or specialist titles.
 */
const TREATMENT_DESCRIPTION_RULES: ReadonlyArray<{ pattern: RegExp; description: string }> = [
  {
    pattern: /çocuk.*muayene|pedodonti/i,
    description:
      "Çocukların diş gelişimi ve ağız alışkanlıkları yaşlarına uygun, sakin bir iletişimle değerlendirilir.",
  },
  {
    pattern: /süt\s*diş/i,
    description:
      "Alttan gelecek daimi dişlerin yerini korumak için süt dişlerinin durumu muayenede değerlendirilir.",
  },
  {
    pattern: /yer\s*tutucu/i,
    description:
      "Erken kaybedilen süt dişlerinin boşluğunu korumaya yönelik seçenekler muayene sonrası konuşulur.",
  },
  {
    pattern: /fissür\s*örtücü/i,
    description:
      "Azı dişlerinin derin oluklarını korumaya yönelik koruyucu uygulama uygunluk kontrolüyle planlanır.",
  },
  {
    pattern: /flor/i,
    description:
      "Mine yüzeyini destekleyen koruyucu uygulama, yaş ve çürük riski değerlendirmesine göre planlanır.",
  },
  {
    pattern: /kanal|endodonti/i,
    description:
      "Dişin iç dokusunu etkileyen ağrı veya enfeksiyonlarda dişi ağızda tutmaya yönelik adımlar değerlendirilir.",
  },
  {
    pattern: /diş\s*taşı|detertraj|polisaj|diş\s*temiz/i,
    description:
      "Diş yüzeyi ve diş eti hattındaki plak ile taş birikimlerinin temizlenmesi ve günlük bakım önerileri ele alınır.",
  },
  {
    pattern: /diş\s*eti|küretaj|periodont/i,
    description:
      "Kanama, çekilme veya hassasiyet gibi diş eti bulguları incelenerek düzenli bakım ve tedavi adımları konuşulur.",
  },
  {
    pattern: /estetik\s*dolgu|bonding/i,
    description:
      "Küçük kırık, aralık veya renk farklılıklarında dişin doğal formuna uyumlu kompozit düzenlemeler değerlendirilir.",
  },
  {
    pattern: /dolgu|çürük/i,
    description:
      "Çürük ya da madde kaybı görülen dişin temizlenmesi ve ağız yapısına uygun biçimde onarılması planlanır.",
  },
  {
    pattern: /gece\s*plağ|bruksizm|diş\s*sıkma/i,
    description:
      "Uyku sırasında diş sıkma veya gıcırdatmaya bağlı aşınmaları azaltmaya yönelik ölçü ve plak seçenekleri konuşulur.",
  },
  {
    pattern: /eklem|tme|çene\s*eklemi/i,
    description:
      "Çene açıp kapamada ses, gerginlik veya yorgunluk şikâyetleri muayenede ayrıntılı biçimde değerlendirilir.",
  },
  {
    pattern: /panoramik|röntgen|tomografi|görüntüleme/i,
    description:
      "Kök yapısı, kemik düzeyi ve gömülü dişlerin net görülmesi için gereken görüntüleme seçenekleri belirlenir.",
  },
  {
    pattern: /hassasiyet/i,
    description:
      "Sıcak, soğuk veya tatlı yiyeceklerde oluşan sızlamanın nedeni araştırılarak koruyucu seçenekler konuşulur.",
  },
  {
    pattern: /ağız\s*kokusu/i,
    description:
      "Diş, diş eti veya ağız içi kaynaklı nedenler muayenede incelenerek düzenli bakım planı oluşturulur.",
  },
  {
    pattern: /muayene|genel\s*kontrol/i,
    description:
      "Dişlerin, diş etlerinin ve mevcut dolguların genel durumu incelenir; öncelikli adımlar sade dille paylaşılır.",
  },
  {
    pattern: /beyazlat|bleaching/i,
    description:
      "Diş minesinin mevcut tonu ve hassasiyet durumu kontrol edildikten sonra uygun renk açma yöntemi konuşulur.",
  },
  {
    pattern: /zirkonyum/i,
    description:
      "Diş formu ve renk uyumu göz önünde bulundurularak zirkonyum destekli kaplama seçenekleri değerlendirilir.",
  },
  {
    pattern: /lamina|yaprak\s*porselen|veneer/i,
    description:
      "Ön dişlerin biçim ve renk uyumunu düzenlemeye yönelik ince porselen seçenekleri muayenede ele alınır.",
  },
  {
    pattern: /e-?max|tam\s*seramik/i,
    description:
      "Işık geçirgenliği yüksek seramik kaplama alternatifleri diş yapısının uygunluğuna göre konuşulur.",
  },
  {
    pattern: /gülüş\s*tasar/i,
    description:
      "Yüz oranları, diş dizilimi ve beklentileriniz dinlenerek olası estetik adımlar sırayla planlanır.",
  },
  {
    pattern: /pembe\s*estetik|diş\s*eti\s*estet/i,
    description:
      "Diş eti seviyesindeki asimetriler muayenede değerlendirilerek diş formuyla uyumlu seçenekler konuşulur.",
  },
  {
    pattern: /şeffaf\s*plak/i,
    description:
      "Çıkarılabilir şeffaf plaklarla diş dizilimini düzeltmeye uygunluk muayene ve ölçü aşamasında değerlendirilir.",
  },
  {
    pattern: /ortodonti|diş\s*teli|tel\s*tedavi/i,
    description:
      "Diş dizilimi ve çene kapanışı incelenerek yaşa ve ihtiyaca uygun ortodontik seçenekler paylaşılır.",
  },
  {
    pattern: /porselen\s*kaplama|kuron/i,
    description:
      "Madde kaybı yüksek dişleri desteklemek için ölçü ve malzeme seçenekleri muayene sonrası netleştirilir.",
  },
  {
    pattern: /all[\s-]*on/i,
    description:
      "Çoklu diş eksikliklerinde kemik yapısı incelenerek implant destekli sabit protez alternatifleri değerlendirilir.",
  },
  {
    pattern: /implant/i,
    description:
      "Eksik diş bölgesindeki kemik hacmi ve genel sağlık durumu değerlendirilerek uygun implant planı konuşulur.",
  },
  {
    pattern: /20['’]?lik|yirmilik|gömülü/i,
    description:
      "Gömülü veya yarı sürmüş dişin konumu görüntüleme ile incelenerek en uygun çekim yaklaşımı belirlenir.",
  },
  {
    pattern: /sinüs\s*lift/i,
    description:
      "Üst çenede kemik yüksekliğinin yetersiz olduğu durumlarda cerrahi hazırlık seçenekleri değerlendirilir.",
  },
  {
    pattern: /kemik\s*greft|kemik\s*toz/i,
    description:
      "İmplant veya protez öncesi çene kemiği desteğini artırmaya yönelik işlemler görüntüleme sonrası konuşulur.",
  },
  {
    pattern: /kist|apikal/i,
    description:
      "Kök ucu veya çene kemiğindeki lezyonların değerlendirilmesi ve cerrahi seçenekleri muayenede planlanır.",
  },
  {
    pattern: /diş\s*çekim|çekimi/i,
    description:
      "Kurtarılamayan dişin çevredeki dokulara özen gösterilerek alınması ve iyileşme dönemi bakımı anlatılır.",
  },
  {
    pattern: /protez|köprü/i,
    description:
      "Eksik dişlerin çiğneme ve konuşma işlevini desteklemek için sabit veya hareketli protez seçenekleri konuşulur.",
  },
];

/**
 * Resolves treatments into strictly unique descriptions (omitting description when
 * nothing distinct fits or a rule was already used) and groups them naturally
 * when the list has >= 4 items spanning at least 2 natural dental categories.
 */
export function resolveDisTreatments(services: readonly string[]): DisTreatmentLayout {
  const usedDescriptions = new Set<string>();

  const flatItems: DisResolvedTreatment[] = services.map((service) => {
    const normalized = service.toLocaleLowerCase("tr-TR");
    const group = classifyDisTreatment(service);

    for (const rule of TREATMENT_DESCRIPTION_RULES) {
      if (rule.pattern.test(normalized)) {
        if (usedDescriptions.has(rule.description)) {
          return { name: service, group };
        }
        usedDescriptions.add(rule.description);
        return { name: service, description: rule.description, group };
      }
    }

    return { name: service, group };
  });

  const bucket = new Map<DisTreatmentGroupKey, DisResolvedTreatment[]>();
  for (const key of GROUP_ORDER) {
    bucket.set(key, []);
  }
  for (const item of flatItems) {
    bucket.get(item.group)?.push(item);
  }

  const naturalPopulatedCount = (["bakim", "estetik", "cerrahi", "cocuk"] as const).filter(
    (key) => (bucket.get(key)?.length ?? 0) > 0
  ).length;

  const isGrouped = flatItems.length >= 4 && naturalPopulatedCount >= 2;

  const groups: DisTreatmentGroup[] = GROUP_ORDER.map((key) => ({
    key,
    ...GROUP_META[key],
    items: bucket.get(key) ?? [],
  })).filter((g) => g.items.length > 0);

  return { isGrouped, groups, flatItems };
}
