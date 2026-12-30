import React from "react";
import Image from "next/image";
import { DIS_LOUNGE_PHOTO } from "./dis-media";
import styles from "./dis.module.css";

interface DisAboutProps {
  businessName: string;
  aboutText?: string;
  trustBadges: string[];
  surface?: "white" | "porcelain";
}

export function DisAbout({
  businessName,
  aboutText,
  trustBadges,
  surface = "porcelain",
}: DisAboutProps) {
  if (!aboutText && trustBadges.length === 0) return null;

  return (
    <section
      id="hakkimizda"
      aria-labelledby="dk-about-heading"
      data-demo-section="about"
      className={surface === "white" ? "bg-white" : "bg-[var(--dk-band)]"}
    >
      <div className={styles.split}>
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

        <div className="min-w-0">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--demo-ink)]">
            Klinik Hakkında
          </p>
          <h2 id="dk-about-heading" className="mt-2.5">
            {businessName.length > 40 ? "Klinik yaklaşımımız" : businessName}
          </h2>

          {aboutText && (
            <p className="mt-5 max-w-[56ch] whitespace-pre-line text-[16px] leading-[1.74] text-[#354853]">
              {aboutText}
            </p>
          )}

          {trustBadges.length > 0 && (
            <ul
              aria-label="Klinik öne çıkanları"
              className={`flex flex-wrap gap-2.5 text-[14px] font-semibold text-[#0b1922] ${
                aboutText ? "mt-7 border-t border-[#102029]/10 pt-6" : "mt-6"
              }`}
            >
              {trustBadges.map((badge) => (
                <li
                  key={badge}
                  className={`inline-flex items-center gap-2 rounded-full border border-[var(--dk-glaze-border)] px-3.5 py-1.5 ${
                    surface === "white" ? "bg-[var(--dk-glaze)]" : "bg-white"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 shrink-0 rounded-full bg-[var(--dk-lively)]"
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
