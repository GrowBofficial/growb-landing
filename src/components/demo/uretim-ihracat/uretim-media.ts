import type { DemoLang } from "./standards-reference";

export type UretimPlateCategory = "food" | "metal" | "furniture_textile" | "general";

export interface UretimSpecimenPlate {
  category: UretimPlateCategory;
  src: string;
  codeTr: string;
  codeEn: string;
  altTr: string;
  altEn: string;
  captionTr: string;
  captionEn: string;
}

const PLATES: Record<UretimPlateCategory, UretimSpecimenPlate> = {
  food: {
    category: "food",
    src: "/demo/uretim-ihracat/gida-tarim.webp",
    codeTr: "PL-01 / GIDA & TARIM",
    codeEn: "PL-01 / FOOD & AGRI",
    altTr: "Açık gri zemin üzerinde cam numune kaplarında tahıl, fındık ve bitkisel yağ örnekleri",
    altEn:
      "Unlabelled glass sample jars and ceramic dishes of grains, hazelnuts, and plant oil on a cool grey table",
    captionTr: "NUMUNE GÖRSELİ · GIDA VE TARIM ÜRÜNLERİ",
    captionEn: "MATERIAL SPECIMEN · FOOD & AGRICULTURAL GOODS",
  },
  metal: {
    category: "metal",
    src: "/demo/uretim-ihracat/metal-makine.webp",
    codeTr: "PL-02 / METAL & MAKİNE",
    codeEn: "PL-02 / METAL & MACHINERY",
    altTr:
      "Açık gri teknik yüzey üzerinde paralel dizilmiş fırçalanmış paslanmaz çelik boru ve işlenmiş alüminyum parçalar",
    altEn:
      "Brushed stainless steel tubes and machined aluminum plates arranged in parallel on a cool grey drafting surface",
    captionTr: "NUMUNE GÖRSELİ · METAL İŞLEME VE ENDÜSTRİYEL PARÇALAR",
    captionEn: "MATERIAL SPECIMEN · PRECISION METAL & INDUSTRIAL PARTS",
  },
  furniture_textile: {
    category: "furniture_textile",
    src: "/demo/uretim-ihracat/mobilya-tekstil.webp",
    codeTr: "PL-03 / AHŞAP & TEKSTİL",
    codeEn: "PL-03 / TIMBER & TEXTILES",
    altTr:
      "Açık gri zemin üzerinde paralel dizilmiş dişbudak ahşap çıtalar, fırçalanmış çelik bağlantı parçaları ve katlanmış keten kumaş örnekleri",
    altEn:
      "Pale natural ash wood slats, brushed steel joinery brackets, and folded neutral linen swatches arranged on a cool grey studio surface",
    captionTr: "NUMUNE GÖRSELİ · AHŞAP, MOBİLYA VE TEKSTİL",
    captionEn: "MATERIAL SPECIMEN · TIMBER, FURNITURE & TEXTILES",
  },
  general: {
    category: "general",
    src: "/demo/uretim-ihracat/genel-mimari.webp",
    codeTr: "PL-00 / GENEL ÜRETİM",
    codeEn: "PL-00 / GENERAL INDUSTRY",
    altTr: "Doğal gün ışığı alan açık gri ve beyaz modüler mimari üretim holü",
    altEn:
      "Bright cool daylight across crisp white and pale-grey structural louvers in a minimalist modern hall",
    captionTr: "MİMARİ GÖRSEL · ENDÜSTRİYEL ÜRETİM ALANI",
    captionEn: "ARCHITECTURAL PLATE · NEUTRAL INDUSTRIAL HALL",
  },
};

const FOOD_KEYWORDS =
  /gıda|gida|zeytin|yağ|yag|bakliyat|kuruyemiş|kuruyemis|fındık|findik|fıstık|fistik|un|makarna|bulgur|baharat|bal|reçel|recel|salça|salca|konserve|meyve|sebze|süt|sut|peynir|çikolata|cikolata|bisküvi|biskuvi|içecek|icecek|tahıl|tahil|tarım|tarim|şeker|seker|helva|tahin|pekmez|kahve|çay|cay|lokum|food|olive|grain|nut|spice|dairy/i;

const METAL_KEYWORDS =
  /metal|çelik|celik|paslanmaz|alüminyum|aluminyum|cnc|torna|freze|lazer|döküm|dokum|sac|boru|profil|vana|pompa|makine|makina|kalıp|kalip|flanş|flans|civata|vida|mil|dişli|disli|hidrolik|pnömatik|pnomatik|otomotiv|yedek parça|yedek parca|kaynak|tank|konveyör|konveyor|steel|aluminum|machin|valve|pump|flange|bracket/i;

const FURNITURE_TEXTILE_KEYWORDS =
  /mobilya|koltuk|sandalye|masa|dolap|ahşap|ahsap|mdf|sunta|parke|kapı|kapi|mutfak|yatak|tekstil|kumaş|kumas|iplik|havlu|nevresim|perde|halı|hali|giyim|konfeksiyon|triko|denim|deri|furniture|wood|textile|fabric|linen|apparel/i;

export function selectUretimSpecimenPlate(
  products: readonly string[],
  capabilities: readonly string[] = []
): UretimSpecimenPlate {
  const corpus = [...products, ...capabilities].join(" ");
  let foodScore = 0;
  let metalScore = 0;
  let furnScore = 0;

  for (const item of [...products, ...capabilities]) {
    if (FOOD_KEYWORDS.test(item)) foodScore += 1;
    if (METAL_KEYWORDS.test(item)) metalScore += 1;
    if (FURNITURE_TEXTILE_KEYWORDS.test(item)) furnScore += 1;
  }

  if (foodScore > metalScore && foodScore > furnScore && foodScore > 0) {
    return PLATES.food;
  }
  if (metalScore > foodScore && metalScore > furnScore && metalScore > 0) {
    return PLATES.metal;
  }
  if (furnScore > 0 && furnScore >= foodScore && furnScore >= metalScore) {
    return PLATES.furniture_textile;
  }
  if (FOOD_KEYWORDS.test(corpus)) return PLATES.food;
  if (METAL_KEYWORDS.test(corpus)) return PLATES.metal;
  return PLATES.general;
}

export function getPlateText(plate: UretimSpecimenPlate, lang: DemoLang) {
  return {
    alt: lang === "en" ? plate.altEn : plate.altTr,
    caption: lang === "en" ? plate.captionEn : plate.captionTr,
    code: lang === "en" ? plate.codeEn : plate.codeTr,
  };
}
