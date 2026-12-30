import React from "react";
import Image from "next/image";
import { DemoLocationHoursGrid } from "../shared/demo-location-hours-grid";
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
  const cardSurface = surface === "white" ? "bg-[var(--demo-paper)]" : "bg-white";

  return (
    <section
      id="ulasim"
      aria-labelledby="sg-location-heading"
      data-demo-section="contact"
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

          <DemoLocationHoursGrid
            city={city}
            location={location}
            address={address}
            workingHours={workingHours}
            phone={phone}
            whatsappPhone={whatsappPhone}
            email={email}
            whatsappMessage={whatsappMessage}
            cardClassName={`rounded-2xl border border-[#182226]/10 p-5 sm:p-6 ${cardSurface}`}
          />
        </div>
      </div>
    </section>
  );
}
