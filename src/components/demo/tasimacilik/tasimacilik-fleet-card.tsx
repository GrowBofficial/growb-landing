import React from "react";
import Image from "next/image";
import { Truck, Warehouse } from "lucide-react";
import { DemoActionButton } from "@/components/demo/shared/demo-action-buttons";

export interface TasimacilikFleetCardProps {
  fleetSummary?: string;
  hasRoutes: boolean;
  locationLabel: string;
  telHref: string | null;
  whatsappHref: string | null;
}

export function TasimacilikFleetCard({
  fleetSummary,
  hasRoutes,
  locationLabel,
  telHref,
  whatsappHref,
}: TasimacilikFleetCardProps) {
  const quickCtaHref = whatsappHref ?? telHref;

  if (fleetSummary) {
    return (
      <div
        style={{ backgroundColor: "var(--demo-featured-bg)" }}
        className="flex h-full flex-col justify-between rounded-3xl border border-white/15 p-6 text-white shadow-[0_24px_48px_-20px_rgba(16,20,26,0.4)] sm:p-8"
      >
        <div>
          <div className="flex items-center justify-between gap-3">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/20 bg-white/10">
              <Truck
                className="h-5 w-5"
                style={{ color: "var(--demo-accent-on-dark)" }}
                aria-hidden="true"
              />
            </span>
            <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-white/60">
              / FİLO &amp; EKİPMAN
            </span>
          </div>

          <h3 className="mt-5 text-xl font-extrabold tracking-[-0.02em] text-white sm:text-2xl">
            Araç Filomuz
          </h3>

          <p className="mt-3 whitespace-pre-line text-sm leading-[1.72] text-white/80 sm:text-base">
            {fleetSummary}
          </p>
        </div>

        {quickCtaHref && (
          <div className="mt-7 border-t border-white/15 pt-5">
            <DemoActionButton
              href={quickCtaHref}
              label="Uygun Araç Planla"
              icon={whatsappHref ? "whatsapp" : "phone"}
              variant="hero-primary"
              external={Boolean(whatsappHref)}
              fullWidth
            />
          </div>
        )}
      </div>
    );
  }

  if (!hasRoutes) {
    return (
      <div className="flex flex-col justify-between gap-6 rounded-3xl border border-[#14181F]/10 bg-white p-6 shadow-sm sm:p-8 lg:flex-row lg:items-center">
        <div className="flex items-start gap-4">
          <span
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border"
            style={{
              backgroundColor: "var(--demo-accent-soft)",
              borderColor: "var(--demo-accent-soft-border)",
              color: "var(--demo-accent-ink)",
            }}
          >
            <Warehouse className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <h3 className="text-lg font-extrabold tracking-[-0.02em] text-[#14181F] sm:text-xl">
              Taşınma Planınız İçin Doğrudan Bilgi Alın
            </h3>
            <p className="mt-1.5 max-w-[58ch] text-sm leading-relaxed text-[#4B5563]">
              {locationLabel} içi veya farklı bir şehir yönündeki taşınma tarihiniz, kat durumunuz
              ve eşya yoğunluğunuz için doğrudan iletişime geçebilirsiniz.
            </p>
          </div>
        </div>

        {quickCtaHref && (
          <div className="shrink-0">
            <DemoActionButton
              href={quickCtaHref}
              label={whatsappHref ? "WhatsApp'tan Sor" : "Bilgi ve Fiyat Al"}
              icon={whatsappHref ? "whatsapp" : "phone"}
              variant={whatsappHref ? "whatsapp" : "light-primary"}
              external={Boolean(whatsappHref)}
              size="lg"
            />
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="grid h-full overflow-hidden rounded-3xl border border-[#14181F]/10 bg-white shadow-sm sm:grid-cols-12">
      <div className="relative min-h-[190px] sm:col-span-5 lg:col-span-12 lg:min-h-[180px]">
        <Image
          src="/demo/tasimacilik/storage-facility.webp"
          alt="Düzenli koruma sandıkları ve depolama koridoru"
          fill
          sizes="(max-width: 1024px) 100vw, 40vw"
          className="object-cover"
        />
      </div>
      <div className="flex flex-col justify-between p-6 sm:col-span-7 sm:p-7 lg:col-span-12">
        <div>
          <span
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border"
            style={{
              backgroundColor: "var(--demo-accent-soft)",
              borderColor: "var(--demo-accent-soft-border)",
              color: "var(--demo-accent-ink)",
            }}
          >
            <Warehouse className="h-5 w-5" aria-hidden="true" />
          </span>
          <h3 className="mt-4 text-lg font-extrabold tracking-[-0.02em] text-[#14181F]">
            Güzergâhınızda Yer ve Gün Planlayın
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
            Listede olmayan bir il veya ilçe için de {locationLabel} merkezli taşınma planınız
            hakkında doğrudan bilgi alabilirsiniz.
          </p>
        </div>

        {quickCtaHref && (
          <div className="mt-6">
            <DemoActionButton
              href={quickCtaHref}
              label="Güzergâh Sor"
              icon={whatsappHref ? "whatsapp" : "phone"}
              variant={whatsappHref ? "whatsapp" : "light-primary"}
              external={Boolean(whatsappHref)}
              fullWidth
            />
          </div>
        )}
      </div>
    </div>
  );
}
