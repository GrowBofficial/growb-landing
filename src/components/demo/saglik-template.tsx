import React from "react";
import { MessageCircle, Phone } from "lucide-react";
import { DemoActionButtons } from "./shared/demo-action-buttons";
import { DemoContactFooter } from "./shared/demo-contact-footer";
import { DemoMobileDock } from "./shared/demo-mobile-dock";
import { DemoSiteHeader } from "./shared/demo-site-header";
import { SaglikAbout } from "./saglik/saglik-about";
import { SaglikFirstVisit } from "./saglik/saglik-first-visit";
import { SaglikHero } from "./saglik/saglik-hero";
import { SaglikLocationHours } from "./saglik/saglik-location-hours";
import { selectSaglikHeroPhoto } from "./saglik/saglik-media";
import { SaglikPeople } from "./saglik/saglik-people";
import { SaglikServices } from "./saglik/saglik-services";
import { buildSaglikCssVars } from "./saglik/saglik-theme";
import styles from "./saglik/saglik.module.css";
import {
  buildTelHref,
  buildWhatsAppHref,
  formatLocationLabel,
  type SaglikDemoConfig,
} from "@/lib/growb-demo-types";

export interface SaglikTemplateProps {
  config: SaglikDemoConfig;
}

function HealthcareMark() {
  return (
    <svg viewBox="0 0 44 44" aria-hidden="true" className="h-9 w-9 shrink-0 sm:h-10 sm:w-10">
      <rect
        x="2"
        y="2"
        width="40"
        height="40"
        rx="12"
        fill="var(--sg-soft-tint)"
        stroke="var(--demo-ink)"
        strokeOpacity="0.22"
        strokeWidth="1.5"
      />
      <path
        d="M22 12v20M12 22h20"
        stroke="var(--demo-ink)"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <circle cx="30" cy="14" r="3" fill="var(--demo-accent)" />
    </svg>
  );
}

export function SaglikTemplate({ config }: SaglikTemplateProps) {
  const location = formatLocationLabel(config.city, config.district);
  const services = [...new Set(config.services)];
  const people = config.people ?? [];
  const trustBadges = [...new Set(config.trustBadges ?? [])];

  const appointmentMessage = `Merhaba ${config.businessName}, randevu ve uygun saatler hakkında bilgi alabilir miyim?`;
  const telHref = buildTelHref(config.phone);
  const waHref = buildWhatsAppHref(config.whatsappPhone, appointmentMessage);
  const hasWhatsapp = Boolean(waHref);

  const heroPhoto = selectSaglikHeroPhoto(services);
  const showPeople = people.length > 0;
  const showAbout = Boolean(config.aboutText || trustBadges.length > 0);

  // Alternate white / linen bands cleanly so adjacent sections always have a clear calm boundary.
  const sections: Array<"services" | "people" | "firstVisit" | "about" | "location"> = [
    "services",
    ...(showPeople ? (["people"] as const) : []),
    "firstVisit",
    ...(showAbout ? (["about"] as const) : []),
    "location",
  ];
  const surfaceOf = (key: (typeof sections)[number]): "white" | "linen" =>
    sections.indexOf(key) % 2 === 0 ? "white" : "linen";

  const headerNavItems = [
    { href: "#hizmetler", label: "Hizmetler" },
    ...(showPeople
      ? [{ href: "#ekip", label: people.length === 1 ? "Tanışın" : "Ekibimiz" }]
      : [{ href: "#ilk-gorusme", label: "İlk Görüşme" }]),
    { href: "#ulasim", label: "Saatler & Konum" },
    { href: "#iletisim", label: "İletişim" },
  ];

  const footerNavItems = [
    { href: "#hizmetler", label: "Hizmetler" },
    ...(showPeople ? [{ href: "#ekip", label: people.length === 1 ? "Tanışın" : "Ekibimiz" }] : []),
    { href: "#ilk-gorusme", label: "İlk Görüşme" },
    ...(showAbout ? [{ href: "#hakkimizda", label: "Hakkımızda" }] : []),
    { href: "#ulasim", label: "Çalışma Saatleri ve Konum" },
  ];

  const contact = {
    phone: config.phone,
    whatsappPhone: config.whatsappPhone,
    message: appointmentMessage,
  };

  const primaryBtnClasses =
    "border-[var(--sg-cta-border)] bg-[var(--sg-cta-bg)] text-[var(--sg-cta-fg)] shadow-sm";
  const secondaryBtnClasses =
    "border-[var(--sg-secondary-border)] bg-white text-[var(--demo-ink)] hover:bg-[var(--sg-soft-tint)]";

  const footerPrimaryClasses =
    "border-[var(--sg-footer-cta-bg)] bg-[var(--sg-footer-cta-bg)] text-[var(--sg-footer-cta-fg)] shadow-sm";
  const footerSecondaryClasses = "border-white/45 bg-transparent text-white hover:bg-white/10";

  const headerAction = waHref ? (
    <a
      href={waHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp ile randevu iste"
      className="hidden items-center gap-2 rounded-full border border-[var(--sg-cta-border)] bg-[var(--sg-cta-bg)] px-4 py-2 text-sm font-bold text-[var(--sg-cta-fg)] transition-opacity hover:opacity-90 xl:inline-flex"
    >
      <MessageCircle size={16} aria-hidden="true" />
      <span>Randevu Al</span>
    </a>
  ) : telHref ? (
    <a
      href={telHref}
      aria-label={`Randevu için ara ${config.phone}`}
      className="hidden items-center gap-2 rounded-full border border-[var(--sg-cta-border)] bg-[var(--sg-cta-bg)] px-4 py-2 text-sm font-bold tabular-nums text-[var(--sg-cta-fg)] transition-opacity hover:opacity-90 xl:inline-flex"
    >
      <Phone size={15} aria-hidden="true" />
      <span>{config.phone}</span>
    </a>
  ) : undefined;

  return (
    <div
      className={styles.page}
      style={buildSaglikCssVars(config.primaryColor, config.accentColor)}
    >
      <div className="border-[#182226]/8 border-b bg-white">
        <DemoSiteHeader
          tone="light"
          mark={<HealthcareMark />}
          businessName={config.businessName}
          navItems={headerNavItems}
          action={headerAction}
        />
      </div>

      <main id="main-content" className="flex-1">
        <SaglikHero
          config={config}
          location={location}
          services={services}
          heroPhoto={heroPhoto}
          actions={
            <DemoActionButtons
              {...contact}
              primaryChannel={hasWhatsapp ? "whatsapp" : "phone"}
              whatsappLabel="WhatsApp ile Randevu Al"
              whatsappAriaLabel="WhatsApp ile randevu iste"
              callLabel={
                hasWhatsapp ? `Ara · ${config.phone}` : `Randevu İçin Ara · ${config.phone}`
              }
              whatsappClassName={primaryBtnClasses}
              callClassName={hasWhatsapp ? secondaryBtnClasses : primaryBtnClasses}
            />
          }
        />

        <SaglikServices services={services} surface={surfaceOf("services")} />

        {showPeople && <SaglikPeople people={people} surface={surfaceOf("people")} />}

        <SaglikFirstVisit hasWhatsapp={hasWhatsapp} surface={surfaceOf("firstVisit")} />

        {showAbout && (
          <SaglikAbout
            businessName={config.businessName}
            aboutText={config.aboutText}
            trustBadges={trustBadges}
            surface={surfaceOf("about")}
          />
        )}

        <SaglikLocationHours
          city={config.city}
          location={location}
          address={config.address}
          workingHours={config.workingHours}
          phone={config.phone}
          whatsappPhone={config.whatsappPhone}
          email={config.email}
          whatsappMessage={appointmentMessage}
          showLoungePhoto={!showAbout}
          surface={surfaceOf("location")}
        />
      </main>

      <DemoContactFooter
        businessName={config.businessName}
        location={location}
        phone={config.phone}
        address={config.address}
        email={config.email}
        workingHours={config.workingHours}
        fallbackNote="Uygun randevu saatlerini öğrenmek veya sorularınızı sormak için doğrudan arayabilirsiniz."
        navItems={footerNavItems}
      >
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--demo-footer-accent)]">
            İletişim
          </p>
          <h2 className="mt-2.5 max-w-[17ch] text-white">Randevu ve sorularınız için ulaşın.</h2>
          <p className="mt-4 max-w-[44ch] text-[15.5px] leading-[1.68] text-white/80">
            {hasWhatsapp
              ? "Müsait gün ve saatleri öğrenmek ya da ilk görüşme öncesinde aklınızdakileri sormak için bize yazabilir veya arayabilirsiniz."
              : "Müsait gün ve saatleri öğrenmek ya da ilk görüşme öncesinde aklınızdakileri sormak için bizi doğrudan arayabilirsiniz."}
          </p>
          <div className="mt-7 hidden md:block">
            <DemoActionButtons
              {...contact}
              primaryChannel={hasWhatsapp ? "whatsapp" : "phone"}
              whatsappLabel="WhatsApp ile Randevu Al"
              whatsappAriaLabel="WhatsApp ile randevu iste"
              callLabel={
                hasWhatsapp ? `Ara · ${config.phone}` : `Randevu İçin Ara · ${config.phone}`
              }
              whatsappClassName={footerPrimaryClasses}
              callClassName={hasWhatsapp ? footerSecondaryClasses : footerPrimaryClasses}
            />
          </div>
        </div>
      </DemoContactFooter>

      <DemoMobileDock tone="light">
        <DemoActionButtons
          {...contact}
          primaryChannel={hasWhatsapp ? "whatsapp" : "phone"}
          whatsappPriority={hasWhatsapp}
          callPriority={!hasWhatsapp}
          whatsappLabel="WhatsApp Randevu"
          whatsappAriaLabel="WhatsApp ile randevu iste"
          callLabel={hasWhatsapp ? "Ara" : `Randevu İçin Ara · ${config.phone}`}
          whatsappClassName={primaryBtnClasses}
          callClassName={hasWhatsapp ? secondaryBtnClasses : primaryBtnClasses}
          className="flex flex-nowrap gap-2.5"
        />
      </DemoMobileDock>
    </div>
  );
}
