import React from "react";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { buildMailtoHref, buildTelHref, buildWhatsAppHref } from "@/lib/growb-demo-types";

export interface DemoLocationHoursGridProps {
  city: string;
  location: string;
  address?: string;
  workingHours?: string;
  phone: string;
  whatsappPhone?: string;
  email?: string;
  whatsappMessage: string;
  whatsappLabel?: string;
  directContactTitle?: string;
  hoursFallbackWithWhatsapp?: string;
  hoursFallbackPhoneOnly?: string;
  cardClassName?: string;
  headingClassName?: string;
  bodyClassName?: string;
  mutedClassName?: string;
}

/**
 * Shared clinic/practice working-hours, address (with Turkish city dedup),
 * and direct contact links grid.
 */
export function DemoLocationHoursGrid({
  city,
  location,
  address,
  workingHours,
  phone,
  whatsappPhone,
  email,
  whatsappMessage,
  whatsappLabel = "WhatsApp ile Randevu Sor",
  directContactTitle = "Doğrudan Randevu ve Bilgi",
  hoursFallbackWithWhatsapp = "Uygun randevu gün ve saatleri için WhatsApp veya telefon üzerinden bilgi alabilirsiniz.",
  hoursFallbackPhoneOnly = "Uygun randevu gün ve saatleri için telefonla arayarak bilgi alabilirsiniz.",
  cardClassName = "rounded-2xl border border-[#182226]/10 bg-white p-5 sm:p-6",
  headingClassName = "text-[15px] font-bold text-[#131c20]",
  bodyClassName = "mt-3 text-[15px] leading-[1.65] text-[#3a474d]",
  mutedClassName = "mt-1 block text-sm text-[#5c6a70]",
}: DemoLocationHoursGridProps) {
  const telHref = buildTelHref(phone);
  const waHref = buildWhatsAppHref(whatsappPhone, whatsappMessage);
  const mailtoHref = buildMailtoHref(email);
  const addressIncludesCity = Boolean(
    address && city && address.toLocaleLowerCase("tr-TR").includes(city.toLocaleLowerCase("tr-TR"))
  );

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <div className={cardClassName}>
        <div className="flex items-center gap-2.5 text-[var(--demo-ink)]">
          <Clock size={19} aria-hidden="true" strokeWidth={1.9} />
          <h3 className={headingClassName}>Çalışma Saatleri</h3>
        </div>
        <p className={bodyClassName}>
          {workingHours ?? (waHref ? hoursFallbackWithWhatsapp : hoursFallbackPhoneOnly)}
        </p>
      </div>

      <div className={cardClassName}>
        <div className="flex items-center gap-2.5 text-[var(--demo-ink)]">
          <MapPin size={19} aria-hidden="true" strokeWidth={1.9} />
          <h3 className={headingClassName}>Adres ve Konum</h3>
        </div>
        <p className={bodyClassName}>
          {address ? (
            <>
              <span className="block">{address}</span>
              {location && !addressIncludesCity && (
                <span className={mutedClassName}>{location}</span>
              )}
            </>
          ) : (
            location
          )}
        </p>
      </div>

      {(telHref || waHref || mailtoHref) && (
        <div className={`${cardClassName} sm:col-span-2`}>
          <h3 className={headingClassName}>{directContactTitle}</h3>
          <div className="mt-3.5 flex flex-wrap gap-x-7 gap-y-3 text-[15px] font-semibold">
            {waHref && (
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[var(--demo-ink)] underline-offset-4 hover:underline"
              >
                <MessageCircle size={18} aria-hidden="true" />
                <span>{whatsappLabel}</span>
              </a>
            )}
            {telHref && (
              <a
                href={telHref}
                className="inline-flex items-center gap-2 tabular-nums text-[#131c20] underline-offset-4 hover:underline"
              >
                <Phone size={17} aria-hidden="true" className="text-[var(--demo-ink)]" />
                <span>{phone}</span>
              </a>
            )}
            {mailtoHref && email && (
              <a
                href={mailtoHref}
                className="inline-flex items-center gap-2 text-[#3a474d] underline-offset-4 hover:underline"
              >
                <Mail size={17} aria-hidden="true" className="text-[var(--demo-ink)]" />
                <span>{email}</span>
              </a>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
