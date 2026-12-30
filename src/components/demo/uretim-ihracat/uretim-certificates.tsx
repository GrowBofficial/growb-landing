import React from "react";
import { describeKnownStandard, type DemoLang } from "./standards-reference";
import type { UretimCopy } from "./uretim-i18n";
import styles from "./uretim.module.css";

interface UretimCertificatesProps {
  sectionIndex: string;
  certificates: string[];
  lang: DemoLang;
  copy: UretimCopy;
}

export function UretimCertificates({
  sectionIndex,
  certificates,
  lang,
  copy,
}: UretimCertificatesProps) {
  if (certificates.length === 0) return null;

  return (
    <section
      id="belgeler"
      aria-labelledby="ui-certificates-title"
      data-demo-section="certificates"
      className="border-b border-[var(--ui-rule)] bg-[var(--ui-ground)] py-11 sm:py-14 lg:py-16"
    >
      <div className={styles.sheet}>
        <div className="flex flex-wrap items-baseline justify-between gap-4 pb-5">
          <div>
            <p
              className={`${styles.condensed} ${styles.tabular} text-xs font-bold uppercase tracking-[0.14em] text-[var(--ui-signal-ink)]`}
            >
              {sectionIndex} / {copy.navCertificates}
            </p>
            <h2
              id="ui-certificates-title"
              className={`${styles.wide} ${styles.sectionHeading} mt-1.5`}
            >
              {copy.certificatesTitle}
            </h2>
          </div>
          <p
            className={`${styles.condensed} ${styles.tabular} text-xs font-bold uppercase tracking-[0.12em] text-[var(--ui-muted)]`}
          >
            {copy.standardCount(certificates.length)}
          </p>
        </div>

        <div className={`${styles.ledgerRuleTop} border-x border-[var(--ui-rule)]`}>
          <div
            aria-hidden="true"
            className={`${styles.condensed} hidden grid-cols-[minmax(14rem,0.9fr)_1.6fr] gap-6 border-b border-[var(--ui-rule)] bg-[var(--ui-tint)] px-5 py-2.5 text-[11px] font-bold uppercase tracking-[0.13em] text-[var(--ui-muted)] md:grid`}
          >
            <span>{copy.certificatesColName}</span>
            <span>{copy.certificatesColScope}</span>
          </div>

          <ul className="m-0 list-none p-0">
            {certificates.map((cert, index) => {
              const knownDescription = describeKnownStandard(cert, lang);
              const lineNo = String(index + 1).padStart(2, "0");

              return (
                <li
                  key={`${lineNo}-${cert}`}
                  className="grid grid-cols-1 gap-x-6 gap-y-1.5 border-b border-[var(--ui-rule)] bg-[var(--ui-sheet)] px-4 py-3.5 sm:px-5 sm:py-4 md:grid-cols-[minmax(14rem,0.9fr)_1.6fr] md:items-baseline"
                >
                  <div className="flex items-baseline gap-3">
                    <span
                      className={`${styles.condensed} ${styles.tabular} shrink-0 text-xs font-bold tracking-[0.1em] text-[var(--ui-muted)]`}
                    >
                      {lineNo}
                    </span>
                    <span
                      lang={lang === "en" && !knownDescription ? "tr" : undefined}
                      className="text-[15.5px] font-bold tracking-[-0.01em] text-[var(--ui-ink)]"
                    >
                      {cert}
                    </span>
                  </div>

                  <p className="pl-7 text-[14px] leading-relaxed text-[var(--ui-muted)] md:pl-0">
                    {knownDescription ?? copy.certificateFallbackScope}
                  </p>
                </li>
              );
            })}
          </ul>
        </div>

        <p className="mt-3.5 max-w-[78ch] text-xs leading-relaxed text-[var(--ui-muted)]">
          {copy.certificatesFootnote}
        </p>
      </div>
    </section>
  );
}
