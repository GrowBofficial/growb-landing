import React from "react";
import { MessageCircle, Phone } from "lucide-react";
import { DemoActionButtons } from "./shared/demo-action-buttons";
import { DemoContactFooter } from "./shared/demo-contact-footer";
import { DemoMobileDock } from "./shared/demo-mobile-dock";
import { DemoSiteHeader } from "./shared/demo-site-header";
import { DisAbout } from "./dis-klinigi/dis-about";
import { DisFirstExam } from "./dis-klinigi/dis-first-exam";
import { DentalSmileMark, DisHero } from "./dis-klinigi/dis-hero";
import { DisLocationHours } from "./dis-klinigi/dis-location-hours";
import { selectDisHeroPhoto } from "./dis-klinigi/dis-media";
import { DisPeople } from "./dis-klinigi/dis-people";
import { DisToothacheGuide } from "./dis-klinigi/dis-toothache-guide";
import { DisTreatments } from "./dis-klinigi/dis-treatments";
import { buildDisCssVars } from "./dis-klinigi/dis-theme";
import styles from "./dis-klinigi/dis.module.css";
import {
  buildTelHref,
  buildWhatsAppHref,
  formatLocationLabel,
  type DisKlinigiDemoConfig,
} from "@/lib/growb-demo-types";

export interface DisKlinigiTemplateProps {
  config: DisKlinigiDemoConfig;
}

export function DisKlinigiTemplate({ config }: DisKlinigiTemplateProps) {
  const location = formatLocationLabel(config.city, config.district);
  const services = [...new Set(config.services)];
  const people = config.people ?? [];
  const trustBadges = [...new Set(config.trustBadges ?? [])];

  const appointmentMessage = `Merhaba ${config.businessName}, diş muayenesi ve uygun randevu saatleri hakkında bilgi alabilir miyim?`;
  const telHref = buildTelHref(config.phone);
  const waHref = buildWhatsAppHref(config.whatsappPhone, appointmentMessage);
  const hasWhatsapp = Boolean(waHref);

  const heroPhoto = selectDisHeroPhoto(services);
  const showPeople = people.length > 0;
  const showAbout = Boolean(config.aboutText || trustBadges.length > 0);

  // Hero sits on pure white and waves smoothly into porcelain (#tedaviler),
  // then subsequent bands alternate porcelain / white for crisp airy rhythm.
  const sections: Array<
    "treatments" | "people" | "firstExam" | "toothache" | "about" | "location"
  > = [
    "treatments",
    ...(showPeople ? (["people"] as const) : []),
    "firstExam",
    "toothache",
    ...(showAbout ? (["about"] as const) : []),
    "location",
  ];
  const surfaceOf = (key: (typeof sections)[number]): "white" | "porcelain" =>
    sections.indexOf(key) % 2 === 0 ? "porcelain" : "white";

  const headerNavItems = [
    { href: "#tedaviler", label: "Tedaviler" },
    ...(showPeople
      ? [{ href: "#ekip", label: "Ekibimiz" }]
      : [{ href: "#ilk-muayene", label: "İlk Muayene" }]),
    { href: "#ani-dis-agrisi", label: "Ani Ağrı" },
    { href: "#konum", label: "Konum" },
    { href: "#iletisim", label: "İletişim" },
  ];

  const footerNavItems = [
    { href: "#tedaviler", label: "Tedaviler" },
    ...(showPeople ? [{ href: "#ekip", label: "Ekibimiz" }] : []),
    { href: "#ilk-muayene", label: "İlk Muayene" },
    { href: "#ani-dis-agrisi", label: "Ani Diş Ağrısı" },
    ...(showAbout ? [{ href: "#hakkimizda", label: "Klinik Hakkında" }] : []),
    { href: "#konum", label: "Saatler ve Konum" },
  ];

  const contact = {
    phone: config.phone,
    whatsappPhone: config.whatsappPhone,
    message: appointmentMessage,
  };

  const primaryBtnClasses =
    "border-[var(--dk-cta-border)] bg-[var(--dk-cta-bg)] text-[var(--dk-cta-fg)] shadow-sm";
  const secondaryBtnClasses =
    "border-[var(--dk-secondary-border)] bg-white text-[var(--demo-ink)] hover:bg-[var(--dk-glaze)]";

  const footerPrimaryClasses =
    "border-[var(--dk-footer-cta-bg)] bg-[var(--dk-footer-cta-bg)] text-[var(--dk-footer-cta-fg)] shadow-sm";
  const footerSecondaryClasses = "border-white/45 bg-transparent text-white hover:bg-white/10";

  const headerAction = waHref ? (
    <a
      href={waHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp ile randevu iste"
      className="hidden items-center gap-2 rounded-full border border-[var(--dk-cta-border)] bg-[var(--dk-cta-bg)] px-4 py-2 text-sm font-bold text-[var(--dk-cta-fg)] transition-opacity hover:opacity-90 xl:inline-flex"
    >
      <MessageCircle size={16} aria-hidden="true" />
      <span>Randevu İste</span>
    </a>
  ) : telHref ? (
    <a
      href={telHref}
      aria-label={`Randevu için ara ${config.phone}`}
      className="hidden items-center gap-2 rounded-full border border-[var(--dk-cta-border)] bg-[var(--dk-cta-bg)] px-4 py-2 text-sm font-bold tabular-nums text-[var(--dk-cta-fg)] transition-opacity hover:opacity-90 xl:inline-flex"
    >
      <Phone size={15} aria-hidden="true" />
      <span>{config.phone}</span>
    </a>
  ) : undefined;

  return (
    <div className={styles.page} style={buildDisCssVars(config.primaryColor, config.accentColor)}>
      <div className="border-b border-[#102029]/10 bg-white">
        <DemoSiteHeader
          tone="light"
          mark={<DentalSmileMark />}
          businessName={config.businessName}
          navItems={headerNavItems}
          action={headerAction}
        />
      </div>

      <main id="main-content" className="flex-1">
        <DisHero
          config={config}
          location={location}
          heroPhoto={heroPhoto}
          actions={
            <DemoActionButtons
              {...contact}
              primaryChannel={hasWhatsapp ? "whatsapp" : "phone"}
              whatsappLabel="WhatsApp’tan Randevu İste"
              whatsappAriaLabel="WhatsApp ile randevu iste"
              callLabel={
                hasWhatsapp ? `Ara · ${config.phone}` : `Randevu İçin Ara · ${config.phone}`
              }
              whatsappClassName={primaryBtnClasses}
              callClassName={hasWhatsapp ? secondaryBtnClasses : primaryBtnClasses}
            />
          }
        />

        <DisTreatments services={services} surface={surfaceOf("treatments")} />

        {showPeople && <DisPeople people={people} surface={surfaceOf("people")} />}

        <DisFirstExam hasWhatsapp={hasWhatsapp} surface={surfaceOf("firstExam")} />

        <DisToothacheGuide surface={surfaceOf("toothache")} />

        {showAbout && (
          <DisAbout
            businessName={config.businessName}
            aboutText={config.aboutText}
            trustBadges={trustBadges}
            surface={surfaceOf("about")}
          />
        )}

        <DisLocationHours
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
        fallbackNote="Uygun muayene saatlerini öğrenmek veya sorularınızı paylaşmak için doğrudan arayabilirsiniz."
        navItems={footerNavItems}
      >
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--demo-footer-accent)]">
            İletişim
          </p>
          <h2 className="mt-2.5 max-w-[17ch] text-white">Randevu ve bilgi için bize ulaşın.</h2>
          <p className="mt-4 max-w-[44ch] text-[15.5px] leading-[1.68] text-white/80">
            {hasWhatsapp
              ? "Uygun muayene gün ve saatlerini sormak ya da aklınızdaki soruları paylaşmak için WhatsApp’tan yazabilir veya doğrudan arayabilirsiniz."
              : "Uygun muayene gün ve saatlerini sormak ya da aklınızdaki soruları paylaşmak için doğrudan arayabilirsiniz."}
          </p>
          <div className="mt-7 hidden md:block">
            <DemoActionButtons
              {...contact}
              primaryChannel={hasWhatsapp ? "whatsapp" : "phone"}
              whatsappLabel="WhatsApp’tan Randevu İste"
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
