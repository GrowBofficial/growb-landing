import React from "react";
import { DemoProcessSteps, type DemoProcessStep } from "../shared/demo-process-steps";
import styles from "./saglik.module.css";

function buildFirstVisitSteps(hasWhatsapp: boolean): readonly DemoProcessStep[] {
  return [
    {
      title: "Uygun gün ve saati konuşma",
      description: hasWhatsapp
        ? "WhatsApp veya telefon üzerinden ulaşarak görüşmek istediğiniz konuyu kısaca paylaşır, müsait randevu saatlerini öğrenirsiniz."
        : "Telefonla ulaşarak görüşmek istediğiniz konuyu kısaca paylaşır, müsait randevu saatlerini öğrenirsiniz.",
    },
    {
      title: "İlk değerlendirme görüşmesi",
      description:
        "Başvuru nedeniniz, şikâyetleriniz ve günlük alışkanlıklarınız sakin bir ortamda dinlenir; aklınızdaki sorular yanıtlanır.",
    },
    {
      title: "Sonraki adımların planlanması",
      description:
        "Değerlendirme sonunda ihtiyacınıza uygun görüşme düzeni ve takip adımları sizinle birlikte netleştirilir.",
    },
  ];
}

const VISIT_NOTES = [
  {
    title: "Varsa eski not ve raporlar",
    detail:
      "Daha önce yapılmış tetkik, epikriz veya düzenli kullandığınız ilaçların listesini yanınızda bulundurmak ilk görüşmeyi kolaylaştırır.",
  },
  {
    title: "Aklınızdaki soruları not edin",
    detail:
      "Görüşme heyecanıyla unutulabilecek soruları önceden kısa maddeler hâlinde yazmak zamanı verimli kullanmanıza yardımcı olur.",
  },
  {
    title: "Rahat ve telaşsız gelin",
    detail:
      "Randevu saatinden birkaç dakika önce gelmek ve ihtiyacınıza uygun rahat kıyafetler seçmek görüşmeye dingin başlamanızı sağlar.",
  },
] as const;

export function SaglikFirstVisit({
  hasWhatsapp = true,
  surface = "white",
}: {
  hasWhatsapp?: boolean;
  surface?: "white" | "linen";
}) {
  const steps = buildFirstVisitSteps(hasWhatsapp);
  return (
    <section
      id="ilk-gorusme"
      aria-labelledby="sg-first-visit-heading"
      className={surface === "white" ? "bg-white" : "bg-[var(--demo-paper)]"}
    >
      <div className={styles.band}>
        <div className="mb-10 max-w-[58ch] lg:mb-12">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--demo-ink)]">
            İlk Görüşme
          </p>
          <h2 id="sg-first-visit-heading" className="mt-2.5">
            İlk ziyaret nasıl ilerler?
          </h2>
          <p className="mt-3.5 text-[15.5px] leading-[1.68] text-[#46545a]">
            İlk randevu öncesinde neyle karşılaşacağınızı bilmek süreci rahatlatır. Genel olarak üç
            sade adımda ilerlenir.
          </p>
        </div>

        <DemoProcessSteps steps={steps} />

        <div
          className={`mt-10 rounded-2xl border border-[#182226]/10 p-6 sm:p-7 lg:mt-12 ${
            surface === "white" ? "bg-[var(--demo-paper)]" : "bg-white"
          }`}
        >
          <p className="text-xs font-bold uppercase tracking-[0.13em] text-[var(--demo-ink)]">
            Randevuya Gelirken Genel Hatırlatmalar
          </p>
          <ul className="mt-4 grid gap-5 md:grid-cols-3 md:gap-7">
            {VISIT_NOTES.map((note) => (
              <li key={note.title}>
                <h3 className="text-[15px] font-bold text-[#131c20]">{note.title}</h3>
                <p className="mt-1.5 text-[14px] leading-[1.62] text-[#46545a]">{note.detail}</p>
              </li>
            ))}
          </ul>
          <p className="mt-5 border-t border-[#182226]/10 pt-4 text-xs leading-relaxed text-[#5c6a70]">
            Genel bilgilendirme: Acil tıbbi durumlarda lütfen vakit kaybetmeden 112 Acil Çağrı
            Merkezi’ni arayın veya en yakın acil servise başvurun.
          </p>
        </div>
      </div>
    </section>
  );
}
