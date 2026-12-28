import React from "react";
import { DemoProcessSteps, type DemoProcessStep } from "../shared/demo-process-steps";
import styles from "./dis.module.css";

function buildExamSteps(hasWhatsapp: boolean): readonly DemoProcessStep[] {
  return [
    {
      title: "Önce şikâyetiniz dinlenir",
      description: hasWhatsapp
        ? "WhatsApp veya telefonla uygun saati seçersiniz. Kliniğe geldiğinizde işleme geçmeden önce ağrınız, hassasiyetiniz ya da beklentiniz sakin biçimde konuşulur."
        : "Telefonla uygun saati seçersiniz. Kliniğe geldiğinizde işleme geçmeden önce ağrınız, hassasiyetiniz ya da beklentiniz sakin biçimde konuşulur.",
    },
    {
      title: "Genel ağız ve diş muayenesi",
      description:
        "Dişler, diş etleri ve mevcut dolgular gözden geçirilir. Daha net değerlendirme gerekiyorsa röntgen gibi görüntüleme seçenekleri hakkında bilgi verilir.",
    },
    {
      title: "Seçeneklerin açıkça paylaşılması",
      description:
        "Tespit edilen durum ve olası tedavi adımları sade bir dille anlatılır. Hangi adıma ne zaman başlayacağınıza soruları yanıtladıktan sonra karar verirsiniz.",
    },
  ];
}

const CALM_POINTS = [
  {
    title: "Yalnızca muayene ile başlayın",
    detail:
      "İlk ziyarette hemen işlem yaptırmak zorunda hissetmeyin; tanışmak ve durumu öğrenmek tek başına iyi bir adımdır.",
  },
  {
    title: "Çekincelerinizi baştan söyleyin",
    detail:
      "Seslerden, iğneden ya da koltuktan tedirgin oluyorsanız bunu ilk dakikalarda paylaşmak iletişimi kolaylaştırır.",
  },
  {
    title: "Kendi hızınızda ilerleyin",
    detail:
      "Her aşama öncesinde kısa bilgi istemek, soru sormak veya küçük bir mola talep etmek her zaman doğaldır.",
  },
] as const;

export function DisFirstExam({
  hasWhatsapp = true,
  surface = "porcelain",
}: {
  hasWhatsapp?: boolean;
  surface?: "white" | "porcelain";
}) {
  const steps = buildExamSteps(hasWhatsapp);
  const calmCardSurface = surface === "white" ? "bg-[var(--dk-glaze)]" : "bg-white";

  return (
    <section
      id="ilk-muayene"
      aria-labelledby="dk-first-exam-heading"
      className={surface === "white" ? "bg-white" : "bg-[var(--dk-band)]"}
    >
      <div className={styles.band}>
        <div className="mb-9 max-w-[58ch] lg:mb-11">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--demo-ink)]">
            İlk Muayene
          </p>
          <h2 id="dk-first-exam-heading" className="mt-2.5">
            İlk muayene genel olarak nasıl ilerler?
          </h2>
          <p className="mt-3.5 text-[15.5px] leading-[1.68] text-[#425560]">
            Ne ile karşılaşacağınızı önceden bilmek koltuğa otururken duyulan gerginliği azaltır.
            Genel olarak üç sade adımda ilerlenir.
          </p>
        </div>

        <DemoProcessSteps steps={steps} />

        <div
          className={`mt-10 rounded-[2rem] border border-[var(--dk-glaze-border)] p-6 sm:p-8 lg:mt-12 ${calmCardSurface}`}
        >
          <div className="flex flex-wrap items-center gap-3">
            <svg
              aria-hidden="true"
              viewBox="0 0 36 16"
              fill="none"
              className="h-3.5 w-8 shrink-0 text-[var(--dk-lively)]"
            >
              <path
                d="M3 4 C10 14, 26 14, 33 4"
                stroke="currentColor"
                strokeWidth="3.2"
                strokeLinecap="round"
              />
            </svg>
            <h3 className="text-[1.15rem] font-bold tracking-[-0.02em] text-[#0b1922] sm:text-[1.24rem]">
              Diş hekimi randevusundan çekiniyor musunuz?
            </h3>
          </div>

          <p className="mt-3 max-w-[68ch] text-[15px] leading-[1.68] text-[#3d505b]">
            Diş koltuğuna oturmadan önce tedirgin hissetmek pek çok insanın yaşadığı doğal bir
            duygudur. Uzun süredir ertelediyseniz de önemli olan yalnızca rahat hissettiğiniz küçük
            bir adımla başlamaktır.
          </p>

          <ul className="mt-6 grid gap-5 border-t border-[#102029]/10 pt-5 md:grid-cols-3 md:gap-7">
            {CALM_POINTS.map((point) => (
              <li key={point.title}>
                <h4 className="text-[15px] font-bold text-[#0b1922]">{point.title}</h4>
                <p className="mt-1.5 text-[14px] leading-[1.62] text-[#425560]">{point.detail}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
