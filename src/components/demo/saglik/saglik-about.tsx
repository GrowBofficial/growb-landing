import React from "react";
import Image from "next/image";
import { SAGLIK_LOUNGE_PHOTO } from "./saglik-media";
import styles from "./saglik.module.css";

interface SaglikAboutProps {
  businessName: string;
  aboutText?: string;
  trustBadges: string[];
  surface?: "white" | "linen";
}

export function SaglikAbout({
  businessName,
  aboutText,
  trustBadges,
  surface = "linen",
}: SaglikAboutProps) {
  if (!aboutText && trustBadges.length === 0) return null;

  return (
    <section
      id="hakkimizda"
      aria-labelledby="sg-about-heading"
      data-demo-section="about"
      className={surface === "white" ? "bg-white" : "bg-[var(--demo-paper)]"}
    >
      <div className={styles.split}>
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

        <div className="min-w-0">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--demo-ink)]">
            Hakkımızda
          </p>
          <h2 id="sg-about-heading" className="mt-2.5">
            {businessName.length > 40 ? "Yaklaşımımız ve çalışma düzenimiz" : businessName}
          </h2>

          {aboutText && (
            <p className="mt-5 max-w-[56ch] whitespace-pre-line text-[16px] leading-[1.74] text-[#3a474d]">
              {aboutText}
            </p>
          )}

          {trustBadges.length > 0 && (
            <ul
              aria-label="Öne çıkan bilgiler"
              className={`flex flex-wrap gap-x-6 gap-y-3 text-[15px] font-semibold text-[#131c20] ${
                aboutText ? "border-[#182226]/12 mt-7 border-t pt-6" : "mt-6"
              }`}
            >
              {trustBadges.map((badge) => (
                <li key={badge} className="flex items-center gap-2.5">
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 shrink-0 rounded-full bg-[var(--demo-accent)]"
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
