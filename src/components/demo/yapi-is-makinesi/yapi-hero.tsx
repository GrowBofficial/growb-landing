import React from "react";
import Image from "next/image";
import { Clock, MapPin, Phone } from "lucide-react";
import { buildTelHref, type YapiIsMakinesiDemoConfig } from "@/lib/growb-demo-types";
import type { YapiHeroPhoto } from "./yapi-media";
import styles from "./yapi.module.css";

interface YapiHeroProps {
  config: YapiIsMakinesiDemoConfig;
  location: string;
  sectorEyebrow: string;
  services: string[];
  machinesCount: number;
  areasCount: number;
  hasWhatsapp: boolean;
  heroPhoto: YapiHeroPhoto;
  actions: React.ReactNode;
}

export function YapiHero({
  config,
  location,
  sectorEyebrow,
  services,
  machinesCount,
  areasCount,
  hasWhatsapp,
  heroPhoto,
  actions,
}: YapiHeroProps) {
  const isLongName = config.businessName.length > 42;
  const telHref = buildTelHref(config.phone);
  const previewServices = services.slice(0, 3);
  const extraCount = Math.max(0, services.length - previewServices.length);

  return (
    <section aria-labelledby="ym-hero-title" data-demo-section="hero" className={styles.heroBand}>
      <div className={styles.heroInner}>
        <div className={styles.heroCopy}>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-[13px] font-bold uppercase tracking-[0.09em]">
            <span className="inline-flex items-center gap-2 text-[var(--demo-ink)]">
              <span aria-hidden="true" className="h-3 w-[3px] shrink-0 bg-[var(--demo-accent)]" />
              <span>{sectorEyebrow}</span>
            </span>

            {location && (
              <span className="inline-flex items-center gap-1.5 text-[#3f3b36]">
                <MapPin
                  size={14}
                  aria-hidden="true"
                  className="shrink-0 text-[var(--demo-accent)]"
                />
                <span>{location}</span>
              </span>
            )}

            {config.hasFreeSurvey && (
              <span className="inline-flex items-center gap-2 bg-[var(--ym-survey-bg)] px-2.5 py-1 text-[12px] font-extrabold uppercase tracking-[0.08em] text-[var(--ym-survey-fg)]">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 shrink-0 bg-[var(--ym-survey-dot)]"
                />
                <span>Ücretsiz Keşif</span>
              </span>
            )}
          </div>

          <h1
            id="ym-hero-title"
            className={`mt-4 ${isLongName ? styles.heroTitleLong : styles.heroTitle}`}
          >
            {config.businessName}
          </h1>

          <p className={`mt-4 ${styles.heroLead}`}>{config.tagline}</p>

          {previewServices.length > 0 && (
            <ul
              aria-label="Öne çıkan hizmetler"
              className="mt-5 hidden flex-wrap items-center gap-2 sm:flex"
            >
              {previewServices.map((service) => (
                <li
                  key={service}
                  className="border border-[#171513]/20 bg-white px-3 py-1.5 text-[13.5px] font-semibold text-[#171513]"
                >
                  {service}
                </li>
              ))}
              {extraCount > 0 && (
                <li>
                  <a
                    href="#hizmetler"
                    className="border-[var(--demo-ink)]/30 inline-flex items-center border bg-[var(--ym-stone)] px-3 py-1.5 text-[13.5px] font-bold text-[var(--demo-ink)] underline-offset-4 hover:underline"
                  >
                    +{extraCount} hizmet daha
                  </a>
                </li>
              )}
            </ul>
          )}

          <div className="mt-7 hidden md:block">{actions}</div>

          {(telHref || config.workingHours) && (
            <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t border-[#171513]/15 pt-3.5 text-sm text-[#47433e] md:hidden">
              {telHref && (
                <a
                  href={telHref}
                  className="inline-flex items-center gap-1.5 font-extrabold tabular-nums text-[#141210] underline-offset-4 hover:underline"
                >
                  <Phone size={14} aria-hidden="true" className="text-[var(--demo-ink)]" />
                  <span>{config.phone}</span>
                </a>
              )}
              {config.workingHours && (
                <span className="inline-flex items-center gap-1.5">
                  <Clock size={14} aria-hidden="true" className="shrink-0 text-[var(--demo-ink)]" />
                  <span>{config.workingHours}</span>
                </span>
              )}
            </div>
          )}
        </div>

        <div className={styles.heroVisual}>
          <div className={styles.heroPhotoFrame}>
            <Image
              src={heroPhoto.src}
              alt={heroPhoto.alt}
              fill
              priority
              sizes="(min-width: 1280px) 580px, (min-width: 1024px) 46vw, (min-width: 768px) 88vw, 94vw"
              className="object-cover"
            />
          </div>

          <aside
            aria-label="Saha özeti"
            className="mt-0 grid grid-cols-2 border-x border-b border-[#171513]/20 bg-white sm:grid-cols-3"
          >
            <div className="min-w-0 border-r border-[#171513]/15 px-4 py-3.5">
              <p className="font-mono text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#5c5750]">
                Çalışma Bölgesi
              </p>
              <p className="mt-1 text-[13.5px] font-bold leading-snug text-[#141210]">
                {location || config.city}
              </p>
              {areasCount > 1 && (
                <p className="mt-0.5 text-xs font-medium text-[#5c5750]">
                  {areasCount} çalışma bölgesi
                </p>
              )}
            </div>

            <div className="min-w-0 px-4 py-3.5 sm:border-r sm:border-[#171513]/15">
              <p className="font-mono text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#5c5750]">
                {config.workingHours ? "Çalışma Saatleri" : "Doğrudan Hat"}
              </p>
              {config.workingHours ? (
                <p className="mt-1 text-[13.5px] font-bold leading-snug text-[#141210]">
                  {config.workingHours}
                </p>
              ) : telHref ? (
                <a
                  href={telHref}
                  className="mt-1 inline-block text-[13.5px] font-extrabold tabular-nums text-[var(--demo-ink)] underline-offset-4 hover:underline"
                >
                  {config.phone}
                </a>
              ) : (
                <p className="mt-1 text-[13.5px] font-bold text-[#141210]">{config.phone}</p>
              )}
            </div>

            <div className="col-span-2 min-w-0 border-t border-[#171513]/15 px-4 py-3.5 sm:col-span-1 sm:border-t-0">
              {config.hasFreeSurvey ? (
                <>
                  <p className="font-mono text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#5c5750]">
                    Saha İncelemesi
                  </p>
                  <p className="mt-1 text-[13.5px] font-extrabold text-[var(--demo-ink)]">
                    Ücretsiz Keşif
                  </p>
                </>
              ) : machinesCount > 0 ? (
                <>
                  <p className="font-mono text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#5c5750]">
                    Makine Parkı
                  </p>
                  <p className="mt-1 text-[13.5px] font-bold tabular-nums text-[#141210]">
                    {machinesCount} makine seçeneği
                  </p>
                </>
              ) : (
                <>
                  <p className="font-mono text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#5c5750]">
                    İletişim
                  </p>
                  <p className="mt-1 text-[13.5px] font-bold text-[#141210]">
                    {hasWhatsapp ? "Telefon & WhatsApp" : "Doğrudan Telefon"}
                  </p>
                </>
              )}
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
