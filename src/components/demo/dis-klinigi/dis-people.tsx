import React from "react";
import type { DemoPerson } from "@/lib/growb-demo-types";
import { DemoPeopleList } from "../shared/demo-people-list";
import styles from "./dis.module.css";

interface DisPeopleProps {
  people: DemoPerson[];
  surface?: "white" | "porcelain";
}

const CLINICIAN_TITLE_REGEX =
  /diş\s*hekim|hekim|dt\.|dr\.|ortodont|pedodont|endodont|periodont|protez|çene\s*cerrah|restoratif/i;

export function DisPeople({ people, surface = "white" }: DisPeopleProps) {
  if (people.length === 0) return null;

  const isSingle = people.length === 1;
  const allClinicians = people.every((p) =>
    Boolean(p.title && CLINICIAN_TITLE_REGEX.test(p.title))
  );

  const eyebrow = isSingle
    ? allClinicians
      ? "Diş Hekimi"
      : "Klinikte Karşılama"
    : allClinicians
      ? "Hekimlerimiz"
      : "Klinik Ekibimiz";

  const heading = isSingle
    ? allClinicians
      ? "Sizi karşılayacak hekim"
      : "Sizi karşılayacak isim"
    : allClinicians
      ? "Klinikte görev yapan hekimler"
      : "Klinikte sizi karşılayacak ekip";

  const cardSurface = surface === "white" ? "bg-[var(--dk-band)]" : "bg-white";

  return (
    <section
      id="ekip"
      aria-labelledby="dk-people-heading"
      data-demo-section="team"
      className={surface === "white" ? "bg-white" : "bg-[var(--dk-band)]"}
    >
      <div className={styles.band}>
        <div className="mb-8 max-w-[54ch] lg:mb-10">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--demo-ink)]">
            {eyebrow}
          </p>
          <h2 id="dk-people-heading" className="mt-2.5">
            {heading}
          </h2>
          <p className="mt-3 text-[15.5px] leading-[1.68] text-[#425560]">
            {isSingle
              ? "Muayene ve tedavi planlamasında iletişim kuracağınız isim."
              : "Muayene, bilgilendirme ve randevu sürecinde iletişim kuracağınız isimler."}
          </p>
        </div>

        <DemoPeopleList
          people={people}
          cardClassName={`flex items-center gap-4 rounded-[1.75rem] border border-[#102029]/10 p-5 sm:p-6 ${cardSurface}`}
          avatarClassName="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[var(--dk-glaze-border)] bg-[var(--dk-glaze)] text-[15px] font-extrabold tracking-tight text-[var(--demo-ink)]"
          nameClassName="text-[1.03rem] font-bold leading-snug tracking-[-0.015em] text-[#0b1922]"
          titleClassName="mt-1 text-[14px] leading-snug text-[#425560]"
        />
      </div>
    </section>
  );
}
