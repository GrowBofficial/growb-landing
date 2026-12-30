import React from "react";
import { localizeCountryName } from "./country-names";
import type { DemoLang } from "./standards-reference";
import type { UretimCopy } from "./uretim-i18n";
import styles from "./uretim.module.css";

interface UretimCountriesProps {
  sectionIndex: string;
  countries: string[];
  lang: DemoLang;
  copy: UretimCopy;
}

export function UretimCountries({ sectionIndex, countries, lang, copy }: UretimCountriesProps) {
  if (countries.length === 0) return null;

  return (
    <section
      id="ihracat"
      aria-labelledby="ui-countries-title"
      data-demo-section="exports"
      className="border-b border-[var(--ui-rule)] bg-[var(--ui-ground)] py-11 sm:py-14 lg:py-16"
    >
      <div className={styles.sheet}>
        <div className="flex flex-wrap items-baseline justify-between gap-4 pb-6">
          <div>
            <p
              className={`${styles.condensed} ${styles.tabular} text-xs font-bold uppercase tracking-[0.14em] text-[var(--ui-signal-ink)]`}
            >
              {sectionIndex} / {copy.navCountries}
            </p>
            <h2
              id="ui-countries-title"
              className={`${styles.wide} ${styles.sectionHeading} mt-1.5`}
            >
              {copy.countriesTitle}
            </h2>
          </div>
          <p className="text-sm text-[var(--ui-muted)]">
            {copy.countriesSubnote(countries.length)}
          </p>
        </div>

        <ol
          className={`${styles.ledgerRuleTop} m-0 grid list-none grid-cols-1 border-x border-b border-[var(--ui-rule)] bg-[var(--ui-sheet)] p-0 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4`}
        >
          {countries.map((rawCountry, index) => {
            const { label, isUntranslatedTurkish } = localizeCountryName(rawCountry, lang);
            const code = String(index + 1).padStart(2, "0");

            return (
              <li
                key={`${code}-${rawCountry}`}
                className="flex items-baseline gap-3.5 border-b border-[var(--ui-rule)] px-4 py-3.5 sm:px-5 sm:py-4"
              >
                <span
                  className={`${styles.condensed} ${styles.tabular} shrink-0 text-[11px] font-bold tracking-[0.12em] text-[var(--ui-muted)]`}
                >
                  {code}
                </span>
                <span
                  lang={isUntranslatedTurkish ? "tr" : undefined}
                  className={`${styles.wideCompact} ${styles.countryDisplay} text-[var(--ui-ink)]`}
                >
                  {label}
                </span>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
