import React from "react";
import Image from "next/image";
import { Building2, MapPin, Package, ShieldCheck, Truck } from "lucide-react";
import { DemoActionButton } from "@/components/demo/shared/demo-action-buttons";
import {
  TasimacilikHeroCard,
  TasimacilikHeroFactsBar,
} from "@/components/demo/tasimacilik/tasimacilik-hero-card";
import type { TasimacilikDemoConfig } from "@/lib/growb-demo-types";

export interface TasimacilikHeroProps {
  config: TasimacilikDemoConfig;
  locationLabel: string;
  telHref: string | null;
  whatsappHref: string | null;
  mailtoHref: string | null;
  exploreHref: string;
}

export function TasimacilikHero({
  config,
  locationLabel,
  telHref,
  whatsappHref,
  mailtoHref,
  exploreHref,
}: TasimacilikHeroProps) {
  const isLongName = config.businessName.length > 44;
  const isVeryLongName = config.businessName.length > 78;

  const titleSizeClass = isVeryLongName
    ? "text-2xl sm:text-4xl lg:text-[42px]"
    : isLongName
      ? "text-3xl sm:text-4xl lg:text-5xl"
      : "text-3xl sm:text-5xl lg:text-[58px]";

  const activeHighlights = [
    config.hasInsuredShipping ? { label: "Sigortalı Taşıma", icon: ShieldCheck } : null,
    config.hasElevatorService ? { label: "Asansörlü Sistem", icon: Building2 } : null,
    config.hasPackagingService ? { label: "Profesyonel Paketleme", icon: Package } : null,
  ].filter((item): item is NonNullable<typeof item> => item !== null);

  const cardRows: Array<{ label: string; value: string }> = [
    { label: "Hizmet Bölgesi", value: locationLabel },
    ...activeHighlights.map((item) => ({ label: item.label, value: "Mevcut" })),
    ...(config.workingHours ? [{ label: "Çalışma Saatleri", value: config.workingHours }] : []),
    ...(activeHighlights.length === 0 && !config.workingHours
      ? [{ label: "Planlama", value: "Randevulu ve doğrudan iletişim" }]
      : []),
  ].slice(0, 4);

  const wordmarkTokens = config.businessName.trim().split(/\s+/).filter(Boolean);
  let wordmarkText = "";
  for (const token of wordmarkTokens) {
    const candidate = wordmarkText ? `${wordmarkText} ${token}` : token;
    if (candidate.length > 22 && wordmarkText.length > 0) break;
    wordmarkText = candidate;
    if (wordmarkText.split(/\s+/).length >= 2) break;
  }
  wordmarkText = (wordmarkText || config.businessName.slice(0, 18)).toLocaleLowerCase("tr-TR");

  return (
    <section
      id="top"
      className="relative overflow-hidden text-white"
      style={{ backgroundColor: "var(--demo-hero-bg)" }}
    >
      {/* Full-bleed architectural photography with balanced readability scrim */}
      <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
        <Image
          src="/demo/tasimacilik/hero-moving.webp"
          alt="Gün ışığı alan modern dairede düzenli taşınma kolileri ve koruyucu örtü ile hazırlanmış eşyalar"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[72%_center]"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(102deg, var(--demo-hero-bg) 0%, rgba(16, 20, 26, 0.8) 44%, rgba(16, 20, 26, 0.24) 100%)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(16, 20, 26, 0.42) 0%, transparent 26%, rgba(16, 20, 26, 0.86) 100%)",
          }}
        />
        <div
          className="absolute -right-24 -top-24 h-[520px] w-[520px] rounded-full blur-3xl"
          style={{
            background: "radial-gradient(circle, var(--demo-glow-primary) 0%, transparent 70%)",
          }}
        />
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
          }}
        />
      </div>

      {/* Main Hero Grid */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 pb-6 pt-9 sm:px-6 sm:pb-10 sm:pt-14 lg:pt-16">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="min-w-0 lg:col-span-7">
            <div className="inline-flex max-w-full items-center gap-2.5 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 backdrop-blur-md">
              <span
                className="h-2 w-2 shrink-0 rounded-full"
                style={{ backgroundColor: "var(--demo-accent-on-dark)" }}
                aria-hidden="true"
              />
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.09em] text-white/95">
                {locationLabel} · Nakliyat
                <span className="hidden sm:inline"> &amp; Taşımacılık</span>
              </span>
            </div>

            <h1
              className={`mt-5 break-words font-extrabold leading-[1.06] tracking-[-0.035em] text-white ${titleSizeClass}`}
            >
              {config.businessName}
            </h1>

            <p className="mt-5 max-w-[54ch] text-base leading-[1.68] text-white/85 sm:text-lg">
              {config.tagline}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              {telHref && (
                <DemoActionButton
                  href={telHref}
                  label="Hemen Ara"
                  sublabel={config.phone}
                  icon="phone"
                  variant="hero-primary"
                  size="lg"
                />
              )}

              {whatsappHref ? (
                <DemoActionButton
                  href={whatsappHref}
                  label="WhatsApp Fiyat Sor"
                  icon="whatsapp"
                  variant="whatsapp"
                  external
                  size="lg"
                />
              ) : (
                <DemoActionButton
                  href={exploreHref}
                  label="Hizmetleri İncele"
                  icon="arrow"
                  variant="glass"
                  size="lg"
                />
              )}
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/15 pt-6 text-sm">
              {activeHighlights.length > 0 ? (
                activeHighlights.map((item) => {
                  const Icon = item.icon;
                  return (
                    <span
                      key={item.label}
                      className="inline-flex items-center gap-2 font-medium text-white/90"
                    >
                      <Icon
                        className="h-4 w-4 shrink-0"
                        style={{ color: "var(--demo-accent-on-dark)" }}
                        aria-hidden="true"
                      />
                      <span>{item.label}</span>
                    </span>
                  );
                })
              ) : (
                <>
                  <span className="inline-flex items-center gap-2 font-medium text-white/90">
                    <MapPin
                      className="h-4 w-4 shrink-0"
                      style={{ color: "var(--demo-accent-on-dark)" }}
                      aria-hidden="true"
                    />
                    <span>{locationLabel}</span>
                  </span>
                  {config.serviceModes.length > 0 && (
                    <span className="inline-flex items-center gap-2 font-medium text-white/90">
                      <Truck
                        className="h-4 w-4 shrink-0"
                        style={{ color: "var(--demo-accent-on-dark)" }}
                        aria-hidden="true"
                      />
                      <span>{config.serviceModes.length} Taşıma Çözümü</span>
                    </span>
                  )}
                </>
              )}
            </div>
          </div>

          <TasimacilikHeroCard
            config={config}
            locationLabel={locationLabel}
            cardRows={cardRows}
            telHref={telHref}
            whatsappHref={whatsappHref}
          />
        </div>
      </div>

      {/* Subtle architectural display wordmark */}
      <div
        aria-hidden="true"
        className="pointer-events-none relative z-10 select-none overflow-hidden px-4 sm:px-6"
      >
        <p className="mx-auto max-w-7xl whitespace-nowrap text-[clamp(3.2rem,10.5vw,8rem)] font-extrabold leading-[0.84] tracking-[-0.055em] text-white/[0.11]">
          {wordmarkText}
        </p>
      </div>

      <TasimacilikHeroFactsBar
        config={config}
        locationLabel={locationLabel}
        telHref={telHref}
        whatsappHref={whatsappHref}
        mailtoHref={mailtoHref}
      />
    </section>
  );
}
