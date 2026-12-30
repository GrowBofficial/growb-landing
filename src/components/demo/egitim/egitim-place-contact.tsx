import React from "react";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { buildMailtoHref, buildTelHref } from "@/lib/growb-demo-types";
import { DemoActionButtons } from "../shared/demo-action-buttons";
import type { EgitimHeaderNavItem } from "./egitim-header";
import styles from "./egitim.module.css";

export interface EgitimPlaceContactProps {
  businessName: string;
  city: string;
  location: string;
  address?: string;
  workingHours?: string;
  phone: string;
  whatsappPhone?: string;
  email?: string;
  hasTrialLesson: boolean;
  hasWhatsapp: boolean;
  primaryLabel: string;
  contactMessage: string;
  navItems: readonly EgitimHeaderNavItem[];
}

/**
 * Section 7: Place & Contact (light modular timetable blocks + light colophon).
 * Deliberately replaces the dark DemoContactFooter shared by all six other templates.
 */
export function EgitimPlaceContact({
  businessName,
  city,
  location,
  address,
  workingHours,
  phone,
  whatsappPhone,
  email,
  hasTrialLesson,
  hasWhatsapp,
  primaryLabel,
  contactMessage,
  navItems,
}: EgitimPlaceContactProps) {
  const telHref = buildTelHref(phone);
  const mailtoHref = buildMailtoHref(email);
  const addressIncludesCity = Boolean(
    address && city && address.toLocaleLowerCase("tr-TR").includes(city.toLocaleLowerCase("tr-TR"))
  );

  const ctaPrimaryClasses =
    "!rounded-2xl border-[var(--eg-cta-border)] bg-[var(--eg-cta-bg)] text-[var(--eg-cta-fg)] shadow-sm";
  const ctaSecondaryClasses =
    "!rounded-2xl border-[var(--eg-secondary-border)] bg-white text-[var(--eg-primary-ink)] hover:bg-[var(--eg-tile-primary-soft-bg)]";

  return (
    <footer
      id="iletisim"
      aria-label="Yer ve iletişim"
      data-demo-section="footer"
      className="mt-6 pb-8 pt-4 sm:mt-8 sm:pb-12 lg:pb-16"
    >
      <div data-demo-section="contact" className={styles.boardContainer}>
        <div className="grid gap-4 lg:grid-cols-12 lg:gap-5">
          {/* Place & Hours block */}
          <div className="rounded-[26px] border border-[#171a1f]/10 bg-white p-5 sm:rounded-[30px] sm:p-8 lg:col-span-7 lg:p-10">
            <h2 className={styles.sectionHeading}>Yer ve ulaşım</h2>

            <address className="mt-5 grid gap-4 not-italic sm:mt-6 sm:grid-cols-2">
              <div className="rounded-2xl bg-[var(--eg-contact-surface)] p-4 sm:p-5">
                <p className="flex items-center gap-2 text-[13px] font-semibold text-[var(--eg-primary-ink)]">
                  <MapPin size={16} aria-hidden="true" className="shrink-0" />
                  <span>Konum</span>
                </p>
                <p className="mt-2 text-[15px] leading-[1.6] text-[#171a1f]">
                  {address ? (
                    <>
                      <span className="block">{address}</span>
                      {location && !addressIncludesCity && (
                        <span className="mt-1 block text-[14px] text-[#4a515a]">{location}</span>
                      )}
                    </>
                  ) : (
                    location
                  )}
                </p>
              </div>

              <div className="rounded-2xl bg-[var(--eg-contact-surface)] p-4 sm:p-5">
                <p className="flex items-center gap-2 text-[13px] font-semibold text-[var(--eg-primary-ink)]">
                  <Clock size={16} aria-hidden="true" className="shrink-0" />
                  <span>Çalışma saatleri</span>
                </p>
                <p className="mt-2 text-[15px] leading-[1.6] text-[#171a1f]">
                  {workingHours ??
                    (hasWhatsapp
                      ? "Uygun gün ve saatler için WhatsApp’tan yazabilir ya da arayabilirsiniz."
                      : "Uygun gün ve saatler için doğrudan telefonla arayabilirsiniz.")}
                </p>
              </div>

              {(telHref || mailtoHref) && (
                <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5 rounded-2xl bg-[var(--eg-contact-surface)] p-4 text-[15px] font-medium sm:col-span-2 sm:p-5">
                  {telHref && (
                    <a
                      href={telHref}
                      className="inline-flex items-center gap-2 font-semibold tabular-nums text-[#171a1f] underline-offset-4 hover:underline"
                    >
                      <Phone
                        size={16}
                        aria-hidden="true"
                        className="shrink-0 text-[var(--eg-primary-ink)]"
                      />
                      <span>{phone}</span>
                    </a>
                  )}
                  {mailtoHref && email && (
                    <a
                      href={mailtoHref}
                      className="inline-flex items-center gap-2 break-all text-[#373d46] underline-offset-4 hover:text-[#171a1f] hover:underline"
                    >
                      <Mail
                        size={16}
                        aria-hidden="true"
                        className="shrink-0 text-[var(--eg-primary-ink)]"
                      />
                      <span>{email}</span>
                    </a>
                  )}
                </div>
              )}
            </address>
          </div>

          {/* Direct contact action block */}
          <div className="flex flex-col justify-between rounded-[26px] border border-[var(--eg-tile-primary-soft-border)] bg-[var(--eg-tile-primary-soft-bg)] p-5 text-[var(--eg-tile-primary-soft-fg)] sm:rounded-[30px] sm:p-8 lg:col-span-5 lg:p-10">
            <div>
              <h2 className="text-[1.45rem] font-semibold leading-[1.18] tracking-[-0.018em] sm:text-[1.85rem]">
                {hasTrialLesson ? "Deneme dersi için ulaşın" : "Programlar hakkında bilgi alın"}
              </h2>
              <p className="mt-3 text-[15px] leading-[1.65] opacity-85">
                {hasWhatsapp
                  ? "Kimin katılacağını ve ilgilendiğiniz alanı kısaca yazın; uygun programları birlikte değerlendirelim."
                  : "İlgilendiğiniz programı ve uygun zamanınızı konuşmak için bizi doğrudan arayabilirsiniz."}
              </p>
            </div>

            <div className="mt-7 hidden md:block">
              <DemoActionButtons
                phone={phone}
                whatsappPhone={whatsappPhone}
                message={contactMessage}
                primaryChannel={hasWhatsapp ? "whatsapp" : "phone"}
                whatsappLabel={primaryLabel}
                whatsappAriaLabel={`WhatsApp ile ${primaryLabel}`}
                callLabel={hasWhatsapp ? `Ara · ${phone}` : `${primaryLabel} · ${phone}`}
                whatsappClassName={ctaPrimaryClasses}
                callClassName={hasWhatsapp ? ctaSecondaryClasses : ctaPrimaryClasses}
              />
            </div>
          </div>
        </div>

        {/* Light timetable colophon strip */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#171a1f]/15 pt-5 text-[13.5px] text-[#4a515a]">
          <p className="min-w-0 font-medium text-[#171a1f]">
            {businessName}
            {location ? <span className="font-normal text-[#4a515a]"> · {location}</span> : null}
          </p>
          {navItems.length > 0 && (
            <div className="flex flex-wrap gap-x-5 gap-y-2">
              {navItems.map(({ href, label }) => (
                <a
                  key={href}
                  href={href}
                  className="underline-offset-4 hover:text-[#171a1f] hover:underline"
                >
                  {label}
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </footer>
  );
}
