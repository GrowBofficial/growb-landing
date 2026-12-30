import React from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { UretimIhracatDemoConfig } from "@/lib/growb-demo-types";
import type { DemoLang } from "./standards-reference";
import { formatPhoneForLang, type PrimaryQuoteLink, type UretimCopy } from "./uretim-i18n";
import { getPlateText, type UretimSpecimenPlate } from "./uretim-media";
import styles from "./uretim.module.css";

interface FactRow {
  label: string;
  value: string;
  subvalue?: string;
  isUntranslatedTr?: boolean;
  href?: string;
}

interface UretimCoverProps {
  config: UretimIhracatDemoConfig;
  lang: DemoLang;
  copy: UretimCopy;
  location: string;
  productsCount: number;
  certificates: string[];
  exportCountriesCount: number;
  primaryQuote: PrimaryQuoteLink | null;
  plate: UretimSpecimenPlate;
}

export function UretimCover({
  config,
  lang,
  copy,
  location,
  productsCount,
  certificates,
  exportCountriesCount,
  primaryQuote,
  plate,
}: UretimCoverProps) {
  const isLongName = config.businessName.length > 42;
  const hasTaglineEn = Boolean(config.taglineEn);
  const activeTagline = lang === "en" && config.taglineEn ? config.taglineEn : config.tagline;
  const taglineNeedsTrLang = lang === "en" && !hasTaglineEn;

  const formattedPhone = formatPhoneForLang(config.phone, lang);
  const originLabel =
    lang === "en"
      ? location
        ? `${location}, ${copy.originCountry}`
        : copy.originCountry
      : location;

  const factRows: FactRow[] = [
    {
      label: copy.factProducts,
      value: copy.itemCount(productsCount),
      href: "#urunler",
    },
    ...(config.capacitySummary
      ? [
          {
            label: copy.factCapacity,
            value: config.capacitySummary,
            isUntranslatedTr: lang === "en",
          },
        ]
      : []),
    ...(certificates.length > 0
      ? [
          {
            label: copy.factCertificates,
            value: copy.standardCount(certificates.length),
            subvalue: certificates.slice(0, 3).join(" · "),
            href: "#belgeler",
          },
        ]
      : []),
    ...(exportCountriesCount > 0
      ? [
          {
            label: copy.factCountries,
            value: copy.countryCount(exportCountriesCount),
            href: "#ihracat",
          },
        ]
      : []),
  ];

  // Ensure a clean full-width ruled table even on minimal configs (only products given).
  if (factRows.length === 1 && originLabel) {
    factRows.push({
      label: copy.factOrigin,
      value: originLabel,
    });
  }

  const plateText = getPlateText(plate, lang);

  const gridColsClass =
    factRows.length === 4
      ? "sm:grid-cols-2 lg:grid-cols-4"
      : factRows.length === 3
        ? "sm:grid-cols-3"
        : factRows.length === 2
          ? "sm:grid-cols-2"
          : "grid-cols-1";

  return (
    <section
      aria-labelledby="ui-cover-title"
      data-demo-section="hero"
      className="border-b-2 border-[var(--ui-ink)] bg-[var(--ui-sheet)]"
    >
      <div className={`${styles.sheet} pb-8 pt-7 sm:pb-10 sm:pt-10 lg:pb-12 lg:pt-12`}>
        {/* Signal rule + metadata strip */}
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-b border-[var(--ui-rule)] pb-4">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span
              aria-hidden="true"
              className="inline-block h-3 w-3 shrink-0 bg-[var(--ui-signal)]"
            />
            {originLabel && (
              <span
                className={`${styles.condensed} text-xs font-bold uppercase tracking-[0.12em] text-[var(--ui-ink)]`}
              >
                {originLabel}
              </span>
            )}
          </div>
          <p
            className={`${styles.condensed} ${styles.tabular} text-xs font-bold tracking-[0.08em] text-[var(--ui-muted)]`}
          >
            {formattedPhone}
            {config.email ? ` · ${config.email}` : ""}
          </p>
        </div>

        {/* Full-width company name & product range */}
        <div className="pt-6 sm:pt-8">
          <h1
            id="ui-cover-title"
            className={`${isLongName ? styles.wideCompact : styles.wide} ${
              isLongName ? styles.heroTitleLong : styles.heroTitle
            } max-w-[26ch]`}
          >
            {config.businessName}
          </h1>

          <div className="mt-5 flex flex-col gap-5 lg:mt-6 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
            <p
              lang={taglineNeedsTrLang ? "tr" : undefined}
              className="max-w-[66ch] text-[17px] leading-[1.6] text-[#28313b] sm:text-[18.5px]"
            >
              {activeTagline}
            </p>

            {primaryQuote && (
              <div className="hidden shrink-0 md:block">
                <a
                  href={primaryQuote.href}
                  target={primaryQuote.isExternal ? "_blank" : undefined}
                  rel={primaryQuote.isExternal ? "noopener noreferrer" : undefined}
                  className={styles.ctaBtn}
                >
                  <span>{copy.requestQuote}</span>
                  <ArrowUpRight size={17} aria-hidden="true" className="shrink-0" />
                </a>
              </div>
            )}
          </div>
        </div>

        {/* Square ruled specification facts table */}
        <dl
          aria-label={copy.factsAriaLabel}
          className={`mt-7 grid gap-px border border-[var(--ui-ink)] bg-[var(--ui-rule)] sm:mt-8 ${gridColsClass}`}
        >
          {factRows.map((row) => (
            <div key={row.label} className="min-w-0 bg-[var(--ui-sheet)] p-4 sm:p-5">
              <dt
                className={`${styles.condensed} text-[11px] font-bold uppercase tracking-[0.13em] text-[var(--ui-muted)]`}
              >
                {row.label}
              </dt>
              <dd
                lang={row.isUntranslatedTr ? "tr" : undefined}
                className="mt-2 text-[15px] font-semibold leading-snug text-[var(--ui-ink)] sm:text-[16px]"
              >
                {row.href ? (
                  <a
                    href={row.href}
                    className="underline-offset-4 hover:text-[var(--ui-signal-ink)] hover:underline"
                  >
                    {row.value}
                  </a>
                ) : (
                  row.value
                )}
              </dd>
              {row.subvalue && (
                <p
                  lang={lang === "en" ? "tr" : undefined}
                  className="mt-1 truncate text-xs text-[var(--ui-muted)]"
                >
                  {row.subvalue}
                </p>
              )}
            </div>
          ))}
        </dl>

        {/* Single wide neutral architectural / material specimen plate */}
        <figure className="mt-7 border border-[var(--ui-rule)] bg-[var(--ui-ground)]">
          <div className="relative aspect-[16/6] w-full overflow-hidden sm:aspect-[21/7] lg:aspect-[24/7]">
            <Image
              src={plate.src}
              alt={plateText.alt}
              fill
              priority
              sizes="(min-width: 1280px) 1184px, 95vw"
              className="object-cover"
            />
          </div>
          <figcaption
            className={`${styles.condensed} flex flex-wrap items-center justify-between gap-2 border-t border-[var(--ui-rule)] bg-[var(--ui-sheet)] px-3.5 py-2 text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--ui-muted)]`}
          >
            <span>{plateText.caption}</span>
            <span className={styles.tabular}>{plateText.code}</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
