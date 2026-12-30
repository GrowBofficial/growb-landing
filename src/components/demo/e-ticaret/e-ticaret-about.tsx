import React from "react";
import Image from "next/image";
import styles from "./e-ticaret.module.css";

interface ETicaretAboutProps {
  businessName: string;
  aboutText?: string;
  trustBadges: readonly string[];
}

export function ETicaretAbout({ businessName, aboutText, trustBadges }: ETicaretAboutProps) {
  const paragraphs = (aboutText ?? "")
    .split(/\n+/)
    .map((line) => line.trim())
    .filter(Boolean);

  if (paragraphs.length === 0 && trustBadges.length === 0) return null;

  return (
    <section
      id="hakkimizda"
      aria-labelledby="et-about-heading"
      data-demo-section="about"
      className="bg-white"
    >
      <div className={`${styles.container} py-12 sm:py-16 lg:py-20`}>
        <div className="grid items-center gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
          <div className="min-w-0">
            <p className="text-[12px] font-extrabold uppercase tracking-[0.15em] text-[var(--et-brand-ink)]">
              Hakkımızda
            </p>
            <h2 id="et-about-heading" className={`mt-2.5 ${styles.sectionHeading}`}>
              {businessName}
            </h2>

            {paragraphs.length > 0 && (
              <div className="mt-5 space-y-4 text-[16px] leading-[1.7] text-[#35383d]">
                {paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            )}

            {trustBadges.length > 0 && (
              <ul aria-label="Öne çıkan mağaza özellikleri" className="mt-6 flex flex-wrap gap-2.5">
                {trustBadges.map((badge, index) => (
                  <li
                    key={badge}
                    className={`${styles.punchedLabel} inline-flex items-center gap-2 px-3.5 py-2 text-[13.5px] font-bold text-[#111111]`}
                    style={{
                      backgroundColor: index % 2 === 0 ? "var(--et-tag-tint)" : "#FFFFFF",
                    }}
                  >
                    <span aria-hidden="true" className={styles.eyeletSmall} />
                    <span>{badge}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <figure className="min-w-0">
            <div className={styles.photoFrame}>
              <Image
                src="/demo/e-ticaret/paketleme-tezgahi.webp"
                alt="Doğal ahşap mağaza tezgâhında sade kraft ambalaj kâğıdı, keten ip ve baskısız boş ürün etiketleri"
                fill
                sizes="(min-width: 1280px) 540px, (min-width: 1024px) 44vw, 94vw"
                className="object-cover"
              />
            </div>
            <figcaption className="mt-2.5 text-[12.5px] font-medium text-[#52565c]">
              Özenli paketleme ve mağaza hazırlığı (temsilî görsel)
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
