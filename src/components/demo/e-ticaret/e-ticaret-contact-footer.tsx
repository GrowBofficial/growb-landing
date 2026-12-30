import React from "react";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { buildMailtoHref, buildTelHref, buildWhatsAppHref } from "@/lib/growb-demo-types";
import styles from "./e-ticaret.module.css";

interface ETicaretContactFooterProps {
  businessName: string;
  location: string;
  phone: string;
  whatsappPhone?: string;
  whatsappMessage: string;
  email?: string;
  address?: string;
  workingHours?: string;
  navItems: { href: string; label: string }[];
  actions: React.ReactNode;
}

/**
 * Bright, shop-window storefront contact footer — intentionally breaks away
 * from the dark shared DemoContactFooter used by the other six templates.
 */
export function ETicaretContactFooter({
  businessName,
  location,
  phone,
  whatsappPhone,
  whatsappMessage,
  email,
  address,
  workingHours,
  navItems,
  actions,
}: ETicaretContactFooterProps) {
  const telHref = buildTelHref(phone);
  const waHref = buildWhatsAppHref(whatsappPhone, whatsappMessage);
  const mailtoHref = buildMailtoHref(email);
  const hasWhatsapp = Boolean(waHref);

  return (
    <footer
      id="iletisim"
      aria-label="Mağaza iletişim bilgileri"
      data-demo-section="footer"
      className="border-t-2 border-[#111111] bg-white text-[#111111]"
    >
      <div data-demo-section="contact" className={`${styles.container} py-12 sm:py-16 lg:py-20`}>
        <div className="grid items-start gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
          <div className="min-w-0">
            <p className="text-[12px] font-extrabold uppercase tracking-[0.15em] text-[var(--et-brand-ink)]">
              Sipariş ve Bilgi
            </p>
            <h2 className="mt-2.5 max-w-[16ch] text-[clamp(1.85rem,3.4vw,2.95rem)] font-extrabold leading-[1.06] tracking-[-0.03em] text-[#111111]">
              Doğrudan mağazaya ulaşın.
            </h2>
            <p className="mt-4 max-w-[46ch] text-[15.5px] leading-[1.65] text-[#4b4e53]">
              {hasWhatsapp
                ? "Ürün, stok, fiyat veya teslimat detaylarını netleştirmek için WhatsApp’tan yazabilir ya da doğrudan arayabilirsiniz."
                : "Ürün, stok, fiyat veya teslimat detaylarını netleştirmek için mağazamızı doğrudan arayabilirsiniz."}
            </p>
            <div className="mt-7 hidden md:block">{actions}</div>
          </div>

          {/* Framed shop-ticket contact sheet */}
          <div className={`${styles.cutLabelFrame} min-w-0`}>
            <address
              className={`${styles.cutLabelInner} gap-4 p-6 text-[15px] not-italic sm:p-7`}
              style={{ backgroundColor: "var(--et-tag-tint)" }}
            >
              <div className="flex items-center justify-between gap-2 border-b border-dashed border-[#111111]/25 pb-3.5">
                <span className="text-[11.5px] font-extrabold uppercase tracking-[0.15em] text-[#111111]">
                  Mağaza Hattı
                </span>
                <span aria-hidden="true" className={styles.eyelet} />
              </div>

              {telHref && (
                <a
                  href={telHref}
                  className="inline-flex items-center gap-2.5 text-[1.25rem] font-extrabold tabular-nums tracking-tight text-[#111111] underline-offset-4 hover:underline"
                >
                  <Phone
                    size={19}
                    aria-hidden="true"
                    className="shrink-0 text-[var(--et-brand-ink)]"
                  />
                  <span>{phone}</span>
                </a>
              )}

              {waHref && (
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 font-bold text-[var(--et-brand-ink)] underline-offset-4 hover:underline"
                >
                  <MessageCircle size={18} aria-hidden="true" className="shrink-0" />
                  <span>WhatsApp’tan sipariş mesajı yaz</span>
                </a>
              )}

              {mailtoHref && email && (
                <a
                  href={mailtoHref}
                  className="inline-flex items-center gap-2.5 break-all font-medium text-[#2a2d31] underline-offset-4 hover:underline"
                >
                  <Mail
                    size={17}
                    aria-hidden="true"
                    className="shrink-0 text-[var(--et-brand-ink)]"
                  />
                  <span>{email}</span>
                </a>
              )}

              {workingHours && (
                <p className="flex items-start gap-2.5 text-[14.5px] text-[#35383d]">
                  <Clock size={17} aria-hidden="true" className="mt-0.5 shrink-0 text-[#4b4e53]" />
                  <span>{workingHours}</span>
                </p>
              )}

              {(address || location) && (
                <p className="flex items-start gap-2.5 text-[14.5px] text-[#35383d]">
                  <MapPin size={17} aria-hidden="true" className="mt-0.5 shrink-0 text-[#4b4e53]" />
                  <span>{address ?? location}</span>
                </p>
              )}
            </address>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-[#111111]/15 pt-6 text-[13.5px] text-[#4b4e53]">
          <p className="min-w-0 font-semibold text-[#111111]">
            {businessName}
            {location && !address ? ` · ${location}` : ""}
          </p>

          {navItems.length > 0 && (
            <div className="flex flex-wrap gap-x-5 gap-y-2 font-medium">
              {navItems.map(({ href, label }) => (
                <a
                  key={href}
                  href={href}
                  className="underline-offset-4 hover:text-[#111111] hover:underline"
                >
                  {label}
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </footer>
  );
}
