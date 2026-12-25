import React from "react";
import { ArrowUpRight } from "lucide-react";
import { DemoReveal } from "@/components/demo/shared/demo-reveal";
import { DemoSectionHeader } from "@/components/demo/shared/demo-section-header";
import {
  buildTasimacilikWhatsAppMessage,
  getServiceDescriptionTr,
  getServiceIconKey,
} from "@/components/demo/tasimacilik/tasimacilik-helpers";
import {
  renderServiceIcon,
  ServiceDirectoryBoard,
  SingleServiceShowcase,
  type ServiceCtaTarget,
} from "@/components/demo/tasimacilik/tasimacilik-service-directory";
import { buildWhatsAppHref, type TasimacilikDemoConfig } from "@/lib/growb-demo-types";

export interface TasimacilikServicesProps {
  sectionIndex: string;
  config: TasimacilikDemoConfig;
  locationLabel: string;
  telHref: string | null;
}

export function TasimacilikServices({
  sectionIndex,
  config,
  locationLabel,
  telHref,
}: TasimacilikServicesProps) {
  const modes = config.serviceModes;
  if (modes.length === 0) {
    return null;
  }

  const getCtaForMode = (mode: string): ServiceCtaTarget | null => {
    const waHref = buildWhatsAppHref(
      config.whatsappPhone,
      buildTasimacilikWhatsAppMessage(config.businessName, mode)
    );
    if (waHref) {
      return { href: waHref, external: true, label: "WhatsApp'tan Bilgi Al" };
    }
    if (telHref) {
      return { href: telHref, external: false, label: "Fiyat Bilgisi Al" };
    }
    return null;
  };

  const featuredModes = modes.length > 6 ? modes.slice(0, 3) : modes;
  const directoryModes = modes.length > 6 ? modes.slice(3) : [];

  return (
    <section
      id="hizmetler"
      className="scroll-mt-20 border-b border-[#14181F]/10 bg-[#F6F4EF] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <DemoReveal>
          <DemoSectionHeader
            index={sectionIndex}
            eyebrow="TAŞIMACILIK HİZMETLERİ"
            title="İhtiyacınıza uygun düzenli ve planlı taşıma çözümleri"
            lead={`${locationLabel} bölgesinde bireysel ve kurumsal taşınma ihtiyaçları için doğrudan iletişimle planlanan hizmet seçenekleri.`}
          />
        </DemoReveal>

        {modes.length === 1 && modes[0] ? (
          <SingleServiceShowcase
            mode={modes[0]}
            locationLabel={locationLabel}
            cta={getCtaForMode(modes[0])}
          />
        ) : (
          <>
            <div
              className={`mt-10 grid gap-5 ${
                featuredModes.length === 2 ? "md:grid-cols-2" : "md:grid-cols-2 lg:grid-cols-3"
              }`}
            >
              {featuredModes.map((mode, index) => {
                const isFeatured = index === 0;
                const iconKey = getServiceIconKey(mode);
                const cta = getCtaForMode(mode);
                const num = String(index + 1).padStart(2, "0");

                return (
                  <DemoReveal key={`${mode}-${index}`} delayMs={Math.min(index * 60, 180)}>
                    <article
                      style={
                        isFeatured ? { backgroundColor: "var(--demo-featured-bg)" } : undefined
                      }
                      className={`group flex h-full flex-col justify-between rounded-3xl p-6 transition-all duration-300 motion-reduce:transition-none sm:p-7 ${
                        isFeatured
                          ? "border border-white/15 text-white shadow-[0_24px_48px_-20px_rgba(16,20,26,0.45)]"
                          : "border border-[#14181F]/10 bg-white text-[#14181F] shadow-[0_12px_32px_-16px_rgba(16,20,26,0.12)] hover:-translate-y-0.5 hover:border-[#14181F]/20 hover:shadow-[0_18px_38px_-16px_rgba(16,20,26,0.18)]"
                      }`}
                    >
                      <div>
                        <div className="flex items-start justify-between gap-3">
                          <span
                            className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border"
                            style={
                              isFeatured
                                ? {
                                    backgroundColor: "rgba(255,255,255,0.12)",
                                    borderColor: "rgba(255,255,255,0.2)",
                                    color: "var(--demo-accent-on-dark)",
                                  }
                                : {
                                    backgroundColor: "var(--demo-primary-soft)",
                                    borderColor: "var(--demo-primary-soft-border)",
                                    color: "var(--demo-primary-ink)",
                                  }
                            }
                          >
                            {renderServiceIcon(iconKey, "h-5 w-5")}
                          </span>

                          <span
                            className={`font-mono text-xs font-semibold ${
                              isFeatured ? "text-white/65" : "text-[#57606F]"
                            }`}
                          >
                            /{num}
                          </span>
                        </div>

                        <h3
                          className={`mt-6 text-xl font-bold leading-snug tracking-[-0.02em] ${
                            isFeatured ? "text-white" : "text-[#14181F]"
                          }`}
                        >
                          {mode}
                        </h3>

                        <p
                          className={`mt-2.5 text-sm leading-[1.68] ${
                            isFeatured ? "text-white/80" : "text-[#4B5563]"
                          }`}
                        >
                          {getServiceDescriptionTr(mode, locationLabel)}
                        </p>
                      </div>

                      {cta && (
                        <div
                          className={`mt-6 border-t pt-4 ${
                            isFeatured ? "border-white/15" : "border-[#14181F]/10"
                          }`}
                        >
                          <a
                            href={cta.href}
                            target={cta.external ? "_blank" : undefined}
                            rel={cta.external ? "noopener noreferrer" : undefined}
                            style={
                              isFeatured
                                ? { color: "var(--demo-accent-on-dark)" }
                                : { color: "var(--demo-primary-ink)" }
                            }
                            className="inline-flex w-full items-center justify-between gap-2 text-sm font-semibold transition-opacity hover:opacity-80"
                          >
                            <span>{cta.label}</span>
                            <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                          </a>
                        </div>
                      )}
                    </article>
                  </DemoReveal>
                );
              })}
            </div>

            {directoryModes.length > 0 && (
              <ServiceDirectoryBoard
                modes={directoryModes}
                totalCount={modes.length}
                startNumber={4}
                getCtaForMode={getCtaForMode}
              />
            )}
          </>
        )}
      </div>
    </section>
  );
}
