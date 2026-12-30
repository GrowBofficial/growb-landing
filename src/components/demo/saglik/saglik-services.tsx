import React from "react";
import { DemoDisclosure } from "../shared/demo-disclosure";
import { saglikServiceDescription, saglikServiceIcon } from "./saglik-media";
import styles from "./saglik.module.css";

interface SaglikServicesProps {
  services: string[];
  surface?: "white" | "linen";
}

function ServiceItems({
  items,
  isSingle,
  surface,
}: {
  items: string[];
  isSingle: boolean;
  surface: "white" | "linen";
}) {
  return (
    <ul className={isSingle ? "grid grid-cols-1" : styles.serviceGrid}>
      {items.map((service) => {
        const Icon = saglikServiceIcon(service);
        return (
          <li
            key={service}
            className={
              isSingle
                ? "rounded-2xl border border-[#182226]/10 bg-[var(--demo-paper)] p-6 sm:p-7"
                : "border-[#182226]/12 border-t pt-5"
            }
          >
            <div className="flex items-start gap-4">
              <span
                className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${
                  surface === "white" && !isSingle
                    ? "bg-[var(--sg-soft-tint)] text-[var(--demo-ink)]"
                    : "bg-white text-[var(--demo-ink)] ring-1 ring-[#182226]/10"
                }`}
              >
                <Icon size={19} aria-hidden="true" strokeWidth={1.85} />
              </span>
              <div className="min-w-0">
                <h3 className="text-[1.04rem] font-bold leading-snug tracking-[-0.02em] text-[#131c20]">
                  {service}
                </h3>
                <p className="mt-1.5 text-[14.5px] leading-[1.65] text-[#46545a]">
                  {saglikServiceDescription(service)}
                </p>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

export function SaglikServices({ services, surface = "white" }: SaglikServicesProps) {
  if (services.length === 0) return null;

  const isSingle = services.length === 1;
  const visibleServices = services.slice(0, 8);
  const hiddenServices = services.slice(8);

  return (
    <section
      id="hizmetler"
      aria-labelledby="sg-services-heading"
      data-demo-section="services"
      className={surface === "white" ? "bg-white" : "bg-[var(--demo-paper)]"}
    >
      <div className={styles.section}>
        <div className="md:sticky md:top-24">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--demo-ink)]">
            Çalışma Alanları
          </p>
          <h2 id="sg-services-heading" className="mt-2.5">
            {isSingle ? "Hangi alanda destek veriyoruz?" : "Hangi konularda başvurabilirsiniz?"}
          </h2>
          <p className="mt-4 max-w-[36ch] text-[15.5px] leading-[1.68] text-[#46545a]">
            İlk görüşmede ihtiyacınız sakin bir şekilde dinlenir; size uygun değerlendirme ve takip
            süreci birlikte konuşulur.
          </p>
        </div>

        <div>
          <ServiceItems items={visibleServices} isSingle={isSingle} surface={surface} />

          {hiddenServices.length > 0 && (
            <div className="mt-6">
              <DemoDisclosure title={`Diğer çalışma alanları (${hiddenServices.length})`}>
                <div className="pt-2">
                  <ServiceItems items={hiddenServices} isSingle={false} surface={surface} />
                </div>
              </DemoDisclosure>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
