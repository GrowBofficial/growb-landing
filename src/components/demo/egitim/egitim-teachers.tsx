import React from "react";
import type { DemoPerson } from "@/lib/growb-demo-types";
import styles from "./egitim.module.css";

export interface EgitimTeachersProps {
  people: readonly DemoPerson[];
}

/**
 * Section 4: Teachers.
 * Large typographic names with their subject/title (only when given).
 * Deliberately uses flat colour bars and open Lexend typography — NO circular initials avatars.
 */
export function EgitimTeachers({ people }: EgitimTeachersProps) {
  if (people.length === 0) return null;

  const isSingle = people.length === 1;

  return (
    <section
      id="egitmenler"
      aria-labelledby="eg-teachers-title"
      data-demo-section="team"
      className="py-5 sm:py-7 lg:py-9"
    >
      <div className={styles.boardContainer}>
        <div className="rounded-[26px] border border-[#171a1f]/10 bg-white p-5 sm:rounded-[30px] sm:p-8 lg:p-10">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <h2 id="eg-teachers-title" className={styles.sectionHeading}>
              {isSingle ? "Eğitmen" : "Eğitmen kadrosu"}
            </h2>
            <p className="text-[14px] text-[#4a515a]">
              {isSingle
                ? "Derslerinizi yürüten eğitmenle doğrudan tanışabilirsiniz."
                : "Derslerinize eşlik eden eğitmenlerimiz."}
            </p>
          </div>

          <ul
            aria-label="Eğitmenler"
            className={`mt-6 grid gap-x-8 gap-y-5 sm:mt-8 ${
              isSingle ? "max-w-2xl grid-cols-1" : "grid-cols-1 md:grid-cols-2"
            }`}
          >
            {people.map((person, index) => {
              const barColor =
                index % 2 === 0 ? "bg-[var(--eg-primary-bar)]" : "bg-[var(--eg-accent-bar)]";

              return (
                <li
                  key={`${person.name}-${index}`}
                  className="flex items-stretch gap-4 border-t border-[#171a1f]/10 pt-5"
                >
                  <span aria-hidden="true" className={`w-1.5 shrink-0 rounded-full ${barColor}`} />
                  <div className="min-w-0 py-0.5">
                    <h3 className="text-[1.3rem] font-semibold leading-tight tracking-[-0.018em] text-[#171a1f] sm:text-[1.55rem]">
                      {person.name}
                    </h3>
                    {person.title && (
                      <p className="mt-1.5 text-[14.5px] font-medium leading-snug text-[#4a515a] sm:text-[15.5px]">
                        {person.title}
                      </p>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
