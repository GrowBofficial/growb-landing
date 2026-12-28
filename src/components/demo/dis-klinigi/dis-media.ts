export type DisSpecialtyKind = "general" | "aesthetic" | "pediatric";

export interface DisHeroPhoto {
  kind: DisSpecialtyKind;
  src: string;
  alt: string;
}

const AESTHETIC_HERO_REGEX =
  /beyazlatma|bleaching|zirkonyum|lamina|yaprak\s*porselen|veneer|e-?max|gülüş\s*tasar|bonding|pembe\s*estetik|estetik\s*diş|şeffaf\s*plak/i;

const PEDIATRIC_HERO_REGEX =
  /çocuk\s*diş|pedodonti|süt\s*dişi|yer\s*tutucu|çocuk\s*ortodonti|bebek\s*diş/i;

const GENERAL_CARE_REGEX =
  /muayene|kanal|dolgu|diş\s*taşı|çekim|implant|protez|diş\s*eti|yirmilik|20['’]?lik|cerrahi|çürük/i;

export const DIS_HERO_PHOTOS: Record<DisSpecialtyKind, DisHeroPhoto> = {
  general: {
    kind: "general",
    src: "/demo/dis-klinigi/klinik-aydinlik.webp",
    alt: "Gün ışığı alan ferah, temiz beyaz modern diş kliniği muayene odası",
  },
  aesthetic: {
    kind: "aesthetic",
    src: "/demo/dis-klinigi/estetik-gulus-oda.webp",
    alt: "Doğal ışık alan sade ve aydınlık diş hekimliği görüşme ve planlama odası",
  },
  pediatric: {
    kind: "pediatric",
    src: "/demo/dis-klinigi/cocuk-dostu-alan.webp",
    alt: "Yumuşak yuvarlak hatlı, gün ışığı alan çocuk dostu klinik bekleme köşesi",
  },
};

export const DIS_LOUNGE_PHOTO = {
  src: "/demo/dis-klinigi/bekleme-ferah.webp",
  alt: "Yumuşak kavisli beyaz karşılama bankosu ve gün ışığı alan ferah klinik bekleme alanı",
} as const;

/**
 * Selects a matching dental interior photo based on the clinic's treatment mix.
 * Multi-discipline general clinics receive the bright modern treatment room;
 * clearly aesthetic-focused or pediatric-focused practices receive their tailored scene.
 */
export function selectDisHeroPhoto(services: readonly string[]): DisHeroPhoto {
  let aestheticScore = 0;
  let pediatricScore = 0;
  let generalScore = 0;

  for (const raw of services) {
    const text = raw.toLocaleLowerCase("tr-TR");
    if (PEDIATRIC_HERO_REGEX.test(text)) pediatricScore++;
    if (AESTHETIC_HERO_REGEX.test(text)) aestheticScore++;
    if (GENERAL_CARE_REGEX.test(text)) generalScore++;
  }

  if (pediatricScore > 0 && pediatricScore >= generalScore && pediatricScore > aestheticScore) {
    return DIS_HERO_PHOTOS.pediatric;
  }

  if (aestheticScore > 0 && aestheticScore > generalScore && aestheticScore >= pediatricScore) {
    return DIS_HERO_PHOTOS.aesthetic;
  }

  return DIS_HERO_PHOTOS.general;
}
