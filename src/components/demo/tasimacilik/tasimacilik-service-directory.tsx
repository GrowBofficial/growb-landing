import React from "react";
import Image from "next/image";
import { ArrowUpRight, Building2, Home, Package, Route, Truck, Warehouse } from "lucide-react";
import { DemoReveal } from "@/components/demo/shared/demo-reveal";
import {
  getServiceDescriptionTr,
  getServiceIconKey,
  type TasimacilikIconKey,
} from "@/components/demo/tasimacilik/tasimacilik-helpers";

export interface ServiceCtaTarget {
  href: string;
  external: boolean;
  label: string;
}

export function renderServiceIcon(key: TasimacilikIconKey, className: string) {
  switch (key) {
    case "home":
      return <Home className={className} aria-hidden="true" />;
    case "office":
      return <Building2 className={className} aria-hidden="true" />;
    case "storage":
      return <Warehouse className={className} aria-hidden="true" />;
    case "intercity":
      return <Route className={className} aria-hidden="true" />;
    case "package":
      return <Package className={className} aria-hidden="true" />;
    case "elevator":
      return <Building2 className={className} aria-hidden="true" />;
    default:
      return <Truck className={className} aria-hidden="true" />;
  }
}

export interface SingleServiceShowcaseProps {
  mode: string;
  locationLabel: string;
  cta: ServiceCtaTarget | null;
}

export function SingleServiceShowcase({ mode, locationLabel, cta }: SingleServiceShowcaseProps) {
  const iconKey = getServiceIconKey(mode);
  const showcaseImage =
    iconKey === "storage"
      ? {
          src: "/demo/tasimacilik/storage-facility.webp",
          alt: "Düzenli ahşap sandıklar ve koruyucu sarımlı eşya depolama alanı",
          position: "object-center",
        }
      : iconKey === "intercity"
        ? {
            src: "/demo/tasimacilik/route-horizon.webp",
            alt: "Şehirlerarası taşımacılık otoyol görünümü",
            position: "object-center",
          }
        : {
            src: "/demo/tasimacilik/hero-moving.webp",
            alt: "Gün ışığı alan modern dairede düzenli taşınma kolileri ve koruyucu örtülü mobilya",
            position: "object-[78%_center]",
          };

  return (
    <DemoReveal delayMs={60} className="mt-10">
      <div className="grid overflow-hidden rounded-3xl border border-[#14181F]/10 bg-white shadow-[0_18px_42px_-20px_rgba(16,20,26,0.16)] lg:grid-cols-12">
        <div className="relative min-h-[260px] lg:col-span-5">
          <Image
            src={showcaseImage.src}
            alt={showcaseImage.alt}
            fill
            sizes="(max-width: 1024px) 100vw, 42vw"
            className={`object-cover ${showcaseImage.position}`}
          />
        </div>
        <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-7">
          <div>
            <div className="flex items-center justify-between gap-3">
              <span
                className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border"
                style={{
                  backgroundColor: "var(--demo-primary-soft)",
                  borderColor: "var(--demo-primary-soft-border)",
                  color: "var(--demo-primary-ink)",
                }}
              >
                {renderServiceIcon(iconKey, "h-5 w-5")}
              </span>
              <span className="font-mono text-xs font-semibold text-[#57606F]">/01</span>
            </div>

            <h3 className="mt-6 text-2xl font-extrabold tracking-[-0.025em] text-[#14181F] sm:text-3xl">
              {mode}
            </h3>
            <p className="mt-3 max-w-[54ch] text-base leading-relaxed text-[#4B5563]">
              {getServiceDescriptionTr(mode, locationLabel)}
            </p>
          </div>

          {cta && (
            <div className="mt-8 border-t border-[#14181F]/10 pt-6">
              <a
                href={cta.href}
                target={cta.external ? "_blank" : undefined}
                rel={cta.external ? "noopener noreferrer" : undefined}
                className="inline-flex items-center gap-2 rounded-full border px-5 py-3 text-sm font-semibold transition-all hover:brightness-105"
                style={{
                  backgroundColor: "var(--demo-cta-light-bg)",
                  color: "var(--demo-cta-light-fg)",
                  borderColor: "var(--demo-cta-light-border)",
                }}
              >
                <span>{cta.label}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          )}
        </div>
      </div>
    </DemoReveal>
  );
}

export interface ServiceDirectoryBoardProps {
  modes: string[];
  totalCount: number;
  startNumber: number;
  getCtaForMode: (mode: string) => ServiceCtaTarget | null;
}

export function ServiceDirectoryBoard({
  modes,
  totalCount,
  startNumber,
  getCtaForMode,
}: ServiceDirectoryBoardProps) {
  return (
    <DemoReveal delayMs={120} className="mt-8">
      <div className="rounded-3xl border border-[#14181F]/10 bg-white p-6 shadow-sm sm:p-8">
        <div className="flex flex-wrap items-end justify-between gap-3 border-b border-[#14181F]/10 pb-4">
          <div>
            <p
              className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em]"
              style={{ color: "var(--demo-primary-ink)" }}
            >
              / DİĞER TAŞIMA SEÇENEKLERİ
            </p>
            <h3 className="mt-1 text-lg font-bold text-[#14181F]">
              Tüm Hizmet Kapsamı ({totalCount} Hizmet)
            </h3>
          </div>
        </div>

        <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
          {modes.map((mode, idx) => {
            const cta = getCtaForMode(mode);
            const num = String(idx + startNumber).padStart(2, "0");
            const rowContent = (
              <>
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#14181F] font-mono text-[11px] font-semibold text-white">
                  {num}
                </span>
                <span className="min-w-0 flex-1 truncate text-sm font-semibold text-[#14181F]">
                  {mode}
                </span>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 text-[#57606F] transition-colors group-hover:text-[#14181F]"
                  aria-hidden="true"
                />
              </>
            );

            return (
              <li key={`${mode}-${idx}`}>
                {cta ? (
                  <a
                    href={cta.href}
                    target={cta.external ? "_blank" : undefined}
                    rel={cta.external ? "noopener noreferrer" : undefined}
                    className="group flex items-center gap-3 rounded-2xl border border-[#14181F]/10 bg-[#F6F4EF]/70 px-3.5 py-3 transition-colors hover:border-[#14181F]/25 hover:bg-white"
                  >
                    {rowContent}
                  </a>
                ) : (
                  <div className="flex items-center gap-3 rounded-2xl border border-[#14181F]/10 bg-[#F6F4EF]/70 px-3.5 py-3">
                    {rowContent}
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </DemoReveal>
  );
}
