"use client";

import React, { useEffect, useState } from "react";
import { ArrowUpRight, Phone } from "lucide-react";
import { formatLocationLabel, type UretimIhracatDemoConfig } from "@/lib/growb-demo-types";
import { DemoMobileDock } from "../shared/demo-mobile-dock";
import "./archivo-font.css";
import type { DemoLang } from "./standards-reference";
import { UretimAbout } from "./uretim-about";
import { UretimCapabilities } from "./uretim-capabilities";
import { UretimCertificates } from "./uretim-certificates";
import { UretimCountries } from "./uretim-countries";
import { UretimCover } from "./uretim-cover";
import {
  buildTelHrefForLang,
  formatPhoneForLang,
  resolvePrimaryQuoteLink,
  URETIM_COPY,
} from "./uretim-i18n";
import { UretimMasthead, type UretimNavItem } from "./uretim-masthead";
import { selectUretimSpecimenPlate } from "./uretim-media";
import { UretimProducts } from "./uretim-products";
import { UretimRfqFooter } from "./uretim-rfq-footer";
import { buildUretimCssVars } from "./uretim-theme";
import styles from "./uretim.module.css";

export interface UretimIhracatTemplateProps {
  config: UretimIhracatDemoConfig;
  initialLang?: DemoLang;
}

export function UretimIhracatTemplate({ config, initialLang = "tr" }: UretimIhracatTemplateProps) {
  const [lang, setLang] = useState<DemoLang>(initialLang);

  useEffect(() => {
    const previousHtmlLang = document.documentElement.lang;
    document.documentElement.lang = lang;
    return () => {
      document.documentElement.lang = previousHtmlLang || "tr";
    };
  }, [lang]);

  const handleLangChange = (nextLang: DemoLang) => {
    if (nextLang === lang) return;
    setLang(nextLang);
    if (typeof window !== "undefined") {
      try {
        const url = new URL(window.location.href);
        if (nextLang === "en") {
          url.searchParams.set("lang", "en");
        } else {
          url.searchParams.delete("lang");
        }
        window.history.replaceState(null, "", `${url.pathname}${url.search}${url.hash}`);
      } catch {
        // Ignore history restrictions in non-standard environments
      }
    }
  };

  const copy = URETIM_COPY[lang];
  const location = formatLocationLabel(config.city, config.district);
  const products = [...new Set(config.products)];
  const capabilities = [...new Set(config.capabilities ?? [])];
  const certificates = [...new Set(config.certificates ?? [])];
  const exportCountries = [...new Set(config.exportCountries ?? [])];
  const trustBadges = [...new Set(config.trustBadges ?? [])];

  const showCapabilities = capabilities.length > 0;
  const showCertificates = certificates.length > 0;
  const showCountries = exportCountries.length > 0;
  const activeAbout = lang === "en" ? (config.aboutTextEn ?? config.aboutText) : config.aboutText;
  const showAbout = Boolean(activeAbout || config.capacitySummary || trustBadges.length > 0);

  const primaryQuote = resolvePrimaryQuoteLink({
    businessName: config.businessName,
    phone: config.phone,
    whatsappPhone: config.whatsappPhone,
    email: config.email,
    lang,
  });

  const telHref = buildTelHrefForLang(config.phone, lang);
  const formattedPhone = formatPhoneForLang(config.phone, lang);
  const plate = selectUretimSpecimenPlate(products, capabilities);

  // Sequential catalogue section numbering (01, 02, ...) adapts when optional sections are omitted.
  type SectionKey = "products" | "capabilities" | "certificates" | "countries" | "about" | "rfq";
  const sectionOrder: SectionKey[] = [
    "products",
    ...(showCapabilities ? (["capabilities"] as SectionKey[]) : []),
    ...(showCertificates ? (["certificates"] as SectionKey[]) : []),
    ...(showCountries ? (["countries"] as SectionKey[]) : []),
    ...(showAbout ? (["about"] as SectionKey[]) : []),
    "rfq",
  ];

  const indexOfSection = (key: SectionKey): string =>
    String(sectionOrder.indexOf(key) + 1).padStart(2, "0");

  const navItems: UretimNavItem[] = [
    { href: "#urunler", label: copy.navProducts },
    ...(showCapabilities ? [{ href: "#yetenekler", label: copy.navCapabilities }] : []),
    ...(showCertificates ? [{ href: "#belgeler", label: copy.navCertificates }] : []),
    ...(showCountries ? [{ href: "#ihracat", label: copy.navCountries }] : []),
    ...(showAbout ? [{ href: "#hakkimizda", label: copy.navAbout }] : []),
    { href: "#teklif", label: copy.navQuote },
  ];

  return (
    <div
      lang={lang}
      className={styles.page}
      style={buildUretimCssVars(config.primaryColor, config.accentColor)}
    >
      <UretimMasthead
        businessName={config.businessName}
        lang={lang}
        onLangChange={handleLangChange}
        navItems={navItems}
        copy={copy}
      />

      <main id="main-content" className="flex-1">
        <UretimCover
          config={config}
          lang={lang}
          copy={copy}
          location={location}
          productsCount={products.length}
          certificates={certificates}
          exportCountriesCount={exportCountries.length}
          primaryQuote={primaryQuote}
          plate={plate}
        />

        <UretimProducts
          sectionIndex={indexOfSection("products")}
          businessName={config.businessName}
          phone={config.phone}
          whatsappPhone={config.whatsappPhone}
          email={config.email}
          products={products}
          lang={lang}
          copy={copy}
        />

        {showCapabilities && (
          <UretimCapabilities
            sectionIndex={indexOfSection("capabilities")}
            capabilities={capabilities}
            lang={lang}
            copy={copy}
          />
        )}

        {showCertificates && (
          <UretimCertificates
            sectionIndex={indexOfSection("certificates")}
            certificates={certificates}
            lang={lang}
            copy={copy}
          />
        )}

        {showCountries && (
          <UretimCountries
            sectionIndex={indexOfSection("countries")}
            countries={exportCountries}
            lang={lang}
            copy={copy}
          />
        )}

        {showAbout && (
          <UretimAbout
            sectionIndex={indexOfSection("about")}
            aboutText={config.aboutText}
            aboutTextEn={config.aboutTextEn}
            capacitySummary={config.capacitySummary}
            trustBadges={trustBadges}
            lang={lang}
            copy={copy}
          />
        )}
      </main>

      <UretimRfqFooter
        sectionIndex={indexOfSection("rfq")}
        config={config}
        location={location}
        lang={lang}
        onLangChange={handleLangChange}
        copy={copy}
        navItems={navItems}
      />

      {primaryQuote && (
        <DemoMobileDock tone="light">
          <div className="flex items-stretch gap-2">
            <a
              href={primaryQuote.href}
              target={primaryQuote.isExternal ? "_blank" : undefined}
              rel={primaryQuote.isExternal ? "noopener noreferrer" : undefined}
              className={`${styles.ctaBtn} flex-1`}
            >
              <span>{copy.requestQuote}</span>
              <ArrowUpRight size={17} aria-hidden="true" className="shrink-0" />
            </a>
            {primaryQuote.channel !== "phone" && telHref && (
              <a
                href={telHref}
                aria-label={`${copy.channelPhone} ${formattedPhone}`}
                className={`${styles.secondaryBtn} shrink-0 px-3.5`}
              >
                <Phone size={17} aria-hidden="true" />
              </a>
            )}
          </div>
        </DemoMobileDock>
      )}
    </div>
  );
}
