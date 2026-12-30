import React from "react";
import styles from "./egitim.module.css";

export interface EgitimAboutProps {
  businessName: string;
  aboutText?: string;
  trustBadges: readonly string[];
}

/**
 * Section 6: About.
 * Rendered only when aboutText or trustBadges are provided.
 * Uses flat rounded timetable blocks (no photos, no invented credentials).
 */
export function EgitimAbout({ businessName, aboutText, trustBadges }: EgitimAboutProps) {
  const hasAbout = Boolean(aboutText);
  const hasBadges = trustBadges.length > 0;
  if (!hasAbout && !hasBadges) return null;

  const paragraphs = aboutText
    ? aboutText
        .split(/\n+/)
        .map((p) => p.trim())
        .filter(Boolean)
    : [];

  return (
    <section
      id="hakkimizda"
      aria-labelledby="eg-about-title"
      data-demo-section="about"
      className="py-5 sm:py-7 lg:py-9"
    >
      <div className={styles.boardContainer}>
        <div className="grid gap-4 lg:grid-cols-12 lg:gap-5">
          {hasAbout && (
            <div
              className={`rounded-[26px] border border-[#171a1f]/10 bg-white p-5 sm:rounded-[30px] sm:p-8 lg:p-10 ${
                hasBadges ? "lg:col-span-7" : "lg:col-span-12"
              }`}
            >
              <h2 id="eg-about-title" className={styles.sectionHeading}>
                {businessName} hakkında
              </h2>
              <div className="mt-4 space-y-3.5 text-[15.5px] leading-[1.68] text-[#2f353d] sm:mt-5 sm:text-[16.5px]">
                {paragraphs.map((paragraph, index) => (
                  <p key={index} className="max-w-[60ch]">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          )}

          {hasBadges && (
            <div
              className={`rounded-[26px] border border-[var(--eg-tile-accent-soft-border)] bg-[var(--eg-tile-accent-soft-bg)] p-5 text-[var(--eg-tile-accent-soft-fg)] sm:rounded-[30px] sm:p-8 ${
                hasAbout ? "lg:col-span-5" : "lg:col-span-12"
              }`}
            >
              {!hasAbout ? (
                <h2 id="eg-about-title" className={styles.sectionHeading}>
                  Öne çıkanlar
                </h2>
              ) : (
                <h3 className="text-[1.1rem] font-semibold tracking-[-0.015em]">Öne çıkanlar</h3>
              )}
              <ul
                aria-label="Öne çıkan özellikler"
                className={`mt-4 grid gap-2.5 sm:gap-3 ${
                  hasAbout
                    ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-1"
                    : "sm:grid-cols-2 lg:grid-cols-4"
                }`}
              >
                {trustBadges.map((badge, index) => (
                  <li
                    key={badge}
                    className="flex items-center gap-3 rounded-2xl border border-[#171a1f]/10 bg-white px-4 py-3.5 text-[14.5px] font-medium text-[#171a1f] sm:text-[15px]"
                  >
                    <span
                      aria-hidden="true"
                      className={`h-2.5 w-2.5 shrink-0 rounded-[4px] ${
                        index % 2 === 0 ? "bg-[var(--eg-primary-bar)]" : "bg-[var(--eg-accent-bar)]"
                      }`}
                    />
                    <span>{badge}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
