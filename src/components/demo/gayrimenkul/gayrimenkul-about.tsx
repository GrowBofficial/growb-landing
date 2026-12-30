import React from "react";
import Image from "next/image";
import { GAYRIMENKUL_OFFICE_PHOTO } from "./gayrimenkul-media";
import styles from "./gayrimenkul.module.css";

interface GayrimenkulAboutProps {
  businessName: string;
  aboutText?: string;
  trustBadges: string[];
  surface?: "white" | "alabaster";
}

export function GayrimenkulAbout({
  businessName,
  aboutText,
  trustBadges,
  surface = "alabaster",
}: GayrimenkulAboutProps) {
  if (!aboutText && trustBadges.length === 0) return null;

  return (
    <section
      id="hakkimizda"
      aria-labelledby="gm-about-heading"
      data-demo-section="about"
      className={surface === "white" ? "bg-white" : "bg-[var(--gm-band)]"}
    >
      <div className={styles.split}>
        <div className="w-full">
          <div className={styles.editorialPhoto}>
            <Image
              src={GAYRIMENKUL_OFFICE_PHOTO.src}
              alt={GAYRIMENKUL_OFFICE_PHOTO.alt}
              fill
              sizes="(min-width: 1280px) 520px, (min-width: 768px) 44vw, 94vw"
              className="object-cover"
            />
          </div>
        </div>

        <div className="min-w-0">
          <p className={styles.eyebrow}>
            <span aria-hidden="true" className={styles.eyebrowLine} />
            <span>Hakkımızda</span>
          </p>
          <h2 id="gm-about-heading" className="mt-3">
            {businessName.length > 40 ? "Çalışma yaklaşımımız" : businessName}
          </h2>

          {aboutText && (
            <p className="mt-5 max-w-[54ch] whitespace-pre-line text-[16px] leading-[1.78] text-[#45413b]">
              {aboutText}
            </p>
          )}

          {trustBadges.length > 0 && (
            <ul
              aria-label="Öne çıkan noktalar"
              className={`grid gap-x-8 gap-y-3.5 text-[14.5px] font-medium text-[#191816] sm:grid-cols-2 ${
                aboutText ? "border-[#191816]/14 mt-8 border-t pt-6" : "mt-7"
              }`}
            >
              {trustBadges.map((badge) => (
                <li key={badge} className="flex items-center gap-3">
                  <span aria-hidden="true" className="h-px w-4 shrink-0 bg-[var(--demo-accent)]" />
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
