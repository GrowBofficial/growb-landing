import React from "react";
import Image from "next/image";
import { ArrowRight, MapPin, Phone } from "lucide-react";
import { buildTelHref, type GayrimenkulDemoConfig } from "@/lib/growb-demo-types";
import type { GayrimenkulHeroPhoto } from "./gayrimenkul-media";
import styles from "./gayrimenkul.module.css";

export function ArchitectureMark() {
  return (
    <svg viewBox="0 0 44 44" aria-hidden="true" className="h-9 w-9 shrink-0 sm:h-10 sm:w-10">
      <rect
        x="2"
        y="2"
        width="40"
        height="40"
        rx="2"
        fill="var(--gm-tint)"
        stroke="var(--gm-hairline-brand)"
        strokeWidth="1.25"
      />
      <path
        d="M11 32V16.5L22 10.5L33 16.5V32"
        fill="none"
        stroke="var(--demo-ink)"
        strokeWidth="1.75"
        strokeLinejoin="miter"
      />
      <path d="M9 32H35" stroke="var(--demo-ink)" strokeWidth="1.5" />
      <rect x="19" y="22" width="6" height="10" fill="var(--demo-accent)" />
    </svg>
  );
}

interface GayrimenkulHeroProps {
  config: GayrimenkulDemoConfig;
  location: string;
  sectorEyebrow: string;
  listingsCount: number;
  areasCount: number;
  heroPhoto: GayrimenkulHeroPhoto;
  actions: React.ReactNode;
}

export function GayrimenkulHero({
  config,
  location,
  sectorEyebrow,
  listingsCount,
  areasCount,
  heroPhoto,
  actions,
}: GayrimenkulHeroProps) {
  const isLongName = config.businessName.length > 40;
  const telHref = buildTelHref(config.phone);

  return (
    <section aria-labelledby="gm-hero-title" data-demo-section="hero" className={styles.heroBand}>
      <div className={styles.heroInner}>
        <div className={styles.heroCopy}>
          <div className="flex flex-wrap items-center gap-x-3.5 gap-y-1.5">
            {location && (
              <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold tracking-[0.04em] text-[var(--demo-ink)]">
                <MapPin
                  size={14}
                  aria-hidden="true"
                  className="shrink-0 text-[var(--demo-accent)]"
                />
                <span>{location}</span>
              </span>
            )}
            {location && (
              <span
                aria-hidden="true"
                className="hidden h-3 w-px bg-[#191816]/25 sm:inline-block"
              />
            )}
            <span className="text-[11.5px] font-semibold uppercase tracking-[0.15em] text-[#5a554e]">
              {sectorEyebrow}
            </span>
          </div>

          <h1
            id="gm-hero-title"
            className={`mt-4 ${isLongName ? styles.heroTitleLong : styles.heroTitle}`}
          >
            {config.businessName}
          </h1>

          <p className={`mt-5 ${styles.heroLead}`}>{config.tagline}</p>

          <div className="mt-8 hidden md:block">{actions}</div>

          <div className="border-[#191816]/12 mt-6 flex flex-wrap items-center gap-x-6 gap-y-2.5 border-t pt-4 text-[14px]">
            {telHref && (
              <a
                href={telHref}
                className="inline-flex items-center gap-1.5 font-semibold tabular-nums text-[var(--demo-ink)] underline-offset-4 hover:underline md:hidden"
              >
                <Phone size={14} aria-hidden="true" />
                <span>{config.phone}</span>
              </a>
            )}
            {listingsCount > 0 && (
              <a
                href="#portfoy"
                className="inline-flex items-center gap-1.5 font-medium text-[#191816] underline-offset-4 hover:text-[var(--demo-ink)] hover:underline"
              >
                <span>Güncel portföy ({listingsCount})</span>
                <ArrowRight size={14} aria-hidden="true" className="shrink-0" />
              </a>
            )}
            <a
              href="#mulk-sahipleri"
              className="inline-flex items-center gap-1.5 font-medium text-[#5a554e] underline-offset-4 hover:text-[var(--demo-ink)] hover:underline"
            >
              <span>Mülkünüzü satmak veya kiraya vermek için</span>
              <ArrowRight size={14} aria-hidden="true" className="shrink-0" />
            </a>
          </div>
        </div>

        <figure className={styles.heroVisual}>
          <div className={styles.heroPhotoFrame}>
            <Image
              src={heroPhoto.src}
              alt={heroPhoto.alt}
              fill
              priority
              sizes="(min-width: 1280px) 600px, (min-width: 1024px) 48vw, (min-width: 768px) 88vw, 94vw"
              className="object-cover"
            />
          </div>
          <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[12px] tracking-[0.06em] text-[#5a554e]">
            <span>{heroPhoto.caption}</span>
            {areasCount > 0 && (
              <span>
                {location ? `${location} · ` : ""}
                {areasCount} bölge
              </span>
            )}
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
