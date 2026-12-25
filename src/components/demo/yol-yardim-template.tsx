import React from "react";
import { Phone } from "lucide-react";
import { DemoActionButtons } from "./shared/demo-action-buttons";
import { DemoContactFooter } from "./shared/demo-contact-footer";
import { DemoMobileDock } from "./shared/demo-mobile-dock";
import { DemoSiteHeader } from "./shared/demo-site-header";
import { YolYardimCoverage } from "./yol-yardim/yol-yardim-coverage";
import { YolYardimAbout, YolYardimVehicles } from "./yol-yardim/yol-yardim-details";
import { YolYardimProcess, YolYardimSafety } from "./yol-yardim/yol-yardim-guide";
import { YolYardimHero } from "./yol-yardim/yol-yardim-hero";
import { YolYardimServices } from "./yol-yardim/yol-yardim-services";
import { buildYolYardimCssVars, buildYolYardimThemeTokens } from "./yol-yardim/yol-yardim-theme";
import styles from "./yol-yardim/yol-yardim.module.css";
import {
  buildTelHref,
  formatLocationLabel,
  type YolYardimDemoConfig,
} from "@/lib/growb-demo-types";

export interface YolYardimTemplateProps {
  config: YolYardimDemoConfig;
}

function RoadsideMark() {
  return (
    <svg viewBox="0 0 44 44" aria-hidden="true" className="h-9 w-9 shrink-0 sm:h-10 sm:w-10">
      <rect
        x="2"
        y="2"
        width="40"
        height="40"
        rx="10"
        fill="var(--yy-hero-call-bg)"
        fillOpacity="0.16"
        stroke="var(--yy-hero-accent)"
        strokeWidth="2"
      />
      <path
        d="M11 33 18.5 11h7L33 33"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M22 15v5M22 25v4"
        fill="none"
        stroke="var(--yy-hero-accent)"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function YolYardimTemplate({ config }: YolYardimTemplateProps) {
  const location = formatLocationLabel(config.city, config.district);
  const services = [...new Set(config.services)];
  const coverageAreas = [...new Set(config.coverageAreas)];
  const vehicleTypes = [...new Set(config.vehicleTypes ?? [])];
  const trustBadges = [...new Set(config.trustBadges ?? [])];
  const telHref = buildTelHref(config.phone);

  const workingHours = config.workingHours ?? (config.is24Hours ? "7 Gün 24 Saat" : undefined);

  const showServices = services.length > 0;
  const showCoverage = coverageAreas.length > 0;
  const showVehicles = vehicleTypes.length > 0;
  const showAbout = Boolean(config.aboutText || trustBadges.length > 0);

  // Alternate white / mist surfaces so adjacent sections always have a clean boundary.
  const sections: Array<"services" | "coverage" | "process" | "safety" | "vehicles" | "about"> = [
    ...(showServices ? (["services"] as const) : []),
    ...(showCoverage ? (["coverage"] as const) : []),
    "process",
    "safety",
    ...(showVehicles ? (["vehicles"] as const) : []),
    ...(showAbout ? (["about"] as const) : []),
  ];
  const surfaceOf = (key: (typeof sections)[number]): "white" | "mist" =>
    sections.indexOf(key) % 2 === 0 ? "white" : "mist";

  const headerNavItems = [
    ...(showServices ? [{ href: "#hizmetler", label: "Hizmetler" }] : []),
    ...(showCoverage ? [{ href: "#bolgeler", label: "Bölgeler" }] : []),
    { href: "#nasil-isler", label: "Nasıl işler?" },
    { href: "#guvenlik", label: "Güvenlik" },
    { href: "#iletisim", label: "İletişim" },
  ];

  const footerNavItems = [
    ...(showServices ? [{ href: "#hizmetler", label: "Hizmetler" }] : []),
    ...(showCoverage ? [{ href: "#bolgeler", label: "Bölgeler" }] : []),
    { href: "#nasil-isler", label: "Nasıl işler?" },
    { href: "#guvenlik", label: "Güvenlik" },
    ...(showVehicles ? [{ href: "#arac-turleri", label: "Araç türleri" }] : []),
    ...(showAbout ? [{ href: "#hakkimizda", label: "Hakkımızda" }] : []),
  ];

  const contact = {
    phone: config.phone,
    whatsappPhone: config.whatsappPhone,
    message: `Merhaba ${config.businessName}, yol yardım desteği için konumumu paylaşmak istiyorum.`,
  };

  const themeTokens = buildYolYardimThemeTokens(config.primaryColor, config.accentColor);
  const heroCallClasses =
    "border-[var(--yy-hero-call-bg)] bg-[var(--yy-hero-call-bg)] text-[var(--yy-hero-call-fg)] shadow-lg";
  const heroWhatsappClasses =
    themeTokens.heroCallBg === "#FFFFFF"
      ? "border-emerald-400/40 bg-[#14532d] text-white hover:bg-[#166534]"
      : "border-white/25 bg-white text-[#14532d] hover:bg-emerald-50";

  return (
    <div
      className={styles.page}
      style={buildYolYardimCssVars(config.primaryColor, config.accentColor)}
    >
      <div className="border-b border-white/10 bg-[var(--yy-night)]">
        <DemoSiteHeader
          tone="dark"
          mark={<RoadsideMark />}
          businessName={config.businessName}
          navItems={headerNavItems}
          action={
            telHref ? (
              <a
                href={telHref}
                aria-label={`Hemen Ara ${config.phone}`}
                className="hidden items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-sm font-bold tabular-nums text-white transition-colors hover:bg-white/20 xl:inline-flex"
              >
                <Phone size={15} aria-hidden="true" />
                <span>{config.phone}</span>
              </a>
            ) : undefined
          }
        />
      </div>

      <main id="main-content" className="flex-1">
        <YolYardimHero
          config={config}
          location={location}
          actions={
            <DemoActionButtons
              {...contact}
              callLabel={`Hemen Ara · ${config.phone}`}
              whatsappLabel="WhatsApp’tan Konum Gönder"
              whatsappAriaLabel="WhatsApp ile konum gönder"
              callClassName={heroCallClasses}
              whatsappClassName={heroWhatsappClasses}
            />
          }
        />

        {showServices && <YolYardimServices services={services} surface={surfaceOf("services")} />}

        {showCoverage && (
          <YolYardimCoverage
            areas={coverageAreas}
            city={config.city}
            surface={surfaceOf("coverage")}
          />
        )}

        <YolYardimProcess surface={surfaceOf("process")} />

        <YolYardimSafety surface={surfaceOf("safety")} />

        {showVehicles && (
          <YolYardimVehicles vehicleTypes={vehicleTypes} surface={surfaceOf("vehicles")} />
        )}

        {showAbout && (
          <YolYardimAbout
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
        workingHours={workingHours}
        fallbackNote="Bulunduğunuz noktayı ve aracın durumunu paylaşmak için doğrudan arayabilirsiniz."
        navItems={footerNavItems}
      >
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--demo-footer-accent)]">
            İletişim
          </p>
          <h2 className="mt-2.5 max-w-[16ch] text-white">Yolda kaldıysanız şimdi ulaşın.</h2>
          <p className="mt-4 max-w-[44ch] text-[15.5px] leading-[1.68] text-white/80">
            Bulunduğunuz konumu ve aracınızın durumunu paylaşın, yapılacak adımı doğrudan görüşelim.
          </p>
          <div className="mt-7 hidden md:block">
            <DemoActionButtons
              {...contact}
              callLabel={`Hemen Ara · ${config.phone}`}
              whatsappLabel="WhatsApp’tan Konum Gönder"
              whatsappAriaLabel="WhatsApp ile konum gönder"
              callClassName={heroCallClasses}
              whatsappClassName={heroWhatsappClasses}
            />
          </div>
        </div>
      </DemoContactFooter>

      <DemoMobileDock tone="dark">
        <DemoActionButtons
          {...contact}
          callPriority
          callLabel={config.whatsappPhone ? "Hemen Ara" : `Hemen Ara · ${config.phone}`}
          whatsappLabel="WhatsApp Konum"
          whatsappAriaLabel="WhatsApp ile konum gönder"
          callClassName={heroCallClasses}
          whatsappClassName={heroWhatsappClasses}
          className="flex flex-nowrap gap-2.5"
        />
      </DemoMobileDock>
    </div>
  );
}
