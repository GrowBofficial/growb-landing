import React from "react";
import Image from "next/image";
import { ArrowRight, Clock, MapPin, Phone } from "lucide-react";
import { buildTelHref, type DisKlinigiDemoConfig } from "@/lib/growb-demo-types";
import type { DisHeroPhoto } from "./dis-media";
import styles from "./dis.module.css";

export function DentalSmileMark() {
  return (
    <svg viewBox="0 0 44 44" aria-hidden="true" className="h-9 w-9 shrink-0 sm:h-10 sm:w-10">
      <rect
        x="2"
        y="2"
        width="40"
        height="40"
        rx="15"
        fill="var(--dk-glaze)"
        stroke="var(--dk-glaze-border)"
        strokeWidth="1.5"
      />
      <path
        d="M12.5 23.5 C16.5 30.5, 27.5 30.5, 31.5 23.5"
        fill="none"
        stroke="var(--demo-ink)"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <circle cx="29.5" cy="14.5" r="3.2" fill="var(--dk-lively)" />
    </svg>
  );
}

interface DisHeroProps {
  config: DisKlinigiDemoConfig;
  location: string;
  heroPhoto: DisHeroPhoto;
  actions: React.ReactNode;
}

export function DisHero({ config, location, heroPhoto, actions }: DisHeroProps) {
  const isLongName = config.businessName.length > 42;
  const telHref = buildTelHref(config.phone);

  return (
    <section aria-labelledby="dk-hero-title" className={styles.heroBand}>
      <div className={styles.heroInner}>
        <div className={styles.heroCopy}>
          <div className="flex flex-wrap items-center gap-2.5 text-[13.5px] font-semibold">
            {location && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--dk-glaze-border)] bg-[var(--dk-glaze)] px-3.5 py-1.5 text-[var(--demo-ink)]">
                <MapPin size={15} aria-hidden="true" className="shrink-0 text-[var(--dk-lively)]" />
                <span>{location}</span>
              </span>
            )}
            {config.workingHours && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#102029]/10 bg-white px-3.5 py-1.5 text-[#3f525d]">
                <Clock size={14} aria-hidden="true" className="shrink-0 text-[var(--demo-ink)]" />
                <span>{config.workingHours}</span>
              </span>
            )}
          </div>

          <h1
            id="dk-hero-title"
            className={`mt-4 ${isLongName ? styles.heroTitleLong : styles.heroTitle}`}
          >
            {config.businessName}
          </h1>

          <p className={`mt-4 ${styles.heroLead}`}>{config.tagline}</p>

          <div className="mt-7 hidden md:block">{actions}</div>

          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[#102029]/10 pt-4 text-sm">
            {telHref && (
              <a
                href={telHref}
                className="inline-flex items-center gap-1.5 font-bold tabular-nums text-[var(--demo-ink)] underline-offset-4 hover:underline md:hidden"
              >
                <Phone size={15} aria-hidden="true" />
                <span>{config.phone}</span>
              </a>
            )}
            <a
              href="#ani-dis-agrisi"
              className="inline-flex items-center gap-1.5 font-semibold text-[#3f525d] underline-offset-4 hover:text-[var(--demo-ink)] hover:underline"
            >
              <span>Ani diş ağrınız mı var? Randevuya kadar öneriler</span>
              <ArrowRight size={15} aria-hidden="true" className="shrink-0" />
            </a>
          </div>
        </div>

        <div className={`${styles.heroVisual} relative`}>
          <div className={styles.heroPhotoFrame}>
            <Image
              src={heroPhoto.src}
              alt={heroPhoto.alt}
              fill
              priority
              sizes="(min-width: 1280px) 560px, (min-width: 1024px) 45vw, (min-width: 768px) 88vw, 92vw"
              className="object-cover"
            />
          </div>

          <svg
            aria-hidden="true"
            viewBox="0 0 180 28"
            fill="none"
            className="pointer-events-none mx-auto mt-3 hidden h-5 w-32 text-[var(--dk-lively)] opacity-80 lg:block"
          >
            <path
              d="M12 6 C54 24, 126 24, 168 6"
              stroke="currentColor"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </div>

      {/* Subtle architectural smile-curve boundary transitioning into the treatments band */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 36"
        preserveAspectRatio="none"
        className="block h-5 w-full text-[var(--dk-band)] sm:h-7"
      >
        <path d="M0 0 Q720 44 1440 0 L1440 36 L0 36 Z" fill="currentColor" />
      </svg>
    </section>
  );
}
