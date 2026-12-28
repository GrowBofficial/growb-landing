import React from "react";
import { getBusinessInitials, type DemoPerson } from "@/lib/growb-demo-types";
import styles from "./saglik.module.css";

interface SaglikPeopleProps {
  people: DemoPerson[];
  surface?: "white" | "linen";
}

export function SaglikPeople({ people, surface = "linen" }: SaglikPeopleProps) {
  if (people.length === 0) return null;

  const isSingle = people.length === 1;
  const gridCols = isSingle
    ? "grid-cols-1 max-w-xl"
    : people.length === 2
      ? "grid-cols-1 sm:grid-cols-2"
      : people.length === 4
        ? "grid-cols-1 sm:grid-cols-2"
        : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3";

  return (
    <section
      id="ekip"
      aria-labelledby="sg-people-heading"
      className={surface === "white" ? "bg-white" : "bg-[var(--demo-paper)]"}
    >
      <div className={styles.band}>
        <div className="mb-9 max-w-[54ch] lg:mb-11">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--demo-ink)]">
            {isSingle ? "Görüşme Yapacağınız İsim" : "Ekibimiz"}
          </p>
          <h2 id="sg-people-heading" className="mt-2.5">
            {isSingle ? "Sizi kim karşılayacak?" : "Sizi karşılayacak ekip"}
          </h2>
          <p className="mt-3.5 text-[15.5px] leading-[1.68] text-[#46545a]">
            {isSingle
              ? "Randevu ve değerlendirme sürecinde doğrudan iletişim kurabileceğiniz isim."
              : "Görüşme ve takip sürecinde iletişim kuracağınız isimler."}
          </p>
        </div>

        <ul className={`grid gap-4 sm:gap-5 ${gridCols}`}>
          {people.map((person, index) => (
            <li
              key={`${person.name}-${index}`}
              className={`flex items-center gap-4 rounded-2xl border border-[#182226]/10 p-5 sm:p-6 ${
                surface === "white" ? "bg-[var(--demo-paper)]" : "bg-white"
              }`}
            >
              <span
                aria-hidden="true"
                className="ring-[#182226]/8 flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[var(--sg-soft-tint)] text-base font-bold tracking-tight text-[var(--demo-ink)] ring-1"
              >
                {getBusinessInitials(person.name)}
              </span>
              <div className="min-w-0">
                <h3 className="text-[1.03rem] font-bold leading-snug tracking-[-0.015em] text-[#131c20]">
                  {person.name}
                </h3>
                {person.title && (
                  <p className="mt-1 text-[14px] leading-snug text-[#46545a]">{person.title}</p>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
