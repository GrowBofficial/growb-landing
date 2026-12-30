import React from "react";
import type { DemoLang } from "./standards-reference";
import type { UretimCopy } from "./uretim-i18n";
import styles from "./uretim.module.css";

interface UretimAboutProps {
  sectionIndex: string;
  aboutText?: string;
  aboutTextEn?: string;
  capacitySummary?: string;
  trustBadges: string[];
  lang: DemoLang;
  copy: UretimCopy;
}

export function UretimAbout({
  sectionIndex,
  aboutText,
  aboutTextEn,
  capacitySummary,
  trustBadges,
  lang,
  copy,
}: UretimAboutProps) {
  const hasEnglishAbout = Boolean(aboutTextEn);
  const activeAbout = lang === "en" ? (aboutTextEn ?? aboutText) : aboutText;
  const aboutIsUntranslatedTr = lang === "en" && !hasEnglishAbout && Boolean(aboutText);

  const paragraphs = activeAbout
    ? activeAbout
        .split(/\n+/)
        .map((p) => p.trim())
        .filter(Boolean)
    : [];

  const hasSidebar = Boolean(capacitySummary || trustBadges.length > 0);

  if (paragraphs.length === 0 && !hasSidebar) return null;

  return (
    <section
      id="hakkimizda"
      aria-labelledby="ui-about-title"
      data-demo-section="about"
      className="border-b border-[var(--ui-rule)] bg-[var(--ui-ground)] py-11 sm:py-14 lg:py-16"
    >
      <div className={styles.sheet}>
        <div className="pb-5">
          <p
            className={`${styles.condensed} ${styles.tabular} text-xs font-bold uppercase tracking-[0.14em] text-[var(--ui-signal-ink)]`}
          >
            {sectionIndex} / {copy.navAbout}
          </p>
          <h2 id="ui-about-title" className={`${styles.wide} ${styles.sectionHeading} mt-1.5`}>
            {copy.aboutTitle}
          </h2>
        </div>

        <div
          className={`${styles.ledgerRuleTop} grid border-x border-b border-[var(--ui-rule)] bg-[var(--ui-sheet)] ${
            hasSidebar && paragraphs.length > 0 ? "lg:grid-cols-[1.45fr_1fr]" : "grid-cols-1"
          }`}
        >
          {paragraphs.length > 0 && (
            <div className="p-5 sm:p-7 lg:p-8">
              {aboutIsUntranslatedTr && (
                <p
                  className={`${styles.condensed} mb-3 inline-block border border-[var(--ui-rule)] bg-[var(--ui-ground)] px-2 py-0.5 text-[11px] font-bold uppercase tracking-[0.1em] text-[var(--ui-muted)]`}
                >
                  {copy.untranslatedNote}
                </p>
              )}
              <div className="space-y-4 text-[15.5px] leading-[1.72] text-[#222a33]">
                {paragraphs.map((paragraph, idx) => (
                  <p key={idx} lang={aboutIsUntranslatedTr ? "tr" : undefined}>
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          )}

          {hasSidebar && (
            <div
              className={`flex flex-col divide-y divide-[var(--ui-rule)] ${
                paragraphs.length > 0
                  ? "border-t border-[var(--ui-rule)] lg:border-l lg:border-t-0"
                  : ""
              }`}
            >
              {capacitySummary && (
                <div className="p-5 sm:p-6">
                  <h3
                    className={`${styles.condensed} text-xs font-bold uppercase tracking-[0.13em] text-[var(--ui-muted)]`}
                  >
                    {copy.aboutCapacityLabel}
                  </h3>
                  <p
                    lang={lang === "en" ? "tr" : undefined}
                    className="mt-2.5 text-[15px] font-semibold leading-relaxed text-[var(--ui-ink)]"
                  >
                    {capacitySummary}
                  </p>
                </div>
              )}

              {trustBadges.length > 0 && (
                <div className="p-5 sm:p-6">
                  <h3
                    className={`${styles.condensed} text-xs font-bold uppercase tracking-[0.13em] text-[var(--ui-muted)]`}
                  >
                    {copy.aboutHighlightsLabel}
                  </h3>
                  <ul className="mt-3 divide-y divide-[var(--ui-rule)] border-t border-[var(--ui-rule)]">
                    {trustBadges.map((badge) => (
                      <li
                        key={badge}
                        lang={lang === "en" ? "tr" : undefined}
                        className="flex items-center gap-2.5 py-2.5 text-[14.5px] font-medium text-[var(--ui-ink)]"
                      >
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 shrink-0 bg-[var(--ui-signal)]"
                        />
                        <span>{badge}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
