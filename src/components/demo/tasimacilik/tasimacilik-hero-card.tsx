import React from "react";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { DemoActionButton } from "@/components/demo/shared/demo-action-buttons";
import type { TasimacilikDemoConfig } from "@/lib/growb-demo-types";

export interface TasimacilikHeroCardProps {
  config: TasimacilikDemoConfig;
  locationLabel: string;
  cardRows: Array<{ label: string; value: string }>;
  telHref: string | null;
  whatsappHref: string | null;
}

export function TasimacilikHeroCard({
  config,
  cardRows,
  telHref,
  whatsappHref,
}: TasimacilikHeroCardProps) {
  return (
    <aside aria-label="Hızlı iletişim ve planlama özeti" className="lg:col-span-5">
      <div className="bg-[#10141A]/54 rounded-3xl border border-white/25 p-6 shadow-2xl ring-1 ring-inset ring-white/10 backdrop-blur-xl sm:p-7">
        <div className="flex items-center justify-between gap-3">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-white/65">
            / HIZLI TEKLİF HATTI
          </span>
          <span
            className="rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.08em]"
            style={{
              backgroundColor: "var(--demo-cta-dark-bg)",
              color: "var(--demo-cta-dark-fg)",
            }}
          >
            {config.city}
          </span>
        </div>

        <div className="border-white/12 mt-4 rounded-2xl border bg-white/[0.05] p-4">
          <p className="text-xs text-white/65">Doğrudan Telefon</p>
          {telHref ? (
            <a
              href={telHref}
              className="mt-1 block font-mono text-xl font-bold tracking-tight text-white hover:underline sm:text-2xl"
            >
              {config.phone}
            </a>
          ) : (
            <p className="mt-1 font-mono text-xl font-bold tracking-tight text-white sm:text-2xl">
              {config.phone}
            </p>
          )}

          {/* Architectural route tick-ruler motif */}
          <div aria-hidden="true" className="mt-3.5 flex h-3 items-end justify-between opacity-75">
            {Array.from({ length: 19 }).map((_, idx) => {
              const isMajor = idx % 4 === 0;
              const isActive = idx === 8 || idx === 12;
              return (
                <span
                  key={idx}
                  className="w-[2px] rounded-full"
                  style={{
                    height: isMajor ? "11px" : "5px",
                    backgroundColor: isActive
                      ? "var(--demo-accent-on-dark)"
                      : isMajor
                        ? "rgba(255,255,255,0.5)"
                        : "rgba(255,255,255,0.2)",
                  }}
                />
              );
            })}
          </div>
        </div>

        <dl className="mt-4 space-y-2.5 text-sm">
          {cardRows.map((row) => (
            <div
              key={row.label}
              className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5"
            >
              <dt className="text-white/70">{row.label}</dt>
              <dd className="text-right font-semibold text-white">{row.value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-5 flex flex-col gap-2.5">
          {telHref && (
            <DemoActionButton
              href={telHref}
              label="Teklif İçin Ara"
              icon="phone"
              variant="hero-primary"
              fullWidth
            />
          )}
          {whatsappHref && (
            <DemoActionButton
              href={whatsappHref}
              label="WhatsApp'tan Fiyat Sor"
              icon="whatsapp"
              variant="whatsapp"
              external
              fullWidth
            />
          )}
        </div>
      </div>
    </aside>
  );
}

export interface TasimacilikHeroFactsBarProps {
  config: TasimacilikDemoConfig;
  locationLabel: string;
  telHref: string | null;
  whatsappHref: string | null;
  mailtoHref: string | null;
}

export function TasimacilikHeroFactsBar({
  config,
  locationLabel,
  telHref,
  whatsappHref,
  mailtoHref,
}: TasimacilikHeroFactsBarProps) {
  return (
    <div className="border-white/12 relative z-10 border-t bg-black/45 backdrop-blur-md">
      <div className="mx-auto grid max-w-7xl divide-y divide-white/10 px-4 sm:px-6 md:grid-cols-3 md:divide-x md:divide-y-0">
        <div className="flex items-center gap-3.5 py-4 md:pr-6">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-white">
            <MapPin
              className="h-4 w-4"
              style={{ color: "var(--demo-accent-on-dark)" }}
              aria-hidden="true"
            />
          </span>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-white">{locationLabel}</p>
            <p className="truncate text-xs text-white/65">
              {config.address ?? "Şehir içi ve planlı taşıma desteği"}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3.5 py-4 md:px-6">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-white">
            <Phone
              className="h-4 w-4"
              style={{ color: "var(--demo-accent-on-dark)" }}
              aria-hidden="true"
            />
          </span>
          <div className="min-w-0">
            {telHref ? (
              <a
                href={telHref}
                className="block truncate font-mono text-sm font-semibold text-white hover:underline"
              >
                {config.phone}
              </a>
            ) : (
              <p className="truncate font-mono text-sm font-semibold text-white">{config.phone}</p>
            )}
            <p className="truncate text-xs text-white/65">
              {config.workingHours ?? "Doğrudan telefonla bilgi ve teklif"}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3.5 py-4 md:pl-6">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-white">
            {whatsappHref ? (
              <MessageCircle className="h-4 w-4 text-[#4ADE80]" aria-hidden="true" />
            ) : mailtoHref ? (
              <Mail
                className="h-4 w-4"
                style={{ color: "var(--demo-accent-on-dark)" }}
                aria-hidden="true"
              />
            ) : (
              <Clock
                className="h-4 w-4"
                style={{ color: "var(--demo-accent-on-dark)" }}
                aria-hidden="true"
              />
            )}
          </span>
          <div className="min-w-0">
            {whatsappHref ? (
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="block truncate text-sm font-semibold text-white hover:underline"
              >
                WhatsApp Hızlı Teklif
              </a>
            ) : mailtoHref && config.email ? (
              <a
                href={mailtoHref}
                className="block truncate text-sm font-semibold text-white hover:underline"
              >
                {config.email}
              </a>
            ) : (
              <p className="truncate text-sm font-semibold text-white">Planlı Taşıma</p>
            )}
            <p className="truncate text-xs text-white/65">
              {whatsappHref
                ? "Eşya ve güzergâh bilgisiyle anında iletişim"
                : mailtoHref
                  ? "E-posta ile teklif talebi"
                  : "İhtiyaca özel gün ve saat planlaması"}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
