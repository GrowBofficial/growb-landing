import React from "react";
import { ArrowRight } from "lucide-react";
import styles from "./e-ticaret.module.css";

interface ETicaretOrderStripProps {
  hasWhatsapp: boolean;
}

/**
 * The ONE full-colour area in the shop's brand colour.
 * Explains how ordering works in a single horizontal line of three short steps.
 */
export function ETicaretOrderStrip({ hasWhatsapp }: ETicaretOrderStripProps) {
  const steps = hasWhatsapp
    ? [
        { num: "01", label: "Ürünü seçin" },
        { num: "02", label: "WhatsApp’tan yazın" },
        { num: "03", label: "Detay ve teslimatı netleştirin" },
      ]
    : [
        { num: "01", label: "Ürünü seçin" },
        { num: "02", label: "Mağazayı arayın" },
        { num: "03", label: "Detay ve teslimatı netleştirin" },
      ];

  return (
    <section
      id="siparis"
      aria-labelledby="et-order-heading"
      className="border-y-[1.5px] border-[#111111] bg-[var(--et-brand)] text-[var(--et-brand-fg)]"
    >
      <div className={`${styles.container} py-7 sm:py-9 lg:py-10`}>
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between lg:gap-8">
          <div className="shrink-0">
            <h2
              id="et-order-heading"
              className="text-[12px] font-extrabold uppercase tracking-[0.16em] text-[var(--et-brand-fg-muted)]"
            >
              {hasWhatsapp ? "WhatsApp’tan sipariş" : "Sipariş adımları"}
            </h2>
          </div>

          <ol className="flex flex-1 flex-col gap-3.5 md:flex-row md:items-center md:justify-end md:gap-4 lg:gap-6">
            {steps.map((step, index) => (
              <li key={step.num} className="flex items-center gap-3 md:gap-3.5">
                <span
                  aria-hidden="true"
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-[1.5px] border-[var(--et-brand-fg)] text-[12.5px] font-extrabold tabular-nums text-[var(--et-brand-fg)]"
                >
                  {step.num}
                </span>
                <span className="text-[1.05rem] font-extrabold leading-snug tracking-[-0.015em] text-[var(--et-brand-fg)] sm:text-[1.15rem]">
                  {step.label}
                </span>
                {index < steps.length - 1 && (
                  <ArrowRight
                    size={18}
                    aria-hidden="true"
                    className="ml-1 hidden shrink-0 text-[var(--et-brand-fg-muted)] md:inline-block lg:ml-2"
                  />
                )}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
