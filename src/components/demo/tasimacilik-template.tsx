import React from "react";
import { DemoHeadingSwash } from "./shared/demo-accent-strokes";
import { DemoActionButtons } from "./shared/demo-action-buttons";
import { DemoContactFooter } from "./shared/demo-contact-footer";
import { DemoMobileDock } from "./shared/demo-mobile-dock";
import { DemoSiteHeader } from "./shared/demo-site-header";
import { TasimacilikHero } from "./tasimacilik/tasimacilik-hero";
import { TasimacilikPrepGuide, TasimacilikProcess } from "./tasimacilik/tasimacilik-moving-guide";
import { TasimacilikRoutes } from "./tasimacilik/tasimacilik-routes";
import { movingServices, TasimacilikServices } from "./tasimacilik/tasimacilik-services";
import { TasimacilikStory } from "./tasimacilik/tasimacilik-story";
import styles from "./tasimacilik/tasimacilik.module.css";
import { buildDemoThemeCssVars } from "@/lib/demo-theme";
import { formatLocationLabel, type TasimacilikDemoConfig } from "@/lib/growb-demo-types";

function MovingMark() {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" className="w-10 shrink-0 sm:w-12">
      <path fill="currentColor" d="M3 14 24 2l21 12v22L24 47 3 36Z" />
      <path
        d="m3 14 21 11 21-11M24 25v22"
        fill="none"
        stroke="var(--demo-paper)"
        strokeWidth="2.5"
      />
      <path d="m10 10 7-4 21 12v11l-7 4V21Z" fill="var(--demo-accent)" />
    </svg>
  );
}

export function TasimacilikTemplate({ config }: { config: TasimacilikDemoConfig }) {
  const { services, badges } = movingServices(config);
  const routes = [...new Set(config.routes)];
  const location = formatLocationLabel(config.city, config.district);

  const showServices = services.length > 1;
  const showStory = Boolean(config.aboutText || config.fleetSummary || badges.length > 0);
  const showRoutes = routes.length > 0;
  const showPrepGuide = !showStory && !showRoutes;

  // Alternate section surfaces (white / paper) so adjacent bands never share the same background.
  const sections: Array<"services" | "story" | "process" | "prep" | "routes"> = [
    ...(showServices ? (["services"] as const) : []),
    ...(showStory ? (["story"] as const) : []),
    "process",
    ...(showPrepGuide ? (["prep"] as const) : []),
    ...(showRoutes ? (["routes"] as const) : []),
  ];
  const surfaceOf = (key: (typeof sections)[number]): "white" | "paper" =>
    sections.indexOf(key) % 2 === 0 ? "white" : "paper";

  const headerNavItems = [
    ...(showServices ? [{ href: "#hizmetler", label: "Hizmetlerimiz" }] : []),
    ...(showStory ? [{ href: "#hakkimizda", label: "Bizi tanıyın" }] : []),
    ...(!showServices || !showRoutes ? [{ href: "#nasil-ilerler", label: "Nasıl ilerler?" }] : []),
    ...(showRoutes ? [{ href: "#guzergahlar", label: "Güzergâhlar" }] : []),
    { href: "#iletisim", label: "İletişim" },
  ];

  const footerNavItems = [
    ...(showServices ? [{ href: "#hizmetler", label: "Hizmetlerimiz" }] : []),
    ...(showStory ? [{ href: "#hakkimizda", label: "Bizi tanıyın" }] : []),
    { href: "#nasil-ilerler", label: "Nasıl ilerler?" },
    ...(showPrepGuide ? [{ href: "#hazirlik", label: "Hazırlık" }] : []),
    ...(showRoutes ? [{ href: "#guzergahlar", label: "Güzergâhlar" }] : []),
  ];

  const contact = {
    phone: config.phone,
    whatsappPhone: config.whatsappPhone,
    message: "Merhaba, taşınmak için fiyat almak istiyorum. Hangi bilgileri paylaşmam gerekiyor?",
  };

  return (
    <div
      className={styles.page}
      style={buildDemoThemeCssVars(config.primaryColor, config.accentColor)}
    >
      <DemoSiteHeader
        mark={<MovingMark />}
        businessName={config.businessName}
        navItems={headerNavItems}
      />
      <main id="main-content">
        <TasimacilikHero
          location={location}
          tagline={config.tagline}
          service={!showServices ? services[0] : undefined}
        >
          <DemoActionButtons {...contact} />
        </TasimacilikHero>

        {showServices && (
          <TasimacilikServices services={services} surface={surfaceOf("services")} />
        )}

        {showStory && (
          <TasimacilikStory
            aboutText={config.aboutText}
            fleetSummary={config.fleetSummary}
            badges={badges}
            surface={surfaceOf("story")}
          />
        )}

        <TasimacilikProcess surface={surfaceOf("process")} />

        {showPrepGuide && <TasimacilikPrepGuide surface={surfaceOf("prep")} />}

        {showRoutes && <TasimacilikRoutes routes={routes} surface={surfaceOf("routes")} />}
      </main>

      <DemoContactFooter
        businessName={config.businessName}
        location={location}
        phone={config.phone}
        address={config.address}
        email={config.email}
        workingHours={config.workingHours}
        fallbackNote="Taşınma tarihinizi ve yeni adresinizi paylaşmak için doğrudan arayabilirsiniz."
        navItems={footerNavItems}
      >
        <div>
          <h2 className="max-w-[16ch] text-white">
            Taşınma planınızı birlikte <DemoHeadingSwash tone="dark">konuşalım.</DemoHeadingSwash>
          </h2>
          <p className="mt-5 max-w-[44ch] text-[15.5px] leading-[1.68] text-white/80">
            Nereden nereye taşınacağınızı ve uygun gününüzü paylaşın, gerisini birlikte
            netleştirelim.
          </p>
          <div className="mt-7 hidden md:block">
            <DemoActionButtons {...contact} callLabel="Bizi ara" />
          </div>
        </div>
      </DemoContactFooter>

      <DemoMobileDock>
        <DemoActionButtons {...contact} />
      </DemoMobileDock>
    </div>
  );
}
