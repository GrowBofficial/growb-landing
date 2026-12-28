import React from "react";
import { DemoDisclosure } from "../shared/demo-disclosure";
import styles from "./egitim.module.css";

export interface EgitimStartPathProps {
  hasTrialLesson: boolean;
  hasWhatsapp: boolean;
}

interface PathMilestone {
  title: string;
  detail: string;
}

/**
 * Section 5: "Nasıl başlar?"
 * Rendered as ONE continuous vertical path from the first message/call to the first lesson
 * (never a 3-column horizontal step grid), paired with truthful folding questions via DemoDisclosure.
 */
export function EgitimStartPath({ hasTrialLesson, hasWhatsapp }: EgitimStartPathProps) {
  const milestones: PathMilestone[] = [
    {
      title: hasWhatsapp ? "İlk mesaj ya da arama" : "İlk telefon görüşmesi",
      detail: hasWhatsapp
        ? "Yukarıdaki panodan ilginizi çeken programı seçin ya da doğrudan yazın; isterseniz telefonla da arayabilirsiniz."
        : "İlgilendiğiniz programı konuşmak için bizi doğrudan telefonla arayın.",
    },
    {
      title: "Programı birlikte netleştirme",
      detail:
        "Kimin katılacağını, hedeflerinizi ve uygun zaman diliminizi kısaca paylaşın; seçenekleri birlikte gözden geçirelim.",
    },
    ...(hasTrialLesson
      ? [
          {
            title: "Deneme dersi",
            detail:
              "Karar vermeden önce eğitmenle ve işleyişle tanışmak için deneme dersi gününü belirleyin.",
          },
        ]
      : []),
    {
      title: "İlk ders",
      detail: "Program ve takvim netleştiğinde ilk dersinizle düzenli çalışmaya başlayın.",
    },
  ];

  return (
    <section id="nasil-baslar" aria-labelledby="eg-path-title" className="py-5 sm:py-7 lg:py-9">
      <div className={styles.boardContainer}>
        <div className="grid gap-4 lg:grid-cols-12 lg:gap-5">
          {/* Continuous single-path block */}
          <div className="rounded-[26px] border border-[var(--eg-tile-primary-soft-border)] bg-[var(--eg-tile-primary-soft-bg)] p-5 text-[var(--eg-tile-primary-soft-fg)] sm:rounded-[30px] sm:p-8 lg:col-span-7 lg:p-10">
            <h2
              id="eg-path-title"
              className="text-[1.45rem] font-semibold leading-[1.15] tracking-[-0.018em] sm:text-[2rem]"
            >
              İlk mesajdan ilk derse
            </h2>
            <p className="mt-2.5 max-w-[48ch] text-[15px] leading-relaxed opacity-85">
              Kayıt öncesinde karmaşık formlar olmadan, doğrudan konuşarak ilerleyin.
            </p>

            <ol className="relative mt-7 space-y-6 pl-9 sm:mt-8 sm:space-y-7 sm:pl-11">
              {/* Continuous connecting vertical track */}
              <span
                aria-hidden="true"
                className="absolute bottom-3 left-[13px] top-3 w-[2.5px] rounded-full bg-[var(--eg-primary-bar)] opacity-35 sm:left-[15px]"
              />

              {milestones.map((step, index) => (
                <li key={step.title} className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute -left-9 top-0.5 flex h-7 w-7 items-center justify-center rounded-xl bg-[var(--eg-tile-strong-bg)] text-[12px] font-semibold tabular-nums text-[var(--eg-tile-strong-fg)] sm:-left-11 sm:h-8 sm:w-8 sm:text-[13px]"
                  >
                    {index + 1}
                  </span>
                  <h3 className="text-[1.05rem] font-semibold leading-snug sm:text-[1.15rem]">
                    {step.title}
                  </h3>
                  <p className="mt-1 max-w-[48ch] text-[14.5px] leading-[1.6] opacity-85 sm:text-[15px]">
                    {step.detail}
                  </p>
                </li>
              ))}
            </ol>
          </div>

          {/* Truthful practical questions using shared DemoDisclosure */}
          <div className="flex flex-col justify-between rounded-[26px] border border-[#171a1f]/10 bg-white p-5 sm:rounded-[30px] sm:p-8 lg:col-span-5 lg:p-9">
            <div>
              <h3 className="text-[1.2rem] font-semibold leading-snug tracking-[-0.015em] text-[#171a1f] sm:text-[1.35rem]">
                İlk görüşmede neler sorabilirsiniz?
              </h3>
              <p className="mt-2 text-[14.5px] leading-relaxed text-[#4a515a]">
                Hem veliler hem yetişkin katılımcılar için başlangıçta netleştirebileceğiniz
                konular.
              </p>

              <div className="mt-5 text-[14.5px] text-[#373d46]">
                <DemoDisclosure title="Program seçerken neleri paylaşmalıyım?">
                  <p>
                    Kimin katılacağını, hangi alanla ilgilendiğinizi ve daha önce bu alanda bir
                    deneyiminiz olup olmadığını kısaca paylaşmanız yeterlidir.
                  </p>
                </DemoDisclosure>

                {hasTrialLesson ? (
                  <DemoDisclosure title="Deneme dersi nasıl planlanır?">
                    <p>
                      {hasWhatsapp
                        ? "WhatsApp üzerinden ilgilendiğiniz programı yazarak veya telefonla arayarak deneme dersi koşulları ve uygun günler hakkında doğrudan bilgi alabilirsiniz."
                        : "Telefonla arayarak deneme dersi koşulları ve uygun günler hakkında doğrudan bilgi alabilirsiniz."}
                    </p>
                  </DemoDisclosure>
                ) : (
                  <DemoDisclosure title="Uygun gün ve düzeni nasıl öğrenebilirim?">
                    <p>
                      {hasWhatsapp
                        ? "Programların güncel takvimini ve katılım seçeneklerini öğrenmek için WhatsApp’tan yazabilir ya da doğrudan arayabilirsiniz."
                        : "Programların güncel takvimini ve katılım seçeneklerini öğrenmek için doğrudan telefonla arayabilirsiniz."}
                    </p>
                  </DemoDisclosure>
                )}

                <DemoDisclosure title="Başlamadan önce yerinizi görebilir miyim?">
                  <p>
                    Uygun saatleri önceden sorarak iletişim bilgilerimiz üzerinden görüşme
                    planlayabilirsiniz.
                  </p>
                </DemoDisclosure>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
