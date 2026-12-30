import React from "react";
import Image from "next/image";
import { YAPI_DETAIL_PHOTO } from "./yapi-media";
import styles from "./yapi.module.css";

interface YapiAboutProps {
  businessName: string;
  aboutText?: string;
  trustBadges: string[];
  surface?: "white" | "concrete";
}

export function YapiAbout({
  businessName,
  aboutText,
  trustBadges,
  surface = "white",
}: YapiAboutProps) {
  if (!aboutText && trustBadges.length === 0) return null;

  return (
    <section
      id="hakkimizda"
      aria-labelledby="ym-about-heading"
      data-demo-section="about"
      className={surface === "white" ? "bg-white" : "bg-[var(--demo-paper)]"}
    >
      <div className={styles.split}>
        <div className="w-full">
          <div className={styles.detailPhotoFrame}>
            <Image
              src={YAPI_DETAIL_PHOTO.src}
              alt={YAPI_DETAIL_PHOTO.alt}
              fill
              sizes="(min-width: 1280px) 520px, (min-width: 768px) 44vw, 94vw"
              className="object-cover"
            />
          </div>
        </div>

        <div className="min-w-0">
          <p className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.14em] text-[var(--demo-ink)]">
            <span aria-hidden="true" className="h-[2px] w-5 bg-[var(--demo-accent)]" />
            <span>Hakkımızda</span>
          </p>
          <h2 id="ym-about-heading" className="mt-3">
            {businessName.length > 40 ? "Çalışma yaklaşımımız" : businessName}
          </h2>

          {aboutText && (
            <p className="mt-5 max-w-[56ch] whitespace-pre-line text-[16px] leading-[1.74] text-[#3f3b36]">
              {aboutText}
            </p>
          )}

          {trustBadges.length > 0 && (
            <ul
              aria-label="Öne çıkan bilgiler"
              className={`grid gap-3 text-[15px] font-bold text-[#141210] sm:grid-cols-2 ${
                aboutText ? "mt-7 border-t border-[#171513]/15 pt-6" : "mt-6"
              }`}
            >
              {trustBadges.map((badge) => (
                <li key={badge} className="flex items-center gap-2.5">
                  <span
                    aria-hidden="true"
                    className="h-2.5 w-2.5 shrink-0 bg-[var(--demo-accent)]"
                  />
                  <span>{badge}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
