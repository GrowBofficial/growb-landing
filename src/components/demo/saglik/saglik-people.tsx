import React from "react";
import type { DemoPerson } from "@/lib/growb-demo-types";
import { DemoPeopleList } from "../shared/demo-people-list";
import styles from "./saglik.module.css";

interface SaglikPeopleProps {
  people: DemoPerson[];
  surface?: "white" | "linen";
}

export function SaglikPeople({ people, surface = "linen" }: SaglikPeopleProps) {
  if (people.length === 0) return null;

  const isSingle = people.length === 1;

  return (
    <section
      id="ekip"
      aria-labelledby="sg-people-heading"
      data-demo-section="team"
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

        <DemoPeopleList
          people={people}
          cardClassName={`flex items-center gap-4 rounded-2xl border border-[#182226]/10 p-5 sm:p-6 ${
            surface === "white" ? "bg-[var(--demo-paper)]" : "bg-white"
          }`}
          avatarClassName="ring-[#182226]/8 flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[var(--sg-soft-tint)] text-base font-bold tracking-tight text-[var(--demo-ink)] ring-1"
        />
      </div>
    </section>
  );
}
