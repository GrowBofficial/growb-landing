import React from "react";
import { Mail, MessageCircle, Phone } from "lucide-react";
import { buildWhatsAppHref, type UretimIhracatDemoConfig } from "@/lib/growb-demo-types";
import type { DemoLang } from "./standards-reference";
import {
  buildEmailQuoteHref,
  buildQuoteMessage,
  buildTelHrefForLang,
  formatPhoneForLang,
  type UretimCopy,
} from "./uretim-i18n";
import { UretimLangSwitch } from "./uretim-lang-switch";
import type { UretimNavItem } from "./uretim-masthead";
import styles from "./uretim.module.css";

interface UretimRfqFooterProps {
  sectionIndex: string;
  config: UretimIhracatDemoConfig;
  location: string;
  lang: DemoLang;
  onLangChange: (nextLang: DemoLang) => void;
  copy: UretimCopy;
  navItems: UretimNavItem[];
}

export function UretimRfqFooter({
  sectionIndex,
  config,
  location,
  lang,
  onLangChange,
  copy,
  navItems,
}: UretimRfqFooterProps) {
  const quoteMessage = buildQuoteMessage(config.businessName, lang);
  const waHref = buildWhatsAppHref(config.whatsappPhone, quoteMessage);
  const mailHref = buildEmailQuoteHref(config.email, config.businessName, lang);
  const formattedPhone = formatPhoneForLang(config.phone, lang);
  const telHref = buildTelHrefForLang(config.phone, lang);

  const originText =
    lang === "en"
      ? location
        ? `${location}, ${copy.originCountry}`
        : copy.originCountry
      : location;

  const hasWhatsapp = Boolean(waHref);
  const hasEmail = Boolean(mailHref);

  return (
    <footer
      id="teklif"
      aria-labelledby="ui-rfq-title"
      data-demo-section="footer"
      className="bg-[var(--ui-ground)]"
    >
      <div data-demo-section="contact" className={`${styles.sheet} py-12 sm:py-14 lg:py-16`}>
        <div className="flex flex-wrap items-start justify-between gap-4 pb-6">
          <div>
            <p
              className={`${styles.condensed} ${styles.tabular} text-xs font-bold uppercase tracking-[0.14em] text-[var(--ui-signal-ink)]`}
            >
              {sectionIndex} / {copy.navQuote}
            </p>
            <h2 id="ui-rfq-title" className={`${styles.wide} ${styles.sectionHeading} mt-1.5`}>
              {copy.rfqTitle}
            </h2>
            <p className="mt-3 max-w-[60ch] text-[15.5px] leading-relaxed text-[var(--ui-muted)]">
              {copy.rfqLead}
            </p>
          </div>
          <UretimLangSwitch
            lang={lang}
            onLangChange={onLangChange}
            ariaLabel={copy.languageSwitchLabel}
          />
        </div>

        <div
          className={`${styles.ledgerRuleTop} grid border-x border-b border-[var(--ui-rule)] bg-[var(--ui-sheet)] lg:grid-cols-[1.25fr_0.95fr]`}
        >
          {/* Left: Structured inquiry channels (WhatsApp -> Email -> Phone) */}
          <div className="p-5 sm:p-7">
            <p
              className={`${styles.condensed} text-[11px] font-bold uppercase tracking-[0.13em] text-[var(--ui-muted)]`}
            >
              {copy.rfqFieldsLabel}
            </p>
            <ol className="mt-3 grid grid-cols-1 gap-px border border-[var(--ui-rule)] bg-[var(--ui-rule)] sm:grid-cols-3">
              {[copy.rfqFieldProduct, copy.rfqFieldQuantity, copy.rfqFieldCountry].map(
                (field, idx) => (
                  <li key={field} className="bg-[var(--ui-ground)] px-3.5 py-2.5">
                    <span
                      className={`${styles.condensed} ${styles.tabular} mr-2 text-[11px] font-bold text-[var(--ui-signal-ink)]`}
                    >
                      0{idx + 1}
                    </span>
                    <span className="text-sm font-semibold text-[var(--ui-ink)]">{field}</span>
                  </li>
                )
              )}
            </ol>

            <div className="mt-6 flex flex-wrap gap-3">
              {waHref && (
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.ctaBtn}
                >
                  <MessageCircle size={17} aria-hidden="true" className="shrink-0" />
                  <span>{copy.channelWhatsapp}</span>
                </a>
              )}

              {mailHref && (
                <a href={mailHref} className={!hasWhatsapp ? styles.ctaBtn : styles.secondaryBtn}>
                  <Mail size={17} aria-hidden="true" className="shrink-0" />
                  <span>{copy.channelEmail}</span>
                </a>
              )}

              {telHref && (
                <a
                  href={telHref}
                  className={!hasWhatsapp && !hasEmail ? styles.ctaBtn : styles.secondaryBtn}
                >
                  <Phone size={16} aria-hidden="true" className="shrink-0" />
                  <span className={styles.tabular}>
                    {copy.channelPhone} · {formattedPhone}
                  </span>
                </a>
              )}
            </div>
          </div>

          {/* Right: Ruled company contact data */}
          <address className="bg-[var(--ui-ground)]/65 border-t border-[var(--ui-rule)] not-italic lg:border-l lg:border-t-0">
            <dl className="divide-y divide-[var(--ui-rule)] text-sm">
              {originText && (
                <div className="grid grid-cols-[7.5rem_1fr] gap-3 px-5 py-3.5">
                  <dt
                    className={`${styles.condensed} text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--ui-muted)]`}
                  >
                    {copy.contactLocation}
                  </dt>
                  <dd className="font-medium text-[var(--ui-ink)]">{originText}</dd>
                </div>
              )}
              {telHref && (
                <div className="grid grid-cols-[7.5rem_1fr] gap-3 px-5 py-3.5">
                  <dt
                    className={`${styles.condensed} text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--ui-muted)]`}
                  >
                    {copy.contactPhone}
                  </dt>
                  <dd>
                    <a
                      href={telHref}
                      className={`${styles.tabular} font-semibold text-[var(--ui-ink)] underline-offset-4 hover:underline`}
                    >
                      {formattedPhone}
                    </a>
                  </dd>
                </div>
              )}
              {mailHref && config.email && (
                <div className="grid grid-cols-[7.5rem_1fr] gap-3 px-5 py-3.5">
                  <dt
                    className={`${styles.condensed} text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--ui-muted)]`}
                  >
                    {copy.contactEmail}
                  </dt>
                  <dd className="min-w-0 break-all">
                    <a
                      href={mailHref}
                      className="font-medium text-[var(--ui-ink)] underline underline-offset-4 hover:text-[var(--ui-signal-ink)]"
                    >
                      {config.email}
                    </a>
                  </dd>
                </div>
              )}
              {config.address && (
                <div className="grid grid-cols-[7.5rem_1fr] gap-3 px-5 py-3.5">
                  <dt
                    className={`${styles.condensed} text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--ui-muted)]`}
                  >
                    {copy.contactAddress}
                  </dt>
                  <dd
                    lang={lang === "en" ? "tr" : undefined}
                    className="leading-relaxed text-[var(--ui-ink)]"
                  >
                    {config.address}
                  </dd>
                </div>
              )}
              {config.workingHours && (
                <div className="grid grid-cols-[7.5rem_1fr] gap-3 px-5 py-3.5">
                  <dt
                    className={`${styles.condensed} text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--ui-muted)]`}
                  >
                    {copy.contactHours}
                  </dt>
                  <dd lang={lang === "en" ? "tr" : undefined} className="text-[var(--ui-ink)]">
                    {config.workingHours}
                  </dd>
                </div>
              )}
            </dl>
          </address>
        </div>
      </div>

      {/* Compact catalogue colophon strip */}
      <div className="border-t border-[var(--ui-ink)] bg-[var(--ui-colophon-bg)] text-white">
        <div
          className={`${styles.sheet} flex flex-wrap items-center justify-between gap-4 py-4 text-xs text-white/75`}
        >
          <p className="min-w-0 font-medium text-white">
            {config.businessName}
            {originText ? ` · ${originText}` : ""}
          </p>
          {navItems.length > 0 && (
            <div className="flex flex-wrap gap-x-5 gap-y-1.5">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className={`${styles.condensed} uppercase tracking-[0.1em] hover:text-white hover:underline`}
                >
                  {item.label}
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </footer>
  );
}
