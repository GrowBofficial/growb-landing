import React from "react";
import Image from "next/image";
import { Clock, MapPin, Package } from "lucide-react";
import styles from "./e-ticaret.module.css";

interface ETicaretWhereWhenProps {
  city: string;
  location: string;
  address?: string;
  workingHours?: string;
  deliveryInfo?: string;
  hasWhatsapp: boolean;
  photoSrc: string;
  photoAlt: string;
  photoCaption: string;
}

export function ETicaretWhereWhen({
  city,
  location,
  address,
  workingHours,
  deliveryInfo,
  hasWhatsapp,
  photoSrc,
  photoAlt,
  photoCaption,
}: ETicaretWhereWhenProps) {
  const addressIncludesCity = Boolean(
    address && city && address.toLocaleLowerCase("tr-TR").includes(city.toLocaleLowerCase("tr-TR"))
  );

  return (
    <section
      id="nerede-ne-zaman"
      aria-labelledby="et-where-heading"
      data-demo-section="contact"
      className="border-t-[1.5px] border-[#111111]/15 bg-white"
    >
      <div className={`${styles.container} py-12 sm:py-16 lg:py-20`}>
        <div className="mb-7 sm:mb-9">
          <p className="text-[12px] font-extrabold uppercase tracking-[0.15em] text-[var(--et-brand-ink)]">
            Nerede ve ne zaman
          </p>
          <h2 id="et-where-heading" className={`mt-2 ${styles.sectionHeading}`}>
            Mağaza bilgileri
          </h2>
        </div>

        <div className="grid items-start gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className={`${styles.cutLabelFrame} h-full`}>
              <div
                className={`${styles.cutLabelInner} justify-start gap-3 p-5 sm:p-6`}
                style={{ backgroundColor: "var(--et-tag-tint)" }}
              >
                <div className="flex items-center gap-2 text-[12px] font-extrabold uppercase tracking-[0.12em] text-[#111111]">
                  <MapPin
                    size={16}
                    aria-hidden="true"
                    className="shrink-0 text-[var(--et-brand-ink)]"
                  />
                  <span>Konum & Adres</span>
                </div>
                <p className="text-[15.5px] font-semibold leading-[1.6] text-[#111111]">
                  {address ? (
                    <>
                      <span className="block">{address}</span>
                      {location && !addressIncludesCity && (
                        <span className="mt-1 block text-[14px] font-medium text-[#4b4e53]">
                          {location}
                        </span>
                      )}
                    </>
                  ) : (
                    location
                  )}
                </p>
              </div>
            </div>

            <div
              className={`${styles.punchedLabel} flex h-full flex-col justify-start gap-3 bg-white p-5 sm:p-6`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="flex items-center gap-2 text-[12px] font-extrabold uppercase tracking-[0.12em] text-[#111111]">
                  <Clock
                    size={16}
                    aria-hidden="true"
                    className="shrink-0 text-[var(--et-brand-ink)]"
                  />
                  <span>Çalışma Saatleri</span>
                </span>
                <span aria-hidden="true" className={styles.eyeletSmall} />
              </div>
              <p className="text-[15.5px] font-semibold leading-[1.6] text-[#111111]">
                {workingHours ??
                  (hasWhatsapp
                    ? "Güncel çalışma saatleri için WhatsApp’tan yazabilir veya telefonla sorabilirsiniz."
                    : "Güncel çalışma saatleri için telefonla arayarak bilgi alabilirsiniz.")}
              </p>
            </div>

            {deliveryInfo && (
              <div
                data-demo-section="delivery"
                className={`${styles.punchedLabel} bg-white p-5 sm:col-span-2 sm:p-6`}
              >
                <div className="flex items-center gap-2 text-[12px] font-extrabold uppercase tracking-[0.12em] text-[#111111]">
                  <Package
                    size={16}
                    aria-hidden="true"
                    className="shrink-0 text-[var(--et-brand-ink)]"
                  />
                  <span>Teslimat Bilgisi</span>
                </div>
                <p className="mt-3 text-[15px] leading-[1.65] text-[#35383d]">{deliveryInfo}</p>
              </div>
            )}
          </div>

          <figure className="min-w-0">
            <div className={styles.photoFrame}>
              <Image
                src={photoSrc}
                alt={photoAlt}
                fill
                sizes="(min-width: 1280px) 500px, (min-width: 1024px) 42vw, 94vw"
                className="object-cover"
              />
            </div>
            <figcaption className="mt-2.5 text-[12.5px] font-medium text-[#52565c]">
              {photoCaption}
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
