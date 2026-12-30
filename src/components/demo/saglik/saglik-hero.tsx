import React from "react";
import Image from "next/image";
import { Clock, MapPin, Phone } from "lucide-react";
import { buildTelHref, type SaglikDemoConfig } from "@/lib/growb-demo-types";
import type { SaglikHeroPhoto } from "./saglik-media";
import styles from "./saglik.module.css";

interface SaglikHeroProps {
  config: SaglikDemoConfig;
  location: string;
  services: string[];
  heroPhoto: SaglikHeroPhoto;
  actions: React.ReactNode;
}

export function SaglikHero({ config, location, services, heroPhoto, actions }: SaglikHeroProps) {
  const isLongName = config.businessName.length > 42;
  const telHref = buildTelHref(config.phone);
  const previewServices = services.slice(0, 3);
  const extraCount = Math.max(0, services.length - previewServices.length);

  return (
    <section aria-labelledby="sg-hero-title" data-demo-section="hero" className={styles.heroBand}>
      <div className={styles.heroInner}>
        <div className={styles.heroCopy}>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[14px] font-semibold text-[var(--demo-ink)]">
            {location && (
              <span className="inline-flex items-center gap-1.5">
                <MapPin
                  size={16}
                  aria-hidden="true"
                  className="shrink-0 text-[var(--demo-accent)]"
                />
                <span>{location}</span>
              </span>
            )}
            {config.workingHours && (
              <span className="inline-flex items-center gap-1.5 text-[#46545a]">
                <Clock size={15} aria-hidden="true" className="shrink-0 text-[var(--demo-ink)]" />
                <span>{config.workingHours}</span>
              </span>
            )}
          </div>

          <h1
            id="sg-hero-title"
            className={`mt-4 ${isLongName ? styles.heroTitleLong : styles.heroTitle}`}
          >
            {config.businessName}
          </h1>

          <p className={`mt-4 ${styles.heroLead}`}>{config.tagline}</p>

          {previewServices.length > 0 && (
            <ul
              aria-label="Öne çıkan çalışma alanları"
              className="mt-5 flex flex-wrap items-center gap-2"
            >
              {previewServices.map((service) => (
                <li
                  key={service}
                  className="border-[#182226]/12 rounded-full border bg-white px-3.5 py-1.5 text-[13.5px] font-semibold text-[#182226]"
                >
                  {service}
                </li>
              ))}
              {extraCount > 0 && (
                <li>
                  <a
                    href="#hizmetler"
                    className="inline-flex items-center rounded-full bg-[var(--sg-soft-tint)] px-3.5 py-1.5 text-[13.5px] font-bold text-[var(--demo-ink)] underline-offset-4 hover:underline"
                  >
                    +{extraCount} alan daha
                  </a>
                </li>
              )}
            </ul>
          )}

          <div className="mt-7 hidden md:block">{actions}</div>

          {telHref && (
            <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-[#182226]/10 pt-3.5 text-sm text-[#46545a] md:hidden">
              <span>Randevu ve bilgi hattı</span>
              <a
                href={telHref}
                className="font-bold tabular-nums text-[var(--demo-ink)] underline-offset-4 hover:underline"
              >
                {config.phone}
              </a>
            </div>
          )}
        </div>

        <div className={`${styles.heroVisual} relative`}>
          <div className={styles.heroPhotoWrap}>
            <Image
              src={heroPhoto.src}
              alt={heroPhoto.alt}
              fill
              priority
              sizes="(min-width: 1280px) 580px, (min-width: 1024px) 46vw, (min-width: 768px) 88vw, 92vw"
              className="object-cover"
            />
          </div>

          <aside
            aria-label="Klinik özeti"
            className="mt-4 hidden rounded-2xl border border-[#182226]/10 bg-white/95 px-5 py-4 shadow-[0_14px_34px_-24px_rgba(19,28,32,0.35)] backdrop-blur-sm lg:grid lg:grid-cols-[0.75fr_1.25fr] lg:items-start lg:gap-4"
          >
            <div className="min-w-0">
              <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#5c6a70]">
                Konum
              </p>
              <p className="mt-1 text-sm font-semibold leading-snug text-[#131c20]">
                {location || config.city}
              </p>
            </div>
            <div className="min-w-0 border-l border-[#182226]/10 pl-4">
              <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#5c6a70]">
                {config.workingHours ? "Çalışma Saatleri" : "Doğrudan Telefon"}
              </p>
              {config.workingHours ? (
                <p className="mt-1 text-sm font-semibold leading-snug text-[#131c20]">
                  {config.workingHours}
                </p>
              ) : telHref ? (
                <a
                  href={telHref}
                  className="mt-1 inline-flex items-center gap-1.5 text-sm font-bold tabular-nums text-[var(--demo-ink)] underline-offset-4 hover:underline"
                >
                  <Phone size={14} aria-hidden="true" />
                  <span>{config.phone}</span>
                </a>
              ) : (
                <p className="mt-1 text-sm font-semibold text-[#131c20]">{config.phone}</p>
              )}
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
