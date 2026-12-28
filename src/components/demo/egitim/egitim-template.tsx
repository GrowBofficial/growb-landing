import React from "react";
import {
  buildTelHref,
  buildWhatsAppHref,
  formatLocationLabel,
  type EgitimDemoConfig,
} from "@/lib/growb-demo-types";
import { DemoActionButtons } from "../shared/demo-action-buttons";
import { DemoMobileDock } from "../shared/demo-mobile-dock";
import { EgitimAbout } from "./egitim-about";
import { EgitimBoardHero } from "./egitim-board-hero";
import { EgitimHeader, type EgitimHeaderNavItem } from "./egitim-header";
import { EgitimOverview } from "./egitim-overview";
import { EgitimPlaceContact } from "./egitim-place-contact";
import { EgitimStartPath } from "./egitim-start-path";
import { EgitimTeachers } from "./egitim-teachers";
import { buildEgitimCssVars } from "./egitim-theme";
import { EgitimTrialBand } from "./egitim-trial-band";
import styles from "./egitim.module.css";

export interface EgitimTemplateProps {
  config: EgitimDemoConfig;
}

export function EgitimTemplate({ config }: EgitimTemplateProps) {
  const location = formatLocationLabel(config.city, config.district);
  const courses = [...new Set(config.courses)];
  const ageGroups = [...new Set(config.ageGroups ?? [])];
  const lessonFormats = [...new Set(config.lessonFormats ?? [])];
  const people = config.people ?? [];
  const trustBadges = [...new Set(config.trustBadges ?? [])];

  const primaryLabel = config.hasTrialLesson ? "Deneme dersi iste" : "Bilgi al";
  const contactMessage = config.hasTrialLesson
    ? `Merhaba ${config.businessName}, programlarınız ve deneme dersi hakkında bilgi alabilir miyim?`
    : `Merhaba ${config.businessName}, eğitim programlarınız hakkında bilgi alabilir miyim?`;

  const telHref = buildTelHref(config.phone);
  const waHref = buildWhatsAppHref(config.whatsappPhone, contactMessage);
  const hasWhatsapp = Boolean(waHref);
  const primaryHref = waHref ?? telHref;

  const showOverview = ageGroups.length > 0 || lessonFormats.length > 0;
  const showTeachers = people.length > 0;
  const showAbout = Boolean(config.aboutText || trustBadges.length > 0);

  const headerNavItems: EgitimHeaderNavItem[] = [
    { href: "#programlar", label: "Programlar" },
    ...(showTeachers
      ? [{ href: "#egitmenler", label: "Eğitmenler" }]
      : showOverview
        ? [{ href: "#kimler-icin", label: "Kimler için?" }]
        : config.hasTrialLesson
          ? [{ href: "#deneme-dersi", label: "Deneme dersi" }]
          : []),
    { href: "#nasil-baslar", label: "Nasıl başlar?" },
    { href: "#iletisim", label: "İletişim" },
  ];

  const colophonNavItems: EgitimHeaderNavItem[] = [
    { href: "#programlar", label: "Programlar" },
    ...(showOverview ? [{ href: "#kimler-icin", label: "Kimler için?" }] : []),
    ...(config.hasTrialLesson ? [{ href: "#deneme-dersi", label: "Deneme dersi" }] : []),
    ...(showTeachers ? [{ href: "#egitmenler", label: "Eğitmenler" }] : []),
    { href: "#nasil-baslar", label: "Nasıl başlar?" },
    ...(showAbout ? [{ href: "#hakkimizda", label: "Hakkımızda" }] : []),
    { href: "#iletisim", label: "Yer & İletişim" },
  ];

  const dockPrimaryClasses =
    "!rounded-2xl border-[var(--eg-cta-border)] bg-[var(--eg-cta-bg)] text-[var(--eg-cta-fg)] shadow-sm";
  const dockSecondaryClasses =
    "!rounded-2xl border-[var(--eg-secondary-border)] bg-white text-[var(--eg-primary-ink)]";

  return (
    <div
      className={styles.page}
      style={buildEgitimCssVars(config.primaryColor, config.accentColor)}
    >
      <EgitimHeader
        businessName={config.businessName}
        location={location}
        navItems={headerNavItems}
        primaryLabel={primaryLabel}
        primaryHref={primaryHref}
        primaryIsWhatsapp={hasWhatsapp}
        phone={config.phone}
      />

      <main id="main-content" className="flex-1">
        <EgitimBoardHero
          businessName={config.businessName}
          tagline={config.tagline}
          location={location}
          courses={courses}
          phone={config.phone}
          whatsappPhone={config.whatsappPhone}
          hasTrialLesson={config.hasTrialLesson}
          primaryLabel={primaryLabel}
        />

        {showOverview && <EgitimOverview ageGroups={ageGroups} lessonFormats={lessonFormats} />}

        {config.hasTrialLesson && (
          <EgitimTrialBand
            businessName={config.businessName}
            phone={config.phone}
            whatsappPhone={config.whatsappPhone}
            hasWhatsapp={hasWhatsapp}
            contrastWithPoster={!showOverview && courses.length === 1}
          />
        )}

        {showTeachers && <EgitimTeachers people={people} />}

        <EgitimStartPath hasTrialLesson={config.hasTrialLesson} hasWhatsapp={hasWhatsapp} />

        {showAbout && (
          <EgitimAbout
            businessName={config.businessName}
            aboutText={config.aboutText}
            trustBadges={trustBadges}
          />
        )}
      </main>

      <EgitimPlaceContact
        businessName={config.businessName}
        city={config.city}
        location={location}
        address={config.address}
        workingHours={config.workingHours}
        phone={config.phone}
        whatsappPhone={config.whatsappPhone}
        email={config.email}
        hasTrialLesson={config.hasTrialLesson}
        hasWhatsapp={hasWhatsapp}
        primaryLabel={primaryLabel}
        contactMessage={contactMessage}
        navItems={colophonNavItems}
      />

      <DemoMobileDock tone="light">
        <DemoActionButtons
          phone={config.phone}
          whatsappPhone={config.whatsappPhone}
          message={contactMessage}
          primaryChannel={hasWhatsapp ? "whatsapp" : "phone"}
          whatsappPriority={hasWhatsapp}
          callPriority={!hasWhatsapp}
          whatsappLabel={primaryLabel}
          whatsappAriaLabel={`WhatsApp ile ${primaryLabel}`}
          callLabel={hasWhatsapp ? "Ara" : `${primaryLabel} · ${config.phone}`}
          whatsappClassName={dockPrimaryClasses}
          callClassName={hasWhatsapp ? dockSecondaryClasses : dockPrimaryClasses}
          className="flex flex-nowrap gap-2.5"
        />
      </DemoMobileDock>
    </div>
  );
}
