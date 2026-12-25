"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { Check } from "lucide-react";
import { DemoActionButton } from "@/components/demo/shared/demo-action-buttons";
import { DemoReveal } from "@/components/demo/shared/demo-reveal";
import { DemoSectionHeader } from "@/components/demo/shared/demo-section-header";
import { TasimacilikAssurances } from "@/components/demo/tasimacilik/tasimacilik-assurances";
import { buildTasimacilikProcessSteps } from "@/components/demo/tasimacilik/tasimacilik-helpers";
import type { TasimacilikDemoConfig } from "@/lib/growb-demo-types";

export interface TasimacilikProcessProps {
  sectionIndex: string;
  config: TasimacilikDemoConfig;
  telHref: string | null;
  whatsappHref: string | null;
}

export function TasimacilikProcess({
  sectionIndex,
  config,
  telHref,
  whatsappHref,
}: TasimacilikProcessProps) {
  const steps = buildTasimacilikProcessSteps(config);
  const [activeIndex, setActiveIndex] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const activeStep = steps[activeIndex] ?? steps[0];
  if (!activeStep) {
    return null;
  }

  const handleTabKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex: number | null = null;
    if (event.key === "ArrowRight") nextIndex = (index + 1) % steps.length;
    else if (event.key === "ArrowLeft") nextIndex = (index - 1 + steps.length) % steps.length;
    else if (event.key === "Home") nextIndex = 0;
    else if (event.key === "End") nextIndex = steps.length - 1;

    if (nextIndex !== null) {
      event.preventDefault();
      setActiveIndex(nextIndex);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  const primaryActionHref = whatsappHref ?? telHref;
  const primaryActionLabel = whatsappHref ? "WhatsApp ile Planla" : "Telefonla Bilgi Al";

  return (
    <section
      id="surec"
      className="scroll-mt-20 border-b border-[#14181F]/10 bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <DemoReveal>
          <DemoSectionHeader
            index={sectionIndex}
            eyebrow="TAŞINMA SÜRECİ"
            title="İlk görüşmeden teslimata düzenli ve şeffaf akış"
            lead="Belirsizliği azaltan, adım adım planlanan bir taşınma süreciyle gününüzü önceden netleştirin."
          />
        </DemoReveal>

        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
          <DemoReveal delayMs={40} className="lg:col-span-5">
            <figure className="overflow-hidden rounded-3xl border border-[#14181F]/10 bg-[#F6F4EF] shadow-[0_18px_42px_-20px_rgba(16,20,26,0.16)]">
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src="/demo/tasimacilik/packing-craft.webp"
                  alt="Koruyucu ambalaj malzemeleri, katlanmış taşıma örtüleri ve düzenli koliler"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
              <figcaption
                className="px-6 py-4 text-white"
                style={{ backgroundColor: "var(--demo-hero-bg)" }}
              >
                <p
                  className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em]"
                  style={{ color: "var(--demo-accent-on-dark)" }}
                >
                  / PLANLI HAZIRLIK &amp; ÖZEN
                </p>
                <p className="mt-1 text-sm font-semibold text-white">
                  Her eşya için düzenli hazırlık ve kontrollü yerleşim
                </p>
              </figcaption>
            </figure>
          </DemoReveal>

          <DemoReveal delayMs={90} className="lg:col-span-7">
            <div
              role="tablist"
              aria-label="Taşınma aşamaları"
              className="grid gap-2 rounded-2xl border border-[#14181F]/10 bg-[#F6F4EF] p-1.5 sm:grid-cols-3"
            >
              {steps.map((step, index) => {
                const isSelected = index === activeIndex;
                return (
                  <button
                    key={step.id}
                    ref={(el) => {
                      tabRefs.current[index] = el;
                    }}
                    type="button"
                    role="tab"
                    id={`tasimacilik-tab-${step.id}`}
                    aria-selected={isSelected}
                    aria-controls={`tasimacilik-panel-${step.id}`}
                    tabIndex={isSelected ? 0 : -1}
                    onClick={() => setActiveIndex(index)}
                    onKeyDown={(e) => handleTabKeyDown(e, index)}
                    className={`flex flex-col items-start rounded-xl border px-4 py-3 text-left transition-all ${
                      isSelected
                        ? "border-[#14181F]/15 bg-white shadow-sm"
                        : "border-transparent bg-transparent hover:bg-white/60"
                    }`}
                  >
                    <span
                      className="font-mono text-[11px] font-semibold tracking-[0.08em]"
                      style={{
                        color: isSelected ? "var(--demo-primary-ink)" : "#57606F",
                      }}
                    >
                      {step.code}
                    </span>
                    <span className="mt-0.5 text-sm font-bold text-[#14181F]">
                      {step.shortTitle}
                    </span>
                  </button>
                );
              })}
            </div>

            <div
              id={`tasimacilik-panel-${activeStep.id}`}
              role="tabpanel"
              aria-labelledby={`tasimacilik-tab-${activeStep.id}`}
              className="mt-4 rounded-3xl border border-[#14181F]/10 bg-[#F6F4EF]/75 p-6 sm:p-8"
            >
              <span
                className="inline-flex items-center rounded-full border px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.08em]"
                style={{
                  backgroundColor: "var(--demo-primary-soft)",
                  borderColor: "var(--demo-primary-soft-border)",
                  color: "var(--demo-primary-ink)",
                }}
              >
                {activeStep.code} · {activeStep.shortTitle}
              </span>

              <h3 className="mt-4 text-xl font-extrabold leading-snug tracking-[-0.02em] text-[#14181F] sm:text-2xl">
                {activeStep.headline}
              </h3>

              <p className="mt-3 text-sm leading-[1.72] text-[#4B5563] sm:text-base">
                {activeStep.description}
              </p>

              <ul className="mt-5 flex flex-wrap gap-2" aria-label="Adım öne çıkanları">
                {activeStep.highlights.map((tag) => (
                  <li
                    key={tag}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#14181F]/10 bg-white px-3 py-1.5 text-xs font-semibold text-[#14181F]"
                  >
                    <Check
                      className="h-3.5 w-3.5 shrink-0"
                      style={{ color: "var(--demo-primary-ink)" }}
                      aria-hidden="true"
                    />
                    <span>{tag}</span>
                  </li>
                ))}
              </ul>

              {primaryActionHref && (
                <div className="mt-7">
                  <DemoActionButton
                    href={primaryActionHref}
                    label={primaryActionLabel}
                    icon={whatsappHref ? "whatsapp" : "phone"}
                    variant={whatsappHref ? "whatsapp" : "light-primary"}
                    external={Boolean(whatsappHref)}
                  />
                </div>
              )}
            </div>
          </DemoReveal>
        </div>

        <TasimacilikAssurances config={config} />
      </div>
    </section>
  );
}
