import React from "react";
import Image from "next/image";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { buildMailtoHref, buildTelHref, buildWhatsAppHref } from "@/lib/growb-demo-types";
import { SAGLIK_LOUNGE_PHOTO } from "./saglik-media";
import styles from "./saglik.module.css";

interface SaglikLocationHoursProps {
  city: string;
  location: string;
  address?: string;
  workingHours?: string;
  phone: string;
  whatsappPhone?: string;
  email?: string;
  whatsappMessage: string;
  showLoungePhoto?: boolean;
  surface?: "white" | "linen";
}

export function SaglikLocationHours({
  city,
  location,
  address,
  workingHours,
  phone,
  whatsappPhone,
  email,
  whatsappMessage,
  showLoungePhoto = false,
  surface = "white",
}: SaglikLocationHoursProps) {
  const telHref = buildTelHref(phone);
  const waHref = buildWhatsAppHref(whatsappPhone, whatsappMessage);
  const mailtoHref = buildMailtoHref(email);
  const addressIncludesCity = Boolean(
    address && city && address.toLocaleLowerCase("tr-TR").includes(city.toLocaleLowerCase("tr-TR"))
  );

  const cardSurface = surface === "white" ? "bg-[var(--demo-paper)]" : "bg-white";

  return (
    <section
      id="ulasim"
      aria-labelledby="sg-location-heading"
      className={surface === "white" ? "bg-white" : "bg-[var(--demo-paper)]"}
    >
      <div className={showLoungePhoto ? styles.split : styles.section}>
        {showLoungePhoto ? (
          <div className="w-full">
            <div className={styles.loungePhoto}>
              <Image
                src={SAGLIK_LOUNGE_PHOTO.src}
                alt={SAGLIK_LOUNGE_PHOTO.alt}
                fill
                sizes="(min-width: 1280px) 520px, (min-width: 768px) 44vw, 92vw"
                className="object-cover"
              />
            </div>
          </div>
        ) : (
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--demo-ink)]">
              Çalışma Saatleri ve Konum
            </p>
            <h2 id="sg-location-heading" className="mt-2.5">
              Bize nasıl ulaşırsınız?
            </h2>
            <p className="mt-4 max-w-[36ch] text-[15.5px] leading-[1.68] text-[#46545a]">
              Randevu almadan önce çalışma saatlerini ve konum bilgilerini buradan
              inceleyebilirsiniz.
            </p>
          </div>
        )}

        <div className="min-w-0">
          {showLoungePhoto && (
            <div className="mb-6">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--demo-ink)]">
                Çalışma Saatleri ve Konum
              </p>
              <h2 id="sg-location-heading" className="mt-2.5">
                Bize nasıl ulaşırsınız?
              </h2>
            </div>
          )}

          <div className="grid gap-4 sm:grid-cols-2">
            <div className={`rounded-2xl border border-[#182226]/10 p-5 sm:p-6 ${cardSurface}`}>
              <div className="flex items-center gap-2.5 text-[var(--demo-ink)]">
                <Clock size={19} aria-hidden="true" strokeWidth={1.9} />
                <h3 className="text-[15px] font-bold text-[#131c20]">Çalışma Saatleri</h3>
              </div>
              <p className="mt-3 text-[15px] leading-[1.65] text-[#3a474d]">
                {workingHours ??
                  (waHref
                    ? "Uygun randevu gün ve saatleri için WhatsApp veya telefon üzerinden bilgi alabilirsiniz."
                    : "Uygun randevu gün ve saatleri için telefonla arayarak bilgi alabilirsiniz.")}
              </p>
            </div>

            <div className={`rounded-2xl border border-[#182226]/10 p-5 sm:p-6 ${cardSurface}`}>
              <div className="flex items-center gap-2.5 text-[var(--demo-ink)]">
                <MapPin size={19} aria-hidden="true" strokeWidth={1.9} />
                <h3 className="text-[15px] font-bold text-[#131c20]">Adres ve Konum</h3>
              </div>
              <p className="mt-3 text-[15px] leading-[1.65] text-[#3a474d]">
                {address ? (
                  <>
                    <span className="block">{address}</span>
                    {location && !addressIncludesCity && (
                      <span className="mt-1 block text-sm text-[#5c6a70]">{location}</span>
                    )}
                  </>
                ) : (
                  location
                )}
              </p>
            </div>

            {(telHref || waHref || mailtoHref) && (
              <div
                className={`rounded-2xl border border-[#182226]/10 p-5 sm:col-span-2 sm:p-6 ${cardSurface}`}
              >
                <h3 className="text-[15px] font-bold text-[#131c20]">Doğrudan Randevu ve Bilgi</h3>
                <div className="mt-3.5 flex flex-wrap gap-x-7 gap-y-3 text-[15px] font-semibold">
                  {waHref && (
                    <a
                      href={waHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-[var(--demo-ink)] underline-offset-4 hover:underline"
                    >
                      <MessageCircle size={18} aria-hidden="true" />
                      <span>WhatsApp ile Randevu Sor</span>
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
        </div>
      </div>
    </section>
  );
}
