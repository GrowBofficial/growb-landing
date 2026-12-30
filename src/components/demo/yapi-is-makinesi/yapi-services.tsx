import React from "react";
import { DemoDisclosure } from "../shared/demo-disclosure";
import { resolveYapiServiceItems, type YapiResolvedService } from "./yapi-media";
import styles from "./yapi.module.css";

interface YapiServicesProps {
  services: string[];
  intro: string;
  surface?: "white" | "concrete";
}

function ServiceList({
  items,
  offset,
  isSingle,
  surface,
}: {
  items: YapiResolvedService[];
  offset: number;
  isSingle: boolean;
  surface: "white" | "concrete";
}) {
  if (isSingle && items[0]) {
    const item = items[0];
    return (
      <div
        className={`border border-l-4 border-[#171513]/15 border-l-[var(--demo-accent)] p-6 sm:p-8 ${
          surface === "white" ? "bg-[var(--demo-paper)]" : "bg-white"
        }`}
      >
        <h3 className="text-[1.35rem] font-extrabold leading-snug tracking-[-0.025em] text-[#141210] sm:text-[1.5rem]">
          {item.name}
        </h3>
        {item.description && (
          <p className="mt-3 max-w-[54ch] text-[15.5px] leading-[1.68] text-[#47433e]">
            {item.description}
          </p>
        )}
      </div>
    );
  }

  return (
    <ul className={styles.serviceGrid}>
      {items.map((item, idx) => {
        const number = String(offset + idx + 1).padStart(2, "0");
        const hasDescription = Boolean(item.description);

        return (
          <li
            key={item.name}
            className={`border-t border-[#171513]/15 ${hasDescription ? "py-5" : "py-5 sm:py-6"}`}
          >
            <div className="flex items-baseline gap-3.5">
              <span
                aria-hidden="true"
                className="shrink-0 font-mono text-xs font-bold tracking-[0.1em] text-[var(--demo-ink)]"
              >
                {number}
              </span>
              <div className="min-w-0">
                <h3
                  className={
                    hasDescription
                      ? "text-[1.08rem] font-extrabold leading-snug tracking-[-0.022em] text-[#141210]"
                      : "text-[1.18rem] font-extrabold leading-snug tracking-[-0.025em] text-[#141210]"
                  }
                >
                  {item.name}
                </h3>
                {item.description && (
                  <p className="mt-2 text-[14.5px] leading-[1.64] text-[#47433e]">
                    {item.description}
                  </p>
                )}
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

export function YapiServices({ services, intro, surface = "white" }: YapiServicesProps) {
  if (services.length === 0) return null;

  const resolved = resolveYapiServiceItems(services);
  const isSingle = resolved.length === 1;
  const visible = resolved.slice(0, 8);
  const hidden = resolved.slice(8);

  return (
    <section
      id="hizmetler"
      aria-labelledby="ym-services-heading"
      data-demo-section="services"
      className={surface === "white" ? "bg-white" : "bg-[var(--demo-paper)]"}
    >
      <div className={styles.section}>
        <div className="md:sticky md:top-24">
          <p className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.14em] text-[var(--demo-ink)]">
            <span aria-hidden="true" className="h-[2px] w-5 bg-[var(--demo-accent)]" />
            <span>Hizmetler</span>
          </p>
          <h2 id="ym-services-heading" className="mt-3">
            {isSingle ? "Hangi alanda çalışıyoruz?" : "Neler yapıyoruz?"}
          </h2>
          <p className="mt-4 max-w-[36ch] text-[15.5px] leading-[1.68] text-[#47433e]">{intro}</p>
        </div>

        <div>
          <ServiceList items={visible} offset={0} isSingle={isSingle} surface={surface} />

          {hidden.length > 0 && (
            <div className="mt-2 border-t border-[#171513]/15">
              <DemoDisclosure title={`Diğer hizmetler (${hidden.length})`}>
                <div className="pt-2">
                  <ServiceList
                    items={hidden}
                    offset={visible.length}
                    isSingle={false}
                    surface={surface}
                  />
                </div>
              </DemoDisclosure>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
