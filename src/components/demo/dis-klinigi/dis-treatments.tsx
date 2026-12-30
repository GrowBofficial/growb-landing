import React from "react";
import { DemoDisclosure } from "../shared/demo-disclosure";
import {
  resolveDisTreatments,
  type DisResolvedTreatment,
  type DisTreatmentGroup,
} from "./dis-treatments-data";
import styles from "./dis.module.css";

interface DisTreatmentsProps {
  services: string[];
  surface?: "white" | "porcelain";
}

function TreatmentCard({
  item,
  cardSurface,
  featured = false,
  headingLevel = "h4",
}: {
  item: DisResolvedTreatment;
  cardSurface: string;
  featured?: boolean;
  headingLevel?: "h3" | "h4";
}) {
  const hasDescription = Boolean(item.description);
  const HeadingTag = headingLevel;

  return (
    <li
      className={`rounded-[1.5rem] border border-[#102029]/10 ${cardSurface} ${
        featured
          ? "p-6 sm:p-7"
          : hasDescription
            ? "p-5 sm:p-6"
            : "flex items-center px-5 py-4 sm:px-6 sm:py-5"
      }`}
    >
      <div className={`flex ${hasDescription ? "items-start" : "items-center"} gap-3.5`}>
        <span
          aria-hidden="true"
          className={`${
            hasDescription ? "mt-2" : ""
          } h-2.5 w-2.5 shrink-0 rounded-full bg-[var(--dk-lively)]`}
        />
        <div className="min-w-0">
          <HeadingTag
            className={`${
              featured ? "text-[1.12rem]" : "text-[1rem]"
            } font-bold leading-snug tracking-[-0.018em] text-[#0b1922]`}
          >
            {item.name}
          </HeadingTag>
          {item.description && (
            <p className="mt-1.5 text-[14.5px] leading-[1.64] text-[#425560]">{item.description}</p>
          )}
        </div>
      </div>
    </li>
  );
}

function GroupedTreatments({
  groups,
  cardSurface,
}: {
  groups: DisTreatmentGroup[];
  cardSurface: string;
}) {
  return (
    <>
      <nav aria-label="Tedavi grupları" className="mb-8 flex flex-wrap items-center gap-2 sm:mb-10">
        {groups.map((group) => (
          <a
            key={group.key}
            href={`#${group.id}`}
            className="inline-flex items-center gap-2 rounded-full border border-[var(--dk-glaze-border)] bg-white px-4 py-2 text-[14px] font-semibold text-[var(--demo-ink)] transition-colors hover:bg-[var(--dk-glaze)]"
          >
            <span>{group.shortLabel}</span>
            <span className="rounded-full bg-[var(--dk-glaze)] px-2 py-0.5 text-xs font-bold tabular-nums text-[var(--demo-ink)]">
              {group.items.length}
            </span>
          </a>
        ))}
      </nav>

      <div className="space-y-9 sm:space-y-11">
        {groups.map((group) => (
          <div key={group.key} id={group.id}>
            <div className="mb-4 flex items-center justify-between gap-4 border-b border-[#102029]/10 pb-3">
              <div className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="h-3 w-3 shrink-0 rounded-full bg-[var(--dk-lively)]"
                />
                <h3 className="text-[1.18rem] font-bold tracking-[-0.024em] text-[#0b1922] sm:text-[1.28rem]">
                  {group.label}
                </h3>
              </div>
              <span className="text-xs font-bold uppercase tracking-[0.12em] text-[#4f6470]">
                {group.items.length} tedavi
              </span>
            </div>

            <ul className={styles.treatmentGrid}>
              {group.items.map((item) => (
                <TreatmentCard key={item.name} item={item} cardSurface={cardSurface} />
              ))}
            </ul>
          </div>
        ))}
      </div>
    </>
  );
}

export function DisTreatments({ services, surface = "porcelain" }: DisTreatmentsProps) {
  if (services.length === 0) return null;

  const { isGrouped, groups, flatItems } = resolveDisTreatments(services);
  const isSingle = flatItems.length === 1;
  const cardSurface = surface === "white" ? "bg-[var(--dk-band)]" : "bg-white";
  const visibleFlat = flatItems.slice(0, 8);
  const hiddenFlat = flatItems.slice(8);

  return (
    <section
      id="tedaviler"
      aria-labelledby="dk-treatments-heading"
      data-demo-section="services"
      className={surface === "white" ? "bg-white" : "bg-[var(--dk-band)]"}
    >
      <div className={styles.band}>
        <div className="mb-8 flex flex-col gap-3 md:mb-10 md:flex-row md:items-end md:justify-between">
          <div className="max-w-[54ch]">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--demo-ink)]">
              Tedaviler
            </p>
            <h2 id="dk-treatments-heading" className="mt-2.5">
              {isSingle ? "Hangi konuda başvurabilirsiniz?" : "Ağız ve diş sağlığı uygulamaları"}
            </h2>
          </div>
          <p className="max-w-[42ch] text-[15px] leading-[1.66] text-[#425560]">
            Aradığınız işlemi kolayca bulabilmeniz için tüm başlıklar aşağıda yer alır. Size uygun
            yol muayene sonrasında birlikte netleştirilir.
          </p>
        </div>

        {isGrouped ? (
          <GroupedTreatments groups={groups} cardSurface={cardSurface} />
        ) : (
          <div>
            <ul className={isSingle ? "grid max-w-2xl grid-cols-1" : styles.treatmentGrid}>
              {visibleFlat.map((item) => (
                <TreatmentCard
                  key={item.name}
                  item={item}
                  cardSurface={cardSurface}
                  featured={isSingle}
                  headingLevel="h3"
                />
              ))}
            </ul>

            {hiddenFlat.length > 0 && (
              <div className="mt-6">
                <DemoDisclosure title={`Diğer tedaviler (${hiddenFlat.length})`}>
                  <ul className={`${styles.treatmentGrid} pt-2`}>
                    {hiddenFlat.map((item) => (
                      <TreatmentCard
                        key={item.name}
                        item={item}
                        cardSurface={cardSurface}
                        headingLevel="h3"
                      />
                    ))}
                  </ul>
                </DemoDisclosure>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
