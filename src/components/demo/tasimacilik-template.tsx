import React from "react";
import { DemoActionButtons } from "./shared/demo-action-buttons";
import { DemoContactFooter } from "./shared/demo-contact-footer";
import { DemoSiteHeader } from "./shared/demo-site-header";
import { TasimacilikHero } from "./tasimacilik/tasimacilik-hero";
import {
  movingServices,
  TasimacilikRoutes,
  TasimacilikServices,
} from "./tasimacilik/tasimacilik-services";
import styles from "./tasimacilik/tasimacilik.module.css";
import { buildDemoThemeCssVars } from "@/lib/demo-theme";
import {
  buildMailtoHref,
  formatLocationLabel,
  type TasimacilikDemoConfig,
} from "@/lib/growb-demo-types";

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
  const showServices =
    services.length !== 1 || !!(config.aboutText || config.fleetSummary || badges.length);
  const showContact = !!(config.address || config.workingHours || buildMailtoHref(config.email));
  const navItems = [
    ...(showServices
      ? [{ href: "#hizmetler", label: services.length ? "Hizmetlerimiz" : "Hakkımızda" }]
      : []),
    ...(routes.length ? [{ href: "#guzergahlar", label: "Güzergâhlar" }] : []),
    ...(showContact ? [{ href: "#iletisim", label: "İletişim" }] : []),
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
        navItems={navItems}
      />
      <main id="main-content">
        <TasimacilikHero
          location={formatLocationLabel(config.city, config.district)}
          tagline={config.tagline}
          service={!showServices ? services[0] : undefined}
        >
          <DemoActionButtons {...contact} />
        </TasimacilikHero>
        {showServices && (
          <TasimacilikServices services={services} badges={badges} config={config} />
        )}
        {routes.length > 0 && <TasimacilikRoutes routes={routes} />}
      </main>
      {showContact && (
        <DemoContactFooter
          address={config.address}
          email={config.email}
          workingHours={config.workingHours}
        >
          <div>
            <h2>İletişim</h2>
            <div className="mt-6 hidden md:block">
              <DemoActionButtons {...contact} callLabel="Bizi ara" />
            </div>
          </div>
        </DemoContactFooter>
      )}
      <div className={styles.dock}>
        <DemoActionButtons {...contact} />
      </div>
    </div>
  );
}
