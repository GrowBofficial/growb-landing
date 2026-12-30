import React from "react";
import { DemoDisclosure } from "../shared/demo-disclosure";
import { resolveGayrimenkulServices, type GayrimenkulResolvedService } from "./gayrimenkul-media";
import styles from "./gayrimenkul.module.css";

interface GayrimenkulServicesProps {
  services: string[];
  intro: string;
  surface?: "white" | "alabaster";
}

function ServiceItems({
  items,
  isSingle,
  surface,
}: {
  items: GayrimenkulResolvedService[];
  isSingle: boolean;
  surface: "white" | "alabaster";
}) {
  if (isSingle && items[0]) {
    const item = items[0];
    return (
      <div
        className={`border-[#191816]/14 rounded-[2px] border border-l-2 border-l-[var(--demo-accent)] p-6 sm:p-8 ${
          surface === "white" ? "bg-[var(--gm-band)]" : "bg-white"
        }`}
      >
        <h3
          className={`${styles.serif} text-[1.4rem] font-normal leading-snug text-[#151412] sm:text-[1.6rem]`}
        >
          {item.name}
        </h3>
        {item.description && (
          <p className="mt-3 max-w-[54ch] text-[15.5px] leading-[1.7] text-[#4f4b44]">
            {item.description}
          </p>
        )}
      </div>
    );
  }

  return (
    <ul className={styles.serviceGrid}>
      {items.map((item) => {
        const hasDescription = Boolean(item.description);
        return (
          <li
            key={item.name}
            className={`border-[#191816]/14 border-t ${hasDescription ? "py-6" : "py-7"}`}
          >
            <h3
              className={`${styles.serif} font-normal leading-snug tracking-[-0.014em] text-[#151412] ${
                hasDescription ? "text-[1.18rem]" : "text-[1.28rem]"
              }`}
            >
              {item.name}
            </h3>
            {item.description && (
              <p className="mt-2.5 text-[14.5px] leading-[1.68] text-[#5a554e]">
                {item.description}
              </p>
            )}
          </li>
        );
      })}
    </ul>
  );
}

export function GayrimenkulServices({
  services,
  intro,
  surface = "white",
}: GayrimenkulServicesProps) {
  if (services.length === 0) return null;

  const resolved = resolveGayrimenkulServices(services);
  const isSingle = resolved.length === 1;
  const visible = resolved.slice(0, 8);
  const hidden = resolved.slice(8);

  return (
    <section
      id="hizmetler"
      aria-labelledby="gm-services-heading"
      data-demo-section="services"
      className={surface === "white" ? "bg-white" : "bg-[var(--gm-band)]"}
    >
      <div className={styles.section}>
        <div className="md:sticky md:top-24">
          <p className={styles.eyebrow}>
            <span aria-hidden="true" className={styles.eyebrowLine} />
            <span>Hizmetler</span>
          </p>
          <h2 id="gm-services-heading" className="mt-3">
            {isSingle ? "Çalışma alanımız" : "Hangi konularda destek veriyoruz?"}
          </h2>
          <p className="mt-4 max-w-[36ch] text-[15.5px] leading-[1.7] text-[#5a554e]">{intro}</p>
        </div>

        <div>
          <ServiceItems items={visible} isSingle={isSingle} surface={surface} />

          {hidden.length > 0 && (
            <div className="border-[#191816]/14 mt-2 border-t">
              <DemoDisclosure title={`Diğer hizmetler (${hidden.length})`}>
                <div className="pt-2">
                  <ServiceItems items={hidden} isSingle={false} surface={surface} />
                </div>
              </DemoDisclosure>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
