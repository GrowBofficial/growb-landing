import React from "react";
import { DemoActionButtons } from "../shared/demo-action-buttons";
import styles from "./egitim.module.css";

export interface EgitimTrialBandProps {
  businessName: string;
  phone: string;
  whatsappPhone?: string;
  hasWhatsapp: boolean;
  contrastWithPoster?: boolean;
}

/**
 * Section 3: Wide full-bleed Trial Lesson band.
 * Rendered ONLY when config.hasTrialLesson === true.
 * Truthful wording: never adds "Ücretsiz" since a trial lesson is not necessarily free.
 */
export function EgitimTrialBand({
  businessName,
  phone,
  whatsappPhone,
  hasWhatsapp,
  contrastWithPoster = false,
}: EgitimTrialBandProps) {
  const trialMessage = `Merhaba ${businessName}, deneme dersi hakkında bilgi almak istiyorum.`;

  const bandSurfaceClasses = contrastWithPoster
    ? "border-y border-[var(--eg-tile-accent-soft-border)] bg-[var(--eg-tile-accent-soft-bg)] text-[var(--eg-tile-accent-soft-fg)]"
    : "bg-[var(--eg-trial-bg)] text-[var(--eg-trial-fg)]";

  const trialPrimaryBtnClasses = contrastWithPoster
    ? "!rounded-2xl border-[var(--eg-cta-border)] bg-[var(--eg-cta-bg)] text-[var(--eg-cta-fg)] shadow-sm"
    : "!rounded-2xl border-[var(--eg-trial-btn-border)] bg-[var(--eg-trial-btn-bg)] text-[var(--eg-trial-btn-fg)] shadow-sm";
  const trialSecondaryBtnClasses = contrastWithPoster
    ? "!rounded-2xl border-[var(--eg-secondary-border)] bg-white text-[var(--eg-primary-ink)]"
    : "!rounded-2xl border-[var(--eg-trial-secondary-border)] bg-transparent text-[var(--eg-trial-fg)] hover:opacity-85";

  return (
    <section
      id="deneme-dersi"
      aria-labelledby="eg-trial-title"
      className={`my-5 w-full sm:my-7 lg:my-9 ${bandSurfaceClasses}`}
    >
      <div className={`${styles.boardContainer} py-10 sm:py-12 lg:py-16`}>
        <div className="grid items-center gap-6 lg:grid-cols-[1.25fr_0.75fr] lg:gap-12">
          <div>
            <p className="text-[13px] font-semibold tracking-[0.04em] opacity-80">Deneme Dersi</p>
            <h2
              id="eg-trial-title"
              className="mt-2 max-w-[24ch] text-[1.6rem] font-semibold leading-[1.14] tracking-[-0.02em] sm:text-[2.15rem] lg:text-[2.55rem]"
            >
              Başlamadan önce tanışın: Deneme dersi
            </h2>
            <p className="mt-3.5 max-w-[54ch] text-[15.5px] leading-[1.62] opacity-90 sm:text-[16.5px]">
              {hasWhatsapp
                ? "Hangi programın size ya da çocuğunuza daha uygun olduğunu görmek için önce bir deneme dersi sorabilirsiniz. Program ve uygun günleri birlikte konuşalım."
                : "Hangi programın size ya da çocuğunuza daha uygun olduğunu görmek için bizi arayarak deneme dersi hakkında bilgi alabilirsiniz."}
            </p>
          </div>

          <div className="flex flex-col items-start gap-3 lg:items-end">
            <DemoActionButtons
              phone={phone}
              whatsappPhone={whatsappPhone}
              message={trialMessage}
              primaryChannel={hasWhatsapp ? "whatsapp" : "phone"}
              whatsappLabel="Deneme dersi iste"
              whatsappAriaLabel="WhatsApp ile deneme dersi iste"
              callLabel={hasWhatsapp ? `Ara · ${phone}` : `Deneme dersi iste · ${phone}`}
              whatsappClassName={trialPrimaryBtnClasses}
              callClassName={hasWhatsapp ? trialSecondaryBtnClasses : trialPrimaryBtnClasses}
              className="flex w-full flex-wrap gap-3 lg:w-auto lg:justify-end"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
