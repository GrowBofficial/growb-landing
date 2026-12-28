import React from "react";
import { MapPin, MessageCircle, Package, Phone } from "lucide-react";
import { buildTelHref, buildWhatsAppHref } from "@/lib/growb-demo-types";
import styles from "./e-ticaret.module.css";

interface ETicaretHeaderProps {
  businessName: string;
  location: string;
  deliveryInfo?: string;
  phone: string;
  whatsappPhone?: string;
  whatsappMessage: string;
  navItems: { href: string; label: string }[];
}

function ShopTagMark() {
  return (
    <svg
      viewBox="0 0 36 36"
      aria-hidden="true"
      className="h-8 w-8 shrink-0 sm:h-9 sm:w-9"
      fill="none"
    >
      <path
        d="M4 4H24.5L32 11.5V32H4V4Z"
        fill="var(--et-brand)"
        stroke="#111111"
        strokeWidth="2"
        strokeLinejoin="miter"
      />
      <circle cx="11.5" cy="11.5" r="2.7" fill="#FFFFFF" stroke="#111111" strokeWidth="1.6" />
      <path d="M10 21H25M10 25.5H20" stroke="var(--et-brand-fg)" strokeWidth="2" />
    </svg>
  );
}

export function ETicaretHeader({
  businessName,
  location,
  deliveryInfo,
  phone,
  whatsappPhone,
  whatsappMessage,
  navItems,
}: ETicaretHeaderProps) {
  const telHref = buildTelHref(phone);
  const waHref = buildWhatsAppHref(whatsappPhone, whatsappMessage);

  return (
    <header className="w-full bg-white">
      {deliveryInfo && (
        <div
          role="region"
          aria-label="Teslimat bilgisi"
          className="border-b border-[#111111] bg-[#111111] text-white"
        >
          <div
            className={`${styles.container} flex items-center justify-center gap-2 py-2 text-center text-[13px] font-medium leading-snug sm:text-[13.5px]`}
          >
            <Package size={15} aria-hidden="true" className="shrink-0 text-white/80" />
            <span>{deliveryInfo}</span>
          </div>
        </div>
      )}

      <div className="border-b-[1.5px] border-[#111111]/15">
        <div
          className={`${styles.container} flex items-center justify-between gap-4 py-3 sm:py-3.5`}
        >
          <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
            <ShopTagMark />
            <div className="min-w-0">
              <p className="truncate text-[14.5px] font-extrabold leading-tight tracking-tight text-[#111111] sm:text-[15.5px]">
                {businessName}
              </p>
              {location && (
                <p className="mt-0.5 flex items-center gap-1 text-[12px] font-medium text-[#4b4e53]">
                  <MapPin
                    size={12}
                    aria-hidden="true"
                    className="shrink-0 text-[var(--et-brand-ink)]"
                  />
                  <span className="truncate">{location}</span>
                </p>
              )}
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-3 lg:gap-6">
            {navItems.length > 0 && (
              <nav
                aria-label="Ana gezinme"
                className="hidden items-center gap-4 text-[14px] font-semibold text-[#2a2d31] md:flex lg:gap-6"
              >
                {navItems.map(({ href, label }) => (
                  <a
                    key={href}
                    href={href}
                    className="whitespace-nowrap py-1.5 underline-offset-4 hover:text-[#111111] hover:underline"
                  >
                    {label}
                  </a>
                ))}
              </nav>
            )}

            {waHref ? (
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp ile sipariş ver"
                className="hidden items-center gap-1.5 rounded-[4px] border-[1.5px] border-[var(--et-cta-border)] bg-[var(--et-cta-bg)] px-3.5 py-2 text-[13.5px] font-bold text-[var(--et-cta-fg)] hover:opacity-90 xl:inline-flex"
              >
                <MessageCircle size={15} aria-hidden="true" className="shrink-0" />
                <span>WhatsApp Sipariş</span>
              </a>
            ) : telHref ? (
              <a
                href={telHref}
                aria-label={`Sipariş için ara ${phone}`}
                className="hidden items-center gap-1.5 rounded-[4px] border-[1.5px] border-[var(--et-cta-border)] bg-[var(--et-cta-bg)] px-3.5 py-2 text-[13.5px] font-bold tabular-nums text-[var(--et-cta-fg)] hover:opacity-90 xl:inline-flex"
              >
                <Phone size={14} aria-hidden="true" className="shrink-0" />
                <span>{phone}</span>
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </header>
  );
}
