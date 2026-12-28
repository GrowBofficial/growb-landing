import React from "react";
import { Phone } from "lucide-react";
import { DemoActionButtons } from "./shared/demo-action-buttons";
import { DemoContactFooter } from "./shared/demo-contact-footer";
import { DemoMobileDock } from "./shared/demo-mobile-dock";
import { DemoSiteHeader } from "./shared/demo-site-header";
import { YapiAbout } from "./yapi-is-makinesi/yapi-about";
import { YapiCoverage } from "./yapi-is-makinesi/yapi-coverage";
import { YapiHero } from "./yapi-is-makinesi/yapi-hero";
import { YapiMachines } from "./yapi-is-makinesi/yapi-machines";
import {
  buildYapiCopy,
  selectYapiHeroPhoto,
  selectYapiSpecialty,
} from "./yapi-is-makinesi/yapi-media";
import { YapiProcess } from "./yapi-is-makinesi/yapi-process";
import { YapiServices } from "./yapi-is-makinesi/yapi-services";
import { buildYapiCssVars } from "./yapi-is-makinesi/yapi-theme";
import styles from "./yapi-is-makinesi/yapi.module.css";
import {
  buildTelHref,
  buildWhatsAppHref,
  formatLocationLabel,
  type YapiIsMakinesiDemoConfig,
} from "@/lib/growb-demo-types";

export interface YapiIsMakinesiTemplateProps {
  config: YapiIsMakinesiDemoConfig;
}

function ConstructionMark() {
  return (
    <svg viewBox="0 0 44 44" aria-hidden="true" className="h-9 w-9 shrink-0 sm:h-10 sm:w-10">
      <rect x="2" y="2" width="40" height="40" fill="#171513" />
      <rect x="9" y="10" width="26" height="5" fill="#FFFFFF" />
      <rect x="19.5" y="15" width="5" height="19" fill="#FFFFFF" />
      <rect x="9" y="29" width="26" height="5" fill="#FFFFFF" />
      <rect x="29" y="18" width="6" height="6" fill="var(--ym-top-bar)" />
    </svg>
  );
}

export function YapiIsMakinesiTemplate({ config }: YapiIsMakinesiTemplateProps) {
  const location = formatLocationLabel(config.city, config.district);
  const services = [...new Set(config.services)];
  const machines = [...new Set(config.machines ?? [])];
  const coverageAreas = [...new Set(config.coverageAreas)];
  const trustBadges = [...new Set(config.trustBadges ?? [])];

  const specialty = selectYapiSpecialty(services, machines);
  const heroPhoto = selectYapiHeroPhoto(services, machines);

  const telHref = buildTelHref(config.phone);
  const hasWhatsapp = Boolean(buildWhatsAppHref(config.whatsappPhone));
  const copy = buildYapiCopy(specialty, config.businessName, config.hasFreeSurvey, hasWhatsapp);

  const showMachines = machines.length > 0;
  const showAbout = Boolean(config.aboutText || trustBadges.length > 0);

  // Alternate white / raw-concrete surfaces so adjacent sections always have a clear structural boundary.
  const sections: Array<"services" | "machines" | "coverage" | "process" | "about"> = [
    "services",
    ...(showMachines ? (["machines"] as const) : []),
    "coverage",
    "process",
    ...(showAbout ? (["about"] as const) : []),
  ];
  const surfaceOf = (key: (typeof sections)[number]): "white" | "concrete" =>
    sections.indexOf(key) % 2 === 0 ? "white" : "concrete";

  const headerNavItems = [
    { href: "#hizmetler", label: "Hizmetler" },
    ...(showMachines ? [{ href: "#makineler", label: "Makineler" }] : []),
    { href: "#bolgeler", label: "Bölgeler" },
    { href: "#surec", label: "Nasıl ilerler?" },
    { href: "#iletisim", label: "İletişim" },
  ];

  const footerNavItems = [
    { href: "#hizmetler", label: "Hizmetler" },
    ...(showMachines ? [{ href: "#makineler", label: "Makineler" }] : []),
    { href: "#bolgeler", label: "Çalışma Bölgeleri" },
    { href: "#surec", label: "İş Süreci" },
    ...(showAbout ? [{ href: "#hakkimizda", label: "Hakkımızda" }] : []),
  ];

  const contact = {
    phone: config.phone,
    whatsappPhone: config.whatsappPhone,
    message: copy.whatsappMessage,
  };

  const primaryCallClasses =
    "border-[var(--ym-cta-border)] bg-[var(--ym-cta-bg)] text-[var(--ym-cta-fg)] shadow-sm";
  const secondaryWhatsappClasses =
    "border-[var(--ym-secondary-border)] bg-white text-[#141210] hover:bg-[var(--ym-stone)]";

  const footerCallClasses =
    "border-[var(--ym-footer-cta-bg)] bg-[var(--ym-footer-cta-bg)] text-[var(--ym-footer-cta-fg)] shadow-sm";
  const footerWhatsappClasses = "border-white/50 bg-transparent text-white hover:bg-white/10";

  const headerAction = telHref ? (
    <a
      href={telHref}
      aria-label={`Hemen Ara ${config.phone}`}
      className="hidden items-center gap-2 rounded-[3px] border border-[var(--ym-cta-border)] bg-[var(--ym-cta-bg)] px-4 py-2 text-sm font-extrabold tabular-nums text-[var(--ym-cta-fg)] transition-opacity hover:opacity-90 xl:inline-flex"
    >
      <Phone size={15} aria-hidden="true" />
      <span>{config.phone}</span>
    </a>
  ) : undefined;

  return (
    <div className={styles.page} style={buildYapiCssVars(config.primaryColor, config.accentColor)}>
      <div className={styles.topStripe}>
        <DemoSiteHeader
          tone="light"
          mark={<ConstructionMark />}
          businessName={config.businessName}
          navItems={headerNavItems}
          action={headerAction}
        />
      </div>

      <main id="main-content" className="flex-1">
        <YapiHero
          config={config}
          location={location}
          sectorEyebrow={copy.sectorEyebrow}
          services={services}
          machinesCount={machines.length}
          areasCount={coverageAreas.length}
          hasWhatsapp={hasWhatsapp}
          heroPhoto={heroPhoto}
          actions={
            <DemoActionButtons
              {...contact}
              shape="rect"
              primaryChannel="phone"
              callLabel={`Ara · ${config.phone}`}
              whatsappLabel="WhatsApp’tan Fotoğraf"
              whatsappAriaLabel="WhatsApp ile alanın fotoğrafını gönder"
              callClassName={primaryCallClasses}
              whatsappClassName={secondaryWhatsappClasses}
            />
          }
        />

        <YapiServices
          services={services}
          intro={copy.servicesIntro}
          surface={surfaceOf("services")}
        />

        {showMachines && <YapiMachines machines={machines} surface={surfaceOf("machines")} />}

        <YapiCoverage
          areas={coverageAreas}
          city={config.city}
          hasFreeSurvey={config.hasFreeSurvey}
          surface={surfaceOf("coverage")}
        />

        <YapiProcess
          intro={copy.processIntro}
          steps={copy.processSteps}
          siteNotes={copy.siteNotes}
          showDetailPhoto={!showAbout}
          surface={surfaceOf("process")}
        />

        {showAbout && (
          <YapiAbout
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
            ? "Yapılacak işi ve yeri paylaşmak için doğrudan arayabilir veya fotoğraf gönderebilirsiniz."
            : "Yapılacak işi ve yeri paylaşmak için doğrudan arayabilirsiniz."
        }
        navItems={footerNavItems}
      >
        <div>
          <p className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-[var(--demo-footer-accent)]">
            İletişim
          </p>
          <h2 className="mt-2.5 max-w-[17ch] text-white">{copy.footerHeading}</h2>
          <p className="mt-4 max-w-[44ch] text-[15.5px] leading-[1.68] text-white/80">
            {copy.footerBody}
          </p>
          <div className="mt-7 hidden md:block">
            <DemoActionButtons
              {...contact}
              shape="rect"
              primaryChannel="phone"
              callLabel={`Ara · ${config.phone}`}
              whatsappLabel="WhatsApp’tan Fotoğraf"
              whatsappAriaLabel="WhatsApp ile alanın fotoğrafını gönder"
              callClassName={footerCallClasses}
              whatsappClassName={footerWhatsappClasses}
            />
          </div>
        </div>
      </DemoContactFooter>

      <DemoMobileDock tone="light">
        <DemoActionButtons
          {...contact}
          shape="rect"
          primaryChannel="phone"
          callPriority
          callLabel={hasWhatsapp ? "Hemen Ara" : `Hemen Ara · ${config.phone}`}
          whatsappLabel="Fotoğraf Gönder"
          whatsappAriaLabel="WhatsApp ile alanın fotoğrafını gönder"
          callClassName={primaryCallClasses}
          whatsappClassName={secondaryWhatsappClasses}
          className="flex flex-nowrap gap-2.5"
        />
      </DemoMobileDock>
    </div>
  );
}
