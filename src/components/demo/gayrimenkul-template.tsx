import React from "react";
import { MessageCircle, Phone } from "lucide-react";
import { DemoActionButtons } from "./shared/demo-action-buttons";
import { DemoContactFooter } from "./shared/demo-contact-footer";
import { DemoMobileDock } from "./shared/demo-mobile-dock";
import { DemoSiteHeader } from "./shared/demo-site-header";
import { GayrimenkulAbout } from "./gayrimenkul/gayrimenkul-about";
import { GayrimenkulAreas } from "./gayrimenkul/gayrimenkul-areas";
import { ArchitectureMark, GayrimenkulHero } from "./gayrimenkul/gayrimenkul-hero";
import { GayrimenkulListings } from "./gayrimenkul/gayrimenkul-listings";
import {
  buildGayrimenkulCopy,
  selectGayrimenkulHeroPhoto,
  selectGayrimenkulSpecialty,
} from "./gayrimenkul/gayrimenkul-media";
import { GayrimenkulOwnerGuide } from "./gayrimenkul/gayrimenkul-owner-guide";
import { GayrimenkulServices } from "./gayrimenkul/gayrimenkul-services";
import { buildGayrimenkulCssVars } from "./gayrimenkul/gayrimenkul-theme";
import styles from "./gayrimenkul/gayrimenkul.module.css";
import {
  buildTelHref,
  buildWhatsAppHref,
  formatLocationLabel,
  type GayrimenkulDemoConfig,
} from "@/lib/growb-demo-types";

export interface GayrimenkulTemplateProps {
  config: GayrimenkulDemoConfig;
}

export function GayrimenkulTemplate({ config }: GayrimenkulTemplateProps) {
  const location = formatLocationLabel(config.city, config.district);
  const services = [...new Set(config.services)];
  const coverageAreas = [...new Set(config.coverageAreas)];
  const listings = config.listings ?? [];
  const trustBadges = [...new Set(config.trustBadges ?? [])];

  const specialty = selectGayrimenkulSpecialty(services);
  const heroPhoto = selectGayrimenkulHeroPhoto(services);

  const telHref = buildTelHref(config.phone);
  const hasWhatsapp = Boolean(buildWhatsAppHref(config.whatsappPhone));
  const copy = buildGayrimenkulCopy(specialty, config.businessName, config.city, hasWhatsapp);
  const waHref = buildWhatsAppHref(config.whatsappPhone, copy.whatsappMessage);

  const showListings = listings.length > 0;
  const showAbout = Boolean(config.aboutText || trustBadges.length > 0);

  // Hero sits on warm alabaster; subsequent sections alternate crisp white / alabaster.
  const sections: Array<"listings" | "services" | "areas" | "owner" | "about"> = [
    ...(showListings ? (["listings"] as const) : []),
    "services",
    "areas",
    "owner",
    ...(showAbout ? (["about"] as const) : []),
  ];
  const surfaceOf = (key: (typeof sections)[number]): "white" | "alabaster" =>
    sections.indexOf(key) % 2 === 0 ? "white" : "alabaster";

  const headerNavItems = [
    ...(showListings ? [{ href: "#portfoy", label: "Portföy" }] : []),
    { href: "#hizmetler", label: "Hizmetler" },
    { href: "#bolgeler", label: "Bölgeler" },
    { href: "#mulk-sahipleri", label: "Mülk Sahipleri" },
    { href: "#iletisim", label: "İletişim" },
  ];

  const footerNavItems = [
    ...(showListings ? [{ href: "#portfoy", label: "Güncel Portföy" }] : []),
    { href: "#hizmetler", label: "Hizmetler" },
    { href: "#bolgeler", label: "Çalışma Bölgeleri" },
    { href: "#mulk-sahipleri", label: "Mülk Sahipleri" },
    ...(showAbout ? [{ href: "#hakkimizda", label: "Hakkımızda" }] : []),
  ];

  const contact = {
    phone: config.phone,
    whatsappPhone: config.whatsappPhone,
    message: copy.whatsappMessage,
  };

  const primaryBtnClasses =
    "border-[var(--gm-cta-border)] bg-[var(--gm-cta-bg)] text-[var(--gm-cta-fg)] shadow-sm";
  const secondaryBtnClasses =
    "border-[var(--gm-secondary-border)] bg-white text-[var(--demo-ink)] hover:bg-[var(--gm-tint)]";

  const footerPrimaryClasses =
    "border-[var(--gm-footer-cta-bg)] bg-[var(--gm-footer-cta-bg)] text-[var(--gm-footer-cta-fg)] shadow-sm";
  const footerSecondaryClasses = "border-white/45 bg-transparent text-white hover:bg-white/10";

  const headerAction = waHref ? (
    <a
      href={waHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp ile iletişime geç"
      className="hidden items-center gap-2 rounded-[2px] border border-[var(--gm-cta-border)] bg-[var(--gm-cta-bg)] px-4 py-2 text-[13.5px] font-semibold text-[var(--gm-cta-fg)] transition-opacity hover:opacity-90 xl:inline-flex"
    >
      <MessageCircle size={15} aria-hidden="true" />
      <span>WhatsApp’tan Yaz</span>
    </a>
  ) : telHref ? (
    <a
      href={telHref}
      aria-label={`Ara ${config.phone}`}
      className="hidden items-center gap-2 rounded-[2px] border border-[var(--gm-cta-border)] bg-[var(--gm-cta-bg)] px-4 py-2 text-[13.5px] font-semibold tabular-nums text-[var(--gm-cta-fg)] transition-opacity hover:opacity-90 xl:inline-flex"
    >
      <Phone size={15} aria-hidden="true" />
      <span>{config.phone}</span>
    </a>
  ) : undefined;

  return (
    <div
      className={styles.page}
      style={buildGayrimenkulCssVars(config.primaryColor, config.accentColor)}
    >
      <div className="border-[#191816]/12 border-b bg-white">
        <DemoSiteHeader
          tone="light"
          mark={<ArchitectureMark />}
          businessName={config.businessName}
          navItems={headerNavItems}
          action={headerAction}
        />
      </div>

      <main id="main-content" className="flex-1">
        <GayrimenkulHero
          config={config}
          location={location}
          sectorEyebrow={copy.sectorEyebrow}
          listingsCount={listings.length}
          areasCount={coverageAreas.length}
          heroPhoto={heroPhoto}
          actions={
            <DemoActionButtons
              {...contact}
              shape="rect"
              primaryChannel={hasWhatsapp ? "whatsapp" : "phone"}
              whatsappLabel="WhatsApp’tan Yaz"
              whatsappAriaLabel="WhatsApp ile danışmana yaz"
              callLabel={hasWhatsapp ? `Ara · ${config.phone}` : `Danışmanı Ara · ${config.phone}`}
              whatsappClassName={primaryBtnClasses}
              callClassName={hasWhatsapp ? secondaryBtnClasses : primaryBtnClasses}
            />
          }
        />

        {showListings && (
          <GayrimenkulListings
            businessName={config.businessName}
            listings={listings}
            phone={config.phone}
            whatsappPhone={config.whatsappPhone}
            surface={surfaceOf("listings")}
          />
        )}

        <GayrimenkulServices
          services={services}
          intro={copy.servicesIntro}
          surface={surfaceOf("services")}
        />

        <GayrimenkulAreas
          areas={coverageAreas}
          intro={copy.areasIntro}
          surface={surfaceOf("areas")}
        />

        <GayrimenkulOwnerGuide
          intro={copy.ownerIntro}
          prepItems={copy.ownerPrepItems}
          steps={copy.ownerSteps}
          phone={config.phone}
          whatsappPhone={config.whatsappPhone}
          ownerWhatsappMessage={copy.ownerWhatsappMessage}
          showOfficePhoto={!showAbout}
          surface={surfaceOf("owner")}
        />

        {showAbout && (
          <GayrimenkulAbout
            businessName={config.businessName}
            aboutText={config.aboutText}
            trustBadges={trustBadges}
            surface={surfaceOf("about")}
          />
        )}
      </main>

      <DemoContactFooter
        businessName={config.businessName}
        location={location}
        phone={config.phone}
        address={config.address}
        email={config.email}
        workingHours={config.workingHours}
        fallbackNote={
          hasWhatsapp
            ? "Güncel portföy veya mülkünüz hakkında görüşmek için WhatsApp’tan yazabilir ya da doğrudan arayabilirsiniz."
            : "Güncel portföy veya mülkünüz hakkında görüşmek için doğrudan arayabilirsiniz."
        }
        navItems={footerNavItems}
      >
        <div>
          <p className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-[var(--demo-footer-accent)]">
            İletişim
          </p>
          <h2 className="mt-3 max-w-[18ch] text-white">{copy.footerHeading}</h2>
          <p className="mt-4 max-w-[44ch] text-[15.5px] leading-[1.7] text-white/80">
            {copy.footerBody}
          </p>
          <div className="mt-7 hidden md:block">
            <DemoActionButtons
              {...contact}
              shape="rect"
              primaryChannel={hasWhatsapp ? "whatsapp" : "phone"}
              whatsappLabel="WhatsApp’tan Yaz"
              whatsappAriaLabel="WhatsApp ile danışmana yaz"
              callLabel={hasWhatsapp ? `Ara · ${config.phone}` : `Danışmanı Ara · ${config.phone}`}
              whatsappClassName={footerPrimaryClasses}
              callClassName={hasWhatsapp ? footerSecondaryClasses : footerPrimaryClasses}
            />
          </div>
        </div>
      </DemoContactFooter>

      <DemoMobileDock tone="light">
        <DemoActionButtons
          {...contact}
          shape="rect"
          primaryChannel={hasWhatsapp ? "whatsapp" : "phone"}
          whatsappPriority={hasWhatsapp}
          callPriority={!hasWhatsapp}
          whatsappLabel="WhatsApp’tan Yaz"
          whatsappAriaLabel="WhatsApp ile danışmana yaz"
          callLabel={hasWhatsapp ? "Ara" : `Ara · ${config.phone}`}
          whatsappClassName={primaryBtnClasses}
          callClassName={hasWhatsapp ? secondaryBtnClasses : primaryBtnClasses}
          className="flex flex-nowrap gap-2.5"
        />
      </DemoMobileDock>
    </div>
  );
}
