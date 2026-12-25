import React from "react";
import { Building2, Package, ShieldCheck } from "lucide-react";
import { DemoReveal } from "@/components/demo/shared/demo-reveal";
import type { TasimacilikDemoConfig } from "@/lib/growb-demo-types";

export interface TasimacilikAssurancesProps {
  config: TasimacilikDemoConfig;
}

export function TasimacilikAssurances({ config }: TasimacilikAssurancesProps) {
  const assuranceFeatures = [
    config.hasInsuredShipping
      ? {
          id: "insured",
          title: "Sigortalı Taşımacılık",
          description:
            "Taşıma süreci boyunca eşyalarınız için sigortalı nakliyat seçeneği sunulur.",
          icon: ShieldCheck,
        }
      : null,
    config.hasElevatorService
      ? {
          id: "elevator",
          title: "Asansörlü Taşıma",
          description:
            "Uygun cephe ve kat koşullarında dış cephe asansörü ile düzenli ve pratik yükleme yapılır.",
          icon: Building2,
        }
      : null,
    config.hasPackagingService
      ? {
          id: "packaging",
          title: "Profesyonel Paketleme",
          description:
            "Mobilya ve kırılabilir eşyalarınız uygun koruyucu ambalaj malzemeleriyle hazırlanır.",
          icon: Package,
        }
      : null,
  ].filter((item): item is NonNullable<typeof item> => item !== null);

  if (assuranceFeatures.length === 0) {
    return null;
  }

  return (
    <DemoReveal delayMs={120} className="mt-12">
      <div
        className={`grid gap-4 ${
          assuranceFeatures.length === 1
            ? "sm:grid-cols-1"
            : assuranceFeatures.length === 2
              ? "sm:grid-cols-2"
              : "sm:grid-cols-3"
        }`}
      >
        {assuranceFeatures.map((item) => {
          const Icon = item.icon;
          return (
            <article
              key={item.id}
              className="rounded-3xl border border-[#14181F]/10 bg-[#F6F4EF]/75 p-6 transition-colors hover:border-[#14181F]/20 hover:bg-[#F6F4EF]"
            >
              <span
                className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border"
                style={{
                  backgroundColor: "var(--demo-accent-soft)",
                  borderColor: "var(--demo-accent-soft-border)",
                  color: "var(--demo-accent-ink)",
                }}
              >
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <h2 className="mt-4 text-lg font-extrabold tracking-[-0.02em] text-[#14181F]">
                {item.title}
              </h2>
              <p className="mt-2 text-sm leading-[1.66] text-[#4B5563]">{item.description}</p>
            </article>
          );
        })}
      </div>
    </DemoReveal>
  );
}
