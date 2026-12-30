import React from "react";
import Image from "next/image";
import { Clock, MapPin, Navigation } from "lucide-react";
import { buildTelHref, type YolYardimDemoConfig } from "@/lib/growb-demo-types";
import styles from "./yol-yardim.module.css";

interface YolYardimHeroProps {
  config: YolYardimDemoConfig;
  location: string;
  actions: React.ReactNode;
}

export function YolYardimHero({ config, location, actions }: YolYardimHeroProps) {
  const isLongName = config.businessName.length > 44;
  const telHref = buildTelHref(config.phone);
  const serviceCount = new Set(config.services).size;
  const areaCount = new Set(config.coverageAreas).size;
  const hoursLabel = config.workingHours ?? (config.is24Hours ? "7 Gün 24 Saat" : undefined);

  return (
    <section aria-labelledby="yy-hero-title" data-demo-section="hero" className={styles.heroBand}>
      <Image
        src="/demo/yol-yardim/hero-yol-yardim.webp"
        alt="Emniyet şeridinde sarı ikaz lambaları yanan kayar kasa çekici ve yol kenarında bekleyen binek araç"
        fill
        priority
        sizes="100vw"
        className="object-cover object-[66%_52%] md:object-[64%_46%]"
      />
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 ${styles.heroScrim}`}
      />

      <div className={styles.heroInner}>
        <div className={styles.heroCopy}>
          <div className="flex flex-wrap items-center gap-2.5 text-sm font-semibold">
            {location && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-white backdrop-blur-sm">
                <MapPin
                  size={15}
                  aria-hidden="true"
                  className="shrink-0 text-[var(--yy-hero-accent)]"
                />
                <span>{location}</span>
              </span>
            )}

            {config.is24Hours ? (
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/35 bg-emerald-500/15 px-3.5 py-1.5 text-emerald-200 backdrop-blur-sm">
                <span aria-hidden="true" className="h-2 w-2 shrink-0 rounded-full bg-emerald-400" />
                <span>7/24 Açık</span>
              </span>
            ) : (
              config.workingHours && (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-white/90 backdrop-blur-sm">
                  <Clock size={14} aria-hidden="true" className="shrink-0" />
                  <span>{config.workingHours}</span>
                </span>
              )
            )}

            {config.avgArrivalMinutes !== undefined && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 tabular-nums text-white backdrop-blur-sm">
                <Navigation
                  size={14}
                  aria-hidden="true"
                  className="shrink-0 text-[var(--yy-hero-accent)]"
                />
                <span>Ortalama {config.avgArrivalMinutes} dk varış</span>
              </span>
            )}
          </div>

          <h1
            id="yy-hero-title"
            className={`mt-5 ${isLongName ? styles.heroTitleLong : styles.heroTitle}`}
          >
            {config.businessName}
          </h1>

          <p className={`mt-4 ${styles.heroLead}`}>{config.tagline}</p>

          <div className="mt-7 hidden md:block">{actions}</div>

          {telHref && (
            <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-white/15 pt-4 text-sm text-white/85 md:hidden">
              <span className="text-white/65">Doğrudan hat</span>
              <span className="font-bold tabular-nums text-white">{config.phone}</span>
            </div>
          )}
        </div>

        <aside
          aria-label="Hızlı iletişim özeti"
          className={`${styles.heroCard} hidden rounded-2xl border border-white/15 p-6 text-white shadow-2xl backdrop-blur-md lg:block xl:p-7`}
        >
          <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-4">
            <span className="text-xs font-bold uppercase tracking-[0.14em] text-white/70">
              Doğrudan Destek Hattı
            </span>
            {config.is24Hours && (
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-300">
                <span aria-hidden="true" className="h-2 w-2 rounded-full bg-emerald-400" />
                7/24 Aktif
              </span>
            )}
          </div>

          {telHref && (
            <div className="mt-5">
              <p className="text-xs font-medium text-white/65">Telefon</p>
              <a
                href={telHref}
                className="mt-1 inline-block text-2xl font-extrabold tabular-nums tracking-tight text-white underline-offset-4 hover:underline xl:text-[1.7rem]"
              >
                {config.phone}
              </a>
            </div>
          )}

          <dl className="mt-5 grid gap-3.5 border-t border-white/10 pt-5 text-sm">
            {location && (
              <div className="flex items-baseline justify-between gap-4">
                <dt className="text-white/65">Bölge</dt>
                <dd className="text-right font-semibold text-white">{location}</dd>
              </div>
            )}
            {hoursLabel && (
              <div className="flex items-baseline justify-between gap-4">
                <dt className="text-white/65">Çalışma saati</dt>
                <dd className="text-right font-semibold text-white">{hoursLabel}</dd>
              </div>
            )}
            {config.avgArrivalMinutes !== undefined && (
              <div className="flex items-baseline justify-between gap-4">
                <dt className="text-white/65">Ortalama varış</dt>
                <dd className="text-right font-semibold tabular-nums text-[var(--yy-hero-accent)]">
                  ~{config.avgArrivalMinutes} dakika
                </dd>
              </div>
            )}
            {areaCount > 0 && (
              <div className="flex items-baseline justify-between gap-4">
                <dt className="text-white/65">Kapsama</dt>
                <dd className="text-right font-semibold tabular-nums text-white">
                  {areaCount} hizmet noktası
                </dd>
              </div>
            )}
            {serviceCount === 1 && config.services[0] && (
              <div className="flex items-baseline justify-between gap-4">
                <dt className="text-white/65">Hizmet</dt>
                <dd className="text-right font-semibold text-white">{config.services[0]}</dd>
              </div>
            )}
          </dl>

          <p className="mt-5 border-t border-white/10 pt-4 text-xs leading-relaxed text-white/75">
            Konumunuzu ve araç durumunu paylaşın, yapılacak adımı birlikte netleştirelim.
          </p>
        </aside>
      </div>
    </section>
  );
}
