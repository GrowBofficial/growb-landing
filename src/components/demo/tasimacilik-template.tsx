import React from "react";
import { DemoContactFooter } from "@/components/demo/shared/demo-contact-footer";
import { DemoMobileActionBar } from "@/components/demo/shared/demo-mobile-action-bar";
import { DemoSiteHeader, type DemoNavItem } from "@/components/demo/shared/demo-site-header";
import { TasimacilikAbout } from "@/components/demo/tasimacilik/tasimacilik-about";
import { buildTasimacilikWhatsAppMessage } from "@/components/demo/tasimacilik/tasimacilik-helpers";
import { TasimacilikHero } from "@/components/demo/tasimacilik/tasimacilik-hero";
import { TasimacilikProcess } from "@/components/demo/tasimacilik/tasimacilik-process";
import { TasimacilikRoutesFleet } from "@/components/demo/tasimacilik/tasimacilik-routes-fleet";
import { TasimacilikServices } from "@/components/demo/tasimacilik/tasimacilik-services";
import { buildDemoThemeCssVars } from "@/lib/demo-theme";
import {
  buildMailtoHref,
  buildTelHref,
  buildWhatsAppHref,
  formatLocationLabel,
  type TasimacilikDemoConfig,
} from "@/lib/growb-demo-types";

export interface TasimacilikTemplateProps {
  config: TasimacilikDemoConfig;
}

export function TasimacilikTemplate({ config }: TasimacilikTemplateProps) {
  const locationLabel = formatLocationLabel(config.city, config.district);
  const themeVars = buildDemoThemeCssVars(config.primaryColor, config.accentColor);

  const telHref = buildTelHref(config.phone);
  const whatsappHref = buildWhatsAppHref(
    config.whatsappPhone,
    buildTasimacilikWhatsAppMessage(config.businessName)
  );
  const mailtoHref = buildMailtoHref(
    config.email,
    `${config.businessName} Taşımacılık Teklif Talebi`
  );

  const hasServices = config.serviceModes.length > 0;
  const hasRoutes = config.routes.length > 0;

  let sectionNum = 0;
  const nextSectionIndex = () => {
    sectionNum += 1;
    return `#${String(sectionNum).padStart(2, "0")}`;
  };

  const servicesIndex = hasServices ? nextSectionIndex() : "";
  const processIndex = nextSectionIndex();
  const routesIndex = nextSectionIndex();
  const aboutIndex = nextSectionIndex();
  const contactIndex = nextSectionIndex();

  const navItems: DemoNavItem[] = [
    ...(hasServices ? [{ href: "#hizmetler", label: "Hizmetler" }] : []),
    { href: "#surec", label: "Taşınma Süreci" },
    { href: "#guzergahlar", label: hasRoutes ? "Güzergâhlar" : "Planlama" },
    { href: "#hakkimizda", label: config.aboutText ? "Hakkımızda" : "Teklif Rehberi" },
    { href: "#iletisim", label: "İletişim" },
  ];

  return (
    <div
      style={themeVars}
      className="min-h-dvh overflow-x-clip bg-[#F6F4EF] pb-20 text-[#14181F] antialiased md:pb-0"
    >
      <DemoSiteHeader
        businessName={config.businessName}
        locationLabel={locationLabel}
        workingHours={config.workingHours}
        phone={config.phone}
        telHref={telHref}
        whatsappHref={whatsappHref}
        navItems={navItems}
        primaryCtaLabel="Teklif Al"
      />

      <main id="main-content">
        <TasimacilikHero
          config={config}
          locationLabel={locationLabel}
          telHref={telHref}
          whatsappHref={whatsappHref}
          mailtoHref={mailtoHref}
          exploreHref={hasServices ? "#hizmetler" : "#surec"}
        />

        {hasServices && (
          <TasimacilikServices
            sectionIndex={servicesIndex}
            config={config}
            locationLabel={locationLabel}
            telHref={telHref}
          />
        )}

        <TasimacilikProcess
          sectionIndex={processIndex}
          config={config}
          telHref={telHref}
          whatsappHref={whatsappHref}
        />

        <TasimacilikRoutesFleet
          sectionIndex={routesIndex}
          config={config}
          locationLabel={locationLabel}
          telHref={telHref}
          whatsappHref={whatsappHref}
        />

        <TasimacilikAbout
          sectionIndex={aboutIndex}
          config={config}
          locationLabel={locationLabel}
          telHref={telHref}
          whatsappHref={whatsappHref}
        />
      </main>

      <DemoContactFooter
        sectionIndex={contactIndex}
        businessName={config.businessName}
        locationLabel={locationLabel}
        heading="Taşınma tarihinizi birlikte planlayalım."
        lead="Çıkış ve varış adresinizi, kat durumunu ve taşınma tarihinizi paylaşın; ihtiyacınıza uygun planlama ve fiyat bilgisi için doğrudan görüşelim."
        phone={config.phone}
        telHref={telHref}
        whatsappHref={whatsappHref}
        email={config.email}
        mailtoHref={mailtoHref}
        address={config.address}
        workingHours={config.workingHours}
        workingHoursFallback="Randevulu ve planlı taşıma hizmeti"
        navItems={navItems}
        callLabel="Hemen Ara"
        whatsappLabel="WhatsApp Fiyat Sor"
      />

      <DemoMobileActionBar
        telHref={telHref}
        whatsappHref={whatsappHref}
        callLabel="Teklif Al"
        whatsappLabel="WhatsApp"
      />
    </div>
  );
}
