import React from "react";
import styles from "./egitim.module.css";

export interface EgitimOverviewProps {
  ageGroups: readonly string[];
  lessonFormats: readonly string[];
}

/**
 * Section 2: "Kimler için ve nasıl?"
 * Combines ageGroups and lessonFormats into one clean timetable overview.
 * Renders only what is provided in config — never invents levels or group sizes.
 */
export function EgitimOverview({ ageGroups, lessonFormats }: EgitimOverviewProps) {
  const hasAges = ageGroups.length > 0;
  const hasFormats = lessonFormats.length > 0;
  if (!hasAges && !hasFormats) return null;

  const hasBoth = hasAges && hasFormats;

  return (
    <section id="kimler-icin" aria-labelledby="eg-overview-title" className="py-4 sm:py-6 lg:py-8">
      <div className={styles.boardContainer}>
        <div className="mb-4 sm:mb-5">
          <h2 id="eg-overview-title" className={styles.sectionHeading}>
            {hasBoth ? "Kimler için ve nasıl?" : hasAges ? "Kimler katılabilir?" : "Ders düzeni"}
          </h2>
        </div>

        <div className={`grid gap-3.5 sm:gap-4 ${hasBoth ? "lg:grid-cols-2" : "grid-cols-1"}`}>
          {hasAges && (
            <div className="rounded-[24px] border border-[#171a1f]/10 bg-white p-5 sm:p-7">
              <div className="flex items-center gap-2.5">
                <span
                  aria-hidden="true"
                  className="h-5 w-1.5 shrink-0 rounded-full bg-[var(--eg-primary-bar)]"
                />
                <h3 className="text-[16px] font-semibold text-[#171a1f] sm:text-[17px]">
                  Katılımcı ve yaş grupları
                </h3>
              </div>
              <ul aria-label="Yaş grupları" className="mt-4 flex flex-wrap gap-2.5">
                {ageGroups.map((group) => (
                  <li
                    key={group}
                    className="rounded-2xl border border-[var(--eg-tile-primary-soft-border)] bg-[var(--eg-tile-primary-soft-bg)] px-4 py-2 text-[14.5px] font-medium text-[var(--eg-tile-primary-soft-fg)]"
                  >
                    {group}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {hasFormats && (
            <div className="rounded-[24px] border border-[#171a1f]/10 bg-white p-5 sm:p-7">
              <div className="flex items-center gap-2.5">
                <span
                  aria-hidden="true"
                  className="h-5 w-1.5 shrink-0 rounded-full bg-[var(--eg-accent-bar)]"
                />
                <h3 className="text-[16px] font-semibold text-[#171a1f] sm:text-[17px]">
                  Ders işleyişi ve formatları
                </h3>
              </div>
              <ul aria-label="Ders formatları" className="mt-4 flex flex-wrap gap-2.5">
                {lessonFormats.map((format) => (
                  <li
                    key={format}
                    className="rounded-2xl border border-[var(--eg-tile-accent-soft-border)] bg-[var(--eg-tile-accent-soft-bg)] px-4 py-2 text-[14.5px] font-medium text-[var(--eg-tile-accent-soft-fg)]"
                  >
                    {format}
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
