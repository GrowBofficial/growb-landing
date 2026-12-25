"use client";

import React, { useEffect, useState } from "react";
import { Clock, MapPin, Menu, MessageCircle, Phone, X } from "lucide-react";
import { DemoActionButton } from "@/components/demo/shared/demo-action-buttons";
import { DemoBrandMark } from "@/components/demo/shared/demo-brand-mark";

export interface DemoNavItem {
  href: string;
  label: string;
}

export interface DemoSiteHeaderProps {
  businessName: string;
  locationLabel: string;
  workingHours?: string;
  phone: string;
  telHref: string | null;
  whatsappHref: string | null;
  navItems: DemoNavItem[];
  primaryCtaLabel?: string;
}

export function DemoSiteHeader({
  businessName,
  locationLabel,
  workingHours,
  phone,
  telHref,
  whatsappHref,
  navItems,
  primaryCtaLabel = "Teklif Al",
}: DemoSiteHeaderProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setDrawerOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [drawerOpen]);

  const primaryHref = telHref ?? whatsappHref;
  const primaryIcon = telHref ? "phone" : "whatsapp";
  const primaryExternal = !telHref && Boolean(whatsappHref);

  return (
    <header
      className="relative z-30 border-b border-white/10 text-white"
      style={{ backgroundColor: "var(--demo-hero-bg)" }}
    >
      {/* Subtle top utility strip on desktop */}
      <div className="hidden border-b border-white/10 bg-black/20 lg:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-2 text-xs text-white/75">
          <div className="flex min-w-0 items-center gap-2">
            <MapPin
              className="h-3.5 w-3.5 shrink-0"
              style={{ color: "var(--demo-accent-on-dark)" }}
              aria-hidden="true"
            />
            <span className="truncate">{locationLabel}</span>
          </div>

          <div className="flex shrink-0 items-center gap-4">
            {workingHours && (
              <span className="inline-flex items-center gap-1.5 text-white/75">
                <Clock className="h-3.5 w-3.5 text-white/55" aria-hidden="true" />
                <span>{workingHours}</span>
              </span>
            )}
            {telHref && (
              <a
                href={telHref}
                className="font-mono font-semibold text-white transition-colors hover:underline"
              >
                {phone}
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Main navigation bar */}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3.5 sm:px-6">
        <a href="#top" className="min-w-0 max-w-[68%] sm:max-w-[46%] lg:max-w-[300px]">
          <DemoBrandMark businessName={businessName} subtitle={locationLabel} tone="dark" />
        </a>

        {navItems.length > 0 && (
          <nav
            aria-label="Ana gezinme"
            className="hidden items-center gap-1 rounded-full border border-white/15 bg-white/[0.06] p-1 lg:flex"
          >
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="hover:bg-white/12 whitespace-nowrap rounded-full px-3.5 py-1.5 text-[13px] font-medium text-white/85 transition-colors hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </nav>
        )}

        <div className="flex shrink-0 items-center gap-2">
          {whatsappHref && (
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden min-h-[40px] items-center gap-2 rounded-full border border-white/20 bg-white/[0.08] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:border-white/40 hover:bg-white/15 md:inline-flex"
            >
              <MessageCircle className="h-3.5 w-3.5 text-[#4ADE80]" aria-hidden="true" />
              <span>WhatsApp</span>
            </a>
          )}

          {primaryHref && (
            <DemoActionButton
              href={primaryHref}
              label={primaryCtaLabel}
              icon={primaryIcon}
              variant="hero-primary"
              external={primaryExternal}
              size="sm"
              className="hidden sm:inline-flex"
            />
          )}

          <button
            type="button"
            aria-label={drawerOpen ? "Menüyü kapat" : "Menüyü aç"}
            aria-expanded={drawerOpen}
            aria-controls="demo-mobile-nav"
            onClick={() => setDrawerOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:bg-white/20 lg:hidden"
          >
            {drawerOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {drawerOpen && (
        <div
          id="demo-mobile-nav"
          className="border-t border-white/10 bg-black/35 px-4 pb-5 pt-3 backdrop-blur-xl lg:hidden"
        >
          <nav aria-label="Mobil gezinme" className="flex flex-col">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setDrawerOpen(false)}
                className="border-b border-white/10 py-3 text-base font-semibold text-white/95 transition-colors hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="mt-4 flex flex-col gap-2.5 sm:flex-row">
            {telHref && (
              <a
                href={telHref}
                onClick={() => setDrawerOpen(false)}
                className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold"
                style={{
                  backgroundColor: "var(--demo-cta-dark-bg)",
                  color: "var(--demo-cta-dark-fg)",
                }}
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Ara · {phone}</span>
              </a>
            )}
            {whatsappHref && (
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setDrawerOpen(false)}
                className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-full bg-[#1F9D55] px-5 py-2.5 text-sm font-bold text-white"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>WhatsApp ile Yaz</span>
              </a>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
