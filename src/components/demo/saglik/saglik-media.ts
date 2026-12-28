import {
  Activity,
  Apple,
  Baby,
  Brain,
  HeartHandshake,
  Leaf,
  MessageSquareHeart,
  ShieldPlus,
  Sparkles,
  Stethoscope,
  Users,
} from "lucide-react";

export type SaglikSpecialtyKind = "physio" | "psychology" | "nutrition" | "general";

export interface SaglikHeroPhoto {
  kind: SaglikSpecialtyKind;
  src: string;
  alt: string;
}

const PHYSIO_REGEX =
  /fizyo|manuel|rehabilit|pilates|bobath|ortoped|skolyoz|omurga|eklem|kinezyo|egzersiz|fıtık|fıtığ|ağrı|lenfödem|nörolojik|kas|postür|duruş/i;

const PSYCHOLOGY_REGEX =
  /psikolo|psikoterap|bireysel terapi|çift terapi|evlilik|aile danışman|oyun terapi|ergen|emdr|bdt|bilişsel|kaygı|stres|depresyon/i;

const NUTRITION_REGEX =
  /diyet|beslenme|kilo yönetimi|kilo verme|kilo alma|metabolizma|sporcu beslen|gebelik beslen|emzirme beslen|bariatrik|eliminasyon|bağırsak|obezite/i;

const GENERAL_CLINIC_REGEX =
  /genel sağlık|genel muayene|genel kontrol|kan tahlil|tetkik|pansuman|enjeksiyon|tansiyon|şeker izlem|aile sağlığ|koruyucu takip|kronik|check-?up|raporlama/i;

export function selectSaglikHeroPhoto(services: readonly string[]): SaglikHeroPhoto {
  let physioScore = 0;
  let psychologyScore = 0;
  let nutritionScore = 0;
  let generalScore = 0;

  for (const raw of services) {
    const text = raw.toLocaleLowerCase("tr-TR");
    if (PHYSIO_REGEX.test(text)) physioScore++;
    if (PSYCHOLOGY_REGEX.test(text)) psychologyScore++;
    if (NUTRITION_REGEX.test(text)) nutritionScore++;
    if (GENERAL_CLINIC_REGEX.test(text)) generalScore++;
  }

  const maxSpecialty = Math.max(physioScore, psychologyScore, nutritionScore);
  const topKinds = [
    physioScore === maxSpecialty && physioScore > 0 ? "physio" : null,
    psychologyScore === maxSpecialty && psychologyScore > 0 ? "psychology" : null,
    nutritionScore === maxSpecialty && nutritionScore > 0 ? "nutrition" : null,
  ].filter(Boolean);

  if (topKinds.length === 1 && maxSpecialty >= generalScore) {
    if (topKinds[0] === "physio") {
      return {
        kind: "physio",
        src: "/demo/saglik/fizyoterapi-alan.webp",
        alt: "Doğal gün ışığı alan düzenli ve sakin fizyoterapi ve hareket stüdyosu",
      };
    }
    if (topKinds[0] === "psychology") {
      return {
        kind: "psychology",
        src: "/demo/saglik/danismanlik-oda.webp",
        alt: "Doğal ışık alan sakin ve özenli görüşme odası",
      };
    }
    if (topKinds[0] === "nutrition") {
      return {
        kind: "nutrition",
        src: "/demo/saglik/beslenme-masa.webp",
        alt: "Gün ışığı alan sade ve düzenli beslenme danışmanlığı masası",
      };
    }
  }

  return {
    kind: "general",
    src: "/demo/saglik/klinik-genel.webp",
    alt: "Doğal ışık alan düzenli ve sakin klinik görüşme odası",
  };
}

export const SAGLIK_LOUNGE_PHOTO = {
  src: "/demo/saglik/bekleme-alani.webp",
  alt: "Gün ışığı alan sakin klinik bekleme alanı",
} as const;

export function saglikServiceIcon(service: string) {
  const name = service.toLocaleLowerCase("tr-TR");
  if (/diyet|beslenme|kilo|metabolizma|bağırsak/.test(name)) return Apple;
  if (/pediatri|bebek|çocuk|oyun terapi/.test(name)) return Baby;
  if (/çift|aile|evlilik/.test(name)) return Users;
  if (/psikolo|psikoterap|emdr|bdt|bilişsel|kaygı|stres/.test(name)) return Brain;
  if (/pilates|postür|duruş|egzersiz|skolyoz/.test(name)) return Leaf;
  if (/fizyo|manuel|rehabilit|bobath|ortoped|omurga|eklem|ağrı|kas/.test(name)) return Activity;
  if (/cilt|dermato|bakım|estetik/.test(name)) return Sparkles;
  if (/muayene|tahlil|kontrol|klinik|genel|pansuman|enjeksiyon/.test(name)) return Stethoscope;
  if (/danışman|bireysel terapi|görüşme/.test(name)) return MessageSquareHeart;
  if (/koruyucu|takip|destek/.test(name)) return HeartHandshake;
  return ShieldPlus;
}

/**
 * Calm, factual, non-promising general descriptions for healthcare services.
 * Never promises healing or outcomes, never invents titles, prices, or durations.
 */
export function saglikServiceDescription(service: string): string {
  const name = service.toLocaleLowerCase("tr-TR");

  if (/diyet|beslenme|kilo|metabolizma|bariatrik|bağırsak/.test(name)) {
    return "Günlük düzeniniz, alışkanlıklarınız ve beklentileriniz dinlenerek size uygun beslenme yaklaşımı konuşulur.";
  }
  if (/pediatri|bebek|çocuk|oyun terapi/.test(name)) {
    return "Yaş ve gelişim dönemine uygun değerlendirme süreci aile ile birlikte sakin ve anlaşılır biçimde planlanır.";
  }
  if (/çift|aile|evlilik/.test(name)) {
    return "İlişki ve iletişim dinamikleri sakin bir ortamda ele alınır, sonraki görüşme adımları birlikte konuşulur.";
  }
  if (/psikolo|psikoterap|bireysel terapi|ergen|emdr|bdt|bilişsel|kaygı|stres/.test(name)) {
    return "Gizlilik esasına dayalı görüşmelerde yaşadığınız süreç dinlenir, uygun ilerleme planı birlikte değerlendirilir.";
  }
  if (/pilates|postür|duruş|skolyoz|egzersiz/.test(name)) {
    return "Duruş ve hareket alışkanlıklarınız değerlendirilir, günlük yaşamınıza uyumlu çalışma planı birlikte şekillendirilir.";
  }
  if (
    /fizyo|manuel|rehabilit|bobath|ortoped|omurga|eklem|fıtık|fıtığ|ağrı|lenfödem|nörolojik/.test(
      name
    )
  ) {
    return "Şikâyetiniz ve hareket ihtiyaçlarınız ilk görüşmede dinlenir, kişiye uygun değerlendirme ve takip planı konuşulur.";
  }
  if (/muayene|kontrol|tahlil|pansuman|enjeksiyon/.test(name)) {
    return "Ön bilgi ve başvuru nedeniniz doğrultusunda değerlendirme ve sonraki adımlar düzenli biçimde planlanır.";
  }
  return "Başvuru nedeniniz ve sorularınız ilk görüşmede dinlenir, ihtiyacınıza uygun sonraki adımlar birlikte netleştirilir.";
}
