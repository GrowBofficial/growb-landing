import React from "react";
import Image from "next/image";
import { DemoLocationHoursGrid } from "../shared/demo-location-hours-grid";
import { DIS_LOUNGE_PHOTO } from "./dis-media";
import styles from "./dis.module.css";

interface DisLocationHoursProps {
  city: string;
  location: string;
  address?: string;
  workingHours?: string;
  phone: string;
  whatsappPhone?: string;
  email?: string;
  whatsappMessage: string;
  showLoungePhoto?: boolean;
  surface?: "white" | "porcelain";
}

export function DisLocationHours({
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
}: DisLocationHoursProps) {
  const cardSurface = surface === "white" ? "bg-[var(--dk-band)]" : "bg-white";

  return (
    <section
      id="konum"
      aria-labelledby="dk-location-heading"
      data-demo-section="contact"
      className={surface === "white" ? "bg-white" : "bg-[var(--dk-band)]"}
    >
      <div className={showLoungePhoto ? styles.split : styles.section}>
        {showLoungePhoto ? (
          <div className="w-full">
            <div className={styles.enamelPhoto}>
              <Image
                src={DIS_LOUNGE_PHOTO.src}
                alt={DIS_LOUNGE_PHOTO.alt}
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
            <h2 id="dk-location-heading" className="mt-2.5">
              Kliniğe nasıl ulaşırsınız?
            </h2>
            <p className="mt-4 max-w-[36ch] text-[15.5px] leading-[1.68] text-[#425560]">
              Randevu almadan önce çalışma saatlerini, adres bilgilerini ve doğrudan iletişim
              kanallarını buradan görebilirsiniz.
            </p>
          </div>
        )}

        <div className="min-w-0">
          {showLoungePhoto && (
            <div className="mb-6">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--demo-ink)]">
                Çalışma Saatleri ve Konum
              </p>
              <h2 id="dk-location-heading" className="mt-2.5">
                Kliniğe nasıl ulaşırsınız?
              </h2>
            </div>
          )}

          <DemoLocationHoursGrid
            city={city}
            location={location}
            address={address}
            workingHours={workingHours}
            phone={phone}
            whatsappPhone={whatsappPhone}
            email={email}
            whatsappMessage={whatsappMessage}
            whatsappLabel="WhatsApp’tan Randevu İste"
            directContactTitle="Hızlı Randevu ve Bilgi"
            cardClassName={`rounded-[1.65rem] border border-[#102029]/10 p-5 sm:p-6 ${cardSurface}`}
            headingClassName="text-[15px] font-bold text-[#0b1922]"
            bodyClassName="mt-3 text-[15px] leading-[1.65] text-[#354853]"
            mutedClassName="mt-1 block text-sm text-[#4f6470]"
          />
        </div>
      </div>
    </section>
  );
}
