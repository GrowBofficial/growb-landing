import React from "react";
import { MapPin, MessageCircle, Phone } from "lucide-react";

export interface EgitimHeaderNavItem {
  href: string;
  label: string;
}

export interface EgitimHeaderProps {
  businessName: string;
  location: string;
  navItems: readonly EgitimHeaderNavItem[];
  primaryLabel: string;
  primaryHref: string | null;
  primaryIsWhatsapp: boolean;
  phone: string;
}

function TimetableMark() {
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true" className="h-9 w-9 shrink-0 sm:h-10 sm:w-10">
      <rect x="2" y="2" width="21" height="16" rx="5" fill="var(--eg-primary-bar)" />
      <rect x="26" y="2" width="12" height="16" rx="5" fill="var(--eg-accent-bar)" />
      <rect x="2" y="21" width="12" height="17" rx="5" fill="var(--eg-tile-accent-soft-bg)" />
      <rect
        x="2"
        y="21"
        width="12"
        height="17"
        rx="5"
        fill="none"
        stroke="var(--eg-accent-bar)"
        strokeWidth="1.5"
      />
      <rect x="17" y="21" width="21" height="17" rx="5" fill="var(--eg-tile-primary-soft-bg)" />
      <rect
        x="17"
        y="21"
        width="21"
        height="17"
        rx="5"
        fill="none"
        stroke="var(--eg-primary-bar)"
        strokeWidth="1.5"
      />
    </svg>
  );
}

/**
 * School wall-plate header built specifically for the egitim timetable board.
 * Keeps school name + place unmistakably clear at once and stays compact on phones
 * so the question and first course blocks remain visible without scrolling.
 */
export function EgitimHeader({
  businessName,
  location,
  navItems,
  primaryLabel,
  primaryHref,
  primaryIsWhatsapp,
  phone,
}: EgitimHeaderProps) {
  const isLongName = businessName.length > 44;

  return (
    <header className="pt-3 sm:pt-5">
      <div className="mx-auto w-full max-w-[1280px] px-4 sm:px-7 lg:px-10">
        <div className="flex items-center justify-between gap-4 rounded-[20px] border border-[#171a1f]/10 bg-white px-4 py-2.5 shadow-[0_2px_10px_-6px_rgba(23,26,31,0.16)] sm:rounded-[24px] sm:px-6 sm:py-3.5 lg:gap-6">
          <div className="flex min-w-0 flex-1 items-center gap-3">
            <TimetableMark />
            <div className="min-w-0">
              <p
                className={`font-semibold leading-snug tracking-[-0.015em] text-[#171a1f] ${
                  isLongName
                    ? "max-w-[46ch] text-[13.5px] sm:text-[15px]"
                    : "text-[15px] sm:text-[17px] lg:text-[18px]"
                }`}
              >
                {businessName}
              </p>
              {location && (
                <p className="mt-0.5 flex items-center gap-1 text-[12.5px] font-medium text-[#4a515a] sm:text-[13px]">
                  <MapPin
                    size={13}
                    aria-hidden="true"
                    className="shrink-0 text-[var(--eg-primary-ink)]"
                  />
                  <span>{location}</span>
                </p>
              )}
            </div>
          </div>

          {navItems.length > 0 && (
            <nav
              aria-label="Ana gezinme"
              className="hidden shrink-0 items-center gap-1 text-[14px] font-medium text-[#373d46] xl:flex"
            >
              {navItems.map(({ href, label }) => (
                <a
                  key={href}
                  href={href}
                  className="whitespace-nowrap rounded-xl px-3 py-2 text-[#373d46] hover:bg-[var(--eg-board)] hover:text-[#171a1f]"
                >
                  {label}
                </a>
              ))}
            </nav>
          )}

          {primaryHref && (
            <a
              href={primaryHref}
              target={primaryIsWhatsapp ? "_blank" : undefined}
              rel={primaryIsWhatsapp ? "noopener noreferrer" : undefined}
              aria-label={primaryIsWhatsapp ? primaryLabel : `${primaryLabel} · ${phone}`}
              className="hidden shrink-0 items-center gap-2 rounded-2xl border border-[var(--eg-cta-border)] bg-[var(--eg-cta-bg)] px-4 py-2.5 text-[14px] font-semibold text-[var(--eg-cta-fg)] hover:opacity-95 md:inline-flex"
            >
              {primaryIsWhatsapp ? (
                <MessageCircle size={17} aria-hidden="true" className="shrink-0" />
              ) : (
                <Phone size={16} aria-hidden="true" className="shrink-0" />
              )}
              <span>{primaryLabel}</span>
            </a>
          )}
        </div>
      </div>
    </header>
  );
}
