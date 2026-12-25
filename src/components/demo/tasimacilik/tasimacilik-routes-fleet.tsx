"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ChevronDown, ChevronUp, MapPin, Navigation } from "lucide-react";
import { DemoReveal } from "@/components/demo/shared/demo-reveal";
import { DemoSectionHeader } from "@/components/demo/shared/demo-section-header";
import { TasimacilikFleetCard } from "@/components/demo/tasimacilik/tasimacilik-fleet-card";
import type { TasimacilikDemoConfig } from "@/lib/growb-demo-types";

export interface TasimacilikRoutesFleetProps {
  sectionIndex: string;
  config: TasimacilikDemoConfig;
  locationLabel: string;
  telHref: string | null;
  whatsappHref: string | null;
}

const INITIAL_ROUTE_LIMIT = 12;

export function TasimacilikRoutesFleet({
  sectionIndex,
  config,
  locationLabel,
  telHref,
  whatsappHref,
}: TasimacilikRoutesFleetProps) {
  const [showAllRoutes, setShowAllRoutes] = useState(false);

  const hasRoutes = config.routes.length > 0;
  const visibleRoutes = showAllRoutes ? config.routes : config.routes.slice(0, INITIAL_ROUTE_LIMIT);
  const hasMoreRoutes = config.routes.length > INITIAL_ROUTE_LIMIT;

  const panoramaImage = hasRoutes
    ? {
        src: "/demo/tasimacilik/route-horizon.webp",
        alt: "Anadolu şehirlerarası otoyol manzarası",
        tag: "/ SEVKİYAT AĞI & GÜZERGÂH PLANLAMASI",
        caption: `${locationLabel} çıkışlı ve varışlı planlı şehir içi ve şehirlerarası sevkiyat düzeni`,
      }
    : {
        src: "/demo/tasimacilik/storage-facility.webp",
        alt: "Düzenli ahşap sandıklar ve koruyucu sarımlı eşyaların yer aldığı modern depolama alanı",
        tag: "/ DÜZENLİ PLANLAMA & MUHAFAZA",
        caption: `${locationLabel} bölgesinde düzenli yükleme, muhafaza ve adrese teslim taşıma koordinasyonu`,
      };

  return (
    <section
      id="guzergahlar"
      className="scroll-mt-20 border-b border-[#14181F]/10 bg-[#F6F4EF] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <DemoReveal>
          <DemoSectionHeader
            index={sectionIndex}
            eyebrow={hasRoutes ? "GÜZERGÂHLAR & FİLO" : "PLANLAMA & MUHAFAZA"}
            title={
              hasRoutes
                ? "Şehir içi ve şehirlerarası aktif taşıma hatları"
                : `${locationLabel} merkezli düzenli taşıma planlaması`
            }
            lead={
              hasRoutes
                ? "Güzergâh ve tarih bilginizi paylaşarak size uygun sefer planlaması hakkında doğrudan bilgi alabilirsiniz."
                : "Taşınma gününüz ve adres detaylarınız doğrultusunda uygun araç ve zaman planlamasını birlikte netleştiriyoruz."
            }
          />
        </DemoReveal>

        <DemoReveal delayMs={40} className="mt-9">
          <figure className="overflow-hidden rounded-3xl border border-[#14181F]/10 bg-white shadow-[0_18px_42px_-20px_rgba(16,20,26,0.16)]">
            <div className="relative aspect-[16/7] w-full sm:aspect-[21/8]">
              <Image
                src={panoramaImage.src}
                alt={panoramaImage.alt}
                fill
                sizes="(max-width: 1280px) 100vw, 1240px"
                className="object-cover"
              />
            </div>
            <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-[#14181F]/10 px-5 py-3.5 text-xs sm:px-6 sm:text-sm">
              <span
                className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em]"
                style={{ color: "var(--demo-primary-ink)" }}
              >
                {panoramaImage.tag}
              </span>
              <span className="text-[#4B5563]">{panoramaImage.caption}</span>
            </figcaption>
          </figure>
        </DemoReveal>

        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          {hasRoutes && (
            <DemoReveal delayMs={70} className="lg:col-span-7">
              <div className="flex h-full flex-col justify-between rounded-3xl border border-[#14181F]/10 bg-white p-6 shadow-sm sm:p-8">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#14181F]/10 pb-5">
                    <div className="flex items-center gap-3">
                      <span
                        className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border"
                        style={{
                          backgroundColor: "var(--demo-primary-soft)",
                          borderColor: "var(--demo-primary-soft-border)",
                          color: "var(--demo-primary-ink)",
                        }}
                      >
                        <Navigation className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <h3 className="text-xl font-extrabold tracking-[-0.02em] text-[#14181F]">
                          Aktif Güzergâhlarımız
                        </h3>
                        <p className="text-xs text-[#57606F]">
                          Düzenli şehir içi ve şehirlerarası sefer hatları
                        </p>
                      </div>
                    </div>

                    <span className="rounded-full border border-[#14181F]/10 bg-[#F6F4EF] px-3 py-1 font-mono text-xs font-semibold text-[#14181F]">
                      {config.routes.length} Hat
                    </span>
                  </div>

                  <ul className="mt-6 flex flex-wrap gap-2.5">
                    {visibleRoutes.map((route, index) => (
                      <li
                        key={`${route}-${index}`}
                        className="border-[#14181F]/12 inline-flex items-center gap-2 rounded-full border bg-[#F6F4EF]/80 px-4 py-2 text-sm font-semibold text-[#14181F]"
                      >
                        <MapPin
                          className="h-3.5 w-3.5 shrink-0"
                          style={{ color: "var(--demo-primary-ink)" }}
                          aria-hidden="true"
                        />
                        <span>{route}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {hasMoreRoutes && (
                  <div className="mt-6 border-t border-[#14181F]/10 pt-4">
                    <button
                      type="button"
                      onClick={() => setShowAllRoutes((prev) => !prev)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold hover:underline"
                      style={{ color: "var(--demo-primary-ink)" }}
                    >
                      {showAllRoutes ? (
                        <>
                          <span>Daha az güzergâh göster</span>
                          <ChevronUp className="h-4 w-4" aria-hidden="true" />
                        </>
                      ) : (
                        <>
                          <span>Tüm güzergâhları göster ({config.routes.length})</span>
                          <ChevronDown className="h-4 w-4" aria-hidden="true" />
                        </>
                      )}
                    </button>
                  </div>
                )}
              </div>
            </DemoReveal>
          )}

          <DemoReveal delayMs={110} className={hasRoutes ? "lg:col-span-5" : "lg:col-span-12"}>
            <TasimacilikFleetCard
              fleetSummary={config.fleetSummary}
              hasRoutes={hasRoutes}
              locationLabel={locationLabel}
              telHref={telHref}
              whatsappHref={whatsappHref}
            />
          </DemoReveal>
        </div>
      </div>
    </section>
  );
}
