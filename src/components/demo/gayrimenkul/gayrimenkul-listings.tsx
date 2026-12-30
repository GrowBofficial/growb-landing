import React from "react";
import { MessageCircle, Phone } from "lucide-react";
import { buildTelHref, buildWhatsAppHref, type DemoListing } from "@/lib/growb-demo-types";
import styles from "./gayrimenkul.module.css";

interface GayrimenkulListingsProps {
  businessName: string;
  listings: readonly DemoListing[];
  phone: string;
  whatsappPhone?: string;
  surface?: "white" | "alabaster";
}

/**
 * Pure-typographic architectural portfolio ledger.
 * Strict rule: NEVER place a generic photo next to a listing.
 */
export function GayrimenkulListings({
  businessName,
  listings,
  phone,
  whatsappPhone,
  surface = "white",
}: GayrimenkulListingsProps) {
  if (listings.length === 0) return null;

  const isSingle = listings.length === 1;
  const telHref = buildTelHref(phone);
  const hasWhatsapp = Boolean(buildWhatsAppHref(whatsappPhone));
  const cardSurface = surface === "white" ? "bg-[var(--gm-band)]" : "bg-white";

  return (
    <section
      id="portfoy"
      aria-labelledby="gm-listings-heading"
      data-demo-section="listings"
      className={surface === "white" ? "bg-white" : "bg-[var(--gm-band)]"}
    >
      <div className={styles.band}>
        <div className="border-[#191816]/12 mb-10 flex flex-col gap-4 border-b pb-7 md:mb-12 md:flex-row md:items-end md:justify-between">
          <div className="max-w-[46ch]">
            <p className={styles.eyebrow}>
              <span aria-hidden="true" className={styles.eyebrowLine} />
              <span>Güncel Portföy</span>
            </p>
            <h2 id="gm-listings-heading" className="mt-3">
              {isSingle ? "Öne çıkan kayıt" : "Güncel portföy kayıtları"}
            </h2>
          </div>
          <p className="max-w-[44ch] text-[15px] leading-[1.68] text-[#5a554e]">
            {hasWhatsapp
              ? "Her kayıt ofisin güncel portföy özetidir. Ayrıntılı bilgi, güncel durum ve yer gösterimi için ilgili ilandan doğrudan WhatsApp’a yazabilirsiniz."
              : "Her kayıt ofisin güncel portföy özetidir. Ayrıntılı bilgi, güncel durum ve yer gösterimi için telefonla doğrudan ulaşabilirsiniz."}
          </p>
        </div>

        <ul
          className={
            isSingle
              ? "grid max-w-3xl grid-cols-1"
              : listings.length === 3
                ? "grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3 xl:gap-6"
                : styles.listingsGrid
          }
        >
          {listings.map((listing, index) => {
            const number = String(index + 1).padStart(2, "0");
            const listingMessage = `Merhaba ${businessName}, "${listing.title}" ilanınız hakkında bilgi alabilir miyim?`;
            const listingWaHref = buildWhatsAppHref(whatsappPhone, listingMessage);
            const hasPrice = Boolean(listing.price);

            return (
              <li
                key={`${listing.title}-${index}`}
                className={`border-[#191816]/14 flex flex-col justify-between rounded-[2px] border ${cardSurface} p-6 sm:p-8`}
              >
                <div>
                  <div className="mb-4 flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className="text-[11px] font-bold tracking-[0.18em] text-[var(--demo-ink)]"
                    >
                      {number}
                    </span>
                    <span aria-hidden="true" className="bg-[#191816]/12 h-px flex-1" />
                  </div>

                  <h3
                    className={`${styles.serif} text-[1.28rem] font-normal leading-[1.26] tracking-[-0.015em] text-[#151412] sm:text-[1.42rem]`}
                  >
                    {listing.title}
                  </h3>

                  {listing.detail && (
                    <p className="mt-3.5 text-[15px] leading-[1.7] text-[#4f4b44]">
                      {listing.detail}
                    </p>
                  )}
                </div>

                <div className="border-[#191816]/12 mt-7 flex flex-wrap items-end justify-between gap-4 border-t pt-5">
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6a645c]">
                      Fiyat
                    </p>
                    <p
                      className={
                        hasPrice
                          ? `${styles.serif} mt-1 text-[1.25rem] tabular-nums leading-snug text-[#151412] sm:text-[1.35rem]`
                          : "mt-1 text-[15px] font-medium text-[#4f4b44]"
                      }
                    >
                      {listing.price ?? "Fiyat için sorun"}
                    </p>
                  </div>

                  {listingWaHref ? (
                    <a
                      href={listingWaHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`"${listing.title}" ilanı için WhatsApp’tan bilgi al`}
                      className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-[2px] border border-[var(--gm-secondary-border)] bg-white px-4 py-2 text-[14px] font-semibold text-[var(--demo-ink)] hover:bg-[var(--gm-tint)] motion-safe:transition-colors"
                    >
                      <MessageCircle size={16} aria-hidden="true" className="shrink-0" />
                      <span>WhatsApp’tan Sor</span>
                    </a>
                  ) : telHref ? (
                    <a
                      href={telHref}
                      aria-label={`"${listing.title}" ilanı için ara ${phone}`}
                      className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-[2px] border border-[var(--gm-secondary-border)] bg-white px-4 py-2 text-[14px] font-semibold text-[var(--demo-ink)] hover:bg-[var(--gm-tint)] motion-safe:transition-colors"
                    >
                      <Phone size={15} aria-hidden="true" className="shrink-0" />
                      <span>İlan İçin Ara</span>
                    </a>
                  ) : null}
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
