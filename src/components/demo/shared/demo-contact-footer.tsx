import React from "react";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { DemoActionButton } from "@/components/demo/shared/demo-action-buttons";
import { DemoBrandMark } from "@/components/demo/shared/demo-brand-mark";
import type { DemoNavItem } from "@/components/demo/shared/demo-site-header";
import { DemoSectionHeader } from "@/components/demo/shared/demo-section-header";

export interface DemoContactFooterProps {
  sectionIndex: string;
  businessName: string;
  locationLabel: string;
  heading: string;
  lead: string;
  phone: string;
  telHref: string | null;
  whatsappHref: string | null;
  email?: string;
  mailtoHref: string | null;
  address?: string;
  workingHours?: string;
  workingHoursFallback: string;
  navItems: DemoNavItem[];
  callLabel?: string;
  whatsappLabel?: string;
}

export function DemoContactFooter({
  sectionIndex,
  businessName,
  locationLabel,
  heading,
  lead,
  phone,
  telHref,
  whatsappHref,
  email,
  mailtoHref,
  address,
  workingHours,
  workingHoursFallback,
  navItems,
  callLabel = "Hemen Ara",
  whatsappLabel = "WhatsApp ile Yaz",
}: DemoContactFooterProps) {
  return (
    <footer
      id="iletisim"
      aria-label="İletişim"
      className="relative overflow-hidden border-t border-white/10 text-white"
      style={{ backgroundColor: "var(--demo-hero-bg)" }}
    >
      {/* Subtle architectural brand glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-48 -left-32 h-[460px] w-[460px] rounded-full blur-3xl"
        style={{
          background: "radial-gradient(circle, var(--demo-glow-primary) 0%, transparent 70%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-32 h-[360px] w-[360px] rounded-full blur-3xl"
        style={{
          background: "radial-gradient(circle, var(--demo-glow-accent) 0%, transparent 72%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 pb-12 pt-16 sm:px-6 sm:pt-24">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* Left editorial closing CTA */}
          <div className="lg:col-span-6">
            <DemoSectionHeader
              index={sectionIndex}
              eyebrow="İLETİŞİM & TEKLİF"
              title={heading}
              lead={lead}
              tone="dark"
            />

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              {telHref && (
                <DemoActionButton
                  href={telHref}
                  label={callLabel}
                  sublabel={phone}
                  icon="phone"
                  variant="hero-primary"
                  size="lg"
                />
              )}
              {whatsappHref && (
                <DemoActionButton
                  href={whatsappHref}
                  label={whatsappLabel}
                  icon="whatsapp"
                  variant="whatsapp"
                  external
                  size="lg"
                />
              )}
            </div>
          </div>

          {/* Right frosted-glass contact dossier */}
          <div className="lg:col-span-6">
            <div className="rounded-3xl border border-white/15 bg-white/[0.05] p-6 shadow-2xl backdrop-blur-xl sm:p-8">
              <div className="space-y-6">
                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-white/55">
                      TELEFON HATTI
                    </p>
                    {telHref ? (
                      <a
                        href={telHref}
                        className="mt-2 inline-flex items-center gap-2 font-mono text-lg font-bold text-white transition-colors hover:underline"
                      >
                        <Phone className="h-4 w-4 text-white/60" aria-hidden="true" />
                        <span>{phone}</span>
                      </a>
                    ) : (
                      <p className="mt-2 font-mono text-lg font-bold text-white">{phone}</p>
                    )}

                    {whatsappHref && (
                      <a
                        href={whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2.5 inline-flex items-center gap-1.5 text-sm font-medium text-[#6EE7B7] hover:underline"
                      >
                        <MessageCircle className="h-4 w-4" aria-hidden="true" />
                        <span>WhatsApp Teklif Hattı</span>
                      </a>
                    )}
                  </div>

                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-white/55">
                      ÇALIŞMA SAATLERİ
                    </p>
                    <p className="mt-2 flex items-start gap-2 text-sm leading-relaxed text-white/90">
                      <Clock className="mt-0.5 h-4 w-4 shrink-0 text-white/60" aria-hidden="true" />
                      <span>{workingHours ?? workingHoursFallback}</span>
                    </p>
                  </div>
                </div>

                <div className="h-px bg-white/10" />

                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-white/55">
                      KONUM &amp; ADRES
                    </p>
                    <p className="mt-2 flex items-start gap-2 text-sm font-medium text-white">
                      <MapPin
                        className="mt-0.5 h-4 w-4 shrink-0 text-white/60"
                        aria-hidden="true"
                      />
                      <span>{address ?? locationLabel}</span>
                    </p>
                    {address && <p className="mt-1 pl-6 text-xs text-white/60">{locationLabel}</p>}
                  </div>

                  {mailtoHref && email && (
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-white/55">
                        E-POSTA
                      </p>
                      <a
                        href={mailtoHref}
                        className="mt-2 inline-flex max-w-full items-center gap-2 break-all text-sm font-medium text-white/90 hover:text-white hover:underline"
                      >
                        <Mail className="h-4 w-4 shrink-0 text-white/60" aria-hidden="true" />
                        <span>{email}</span>
                      </a>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom signature bar */}
        <div className="mt-14 flex flex-col gap-5 border-t border-white/10 pt-8 md:flex-row md:items-center md:justify-between">
          <div className="min-w-0 max-w-md">
            <DemoBrandMark
              businessName={businessName}
              subtitle={locationLabel}
              tone="dark"
              compact
            />
          </div>

          {navItems.length > 0 && (
            <nav
              aria-label="Alt gezinme"
              className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-white/70"
            >
              {navItems.map((item) => (
                <a key={item.href} href={item.href} className="transition-colors hover:text-white">
                  {item.label}
                </a>
              ))}
            </nav>
          )}
        </div>

        <p className="mt-6 text-xs leading-relaxed text-white/50">
          Bu sayfa GrowB Dijital tarafından {businessName} için hazırlanan geçici bir web sitesi
          önizlemesidir.
        </p>
      </div>
    </footer>
  );
}
