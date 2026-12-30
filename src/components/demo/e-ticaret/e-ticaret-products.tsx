import React from "react";
import { MessageCircle, Phone } from "lucide-react";
import { buildTelHref, buildWhatsAppHref, type DemoProductItem } from "@/lib/growb-demo-types";
import styles from "./e-ticaret.module.css";

interface ETicaretProductsProps {
  businessName: string;
  products: readonly DemoProductItem[];
  phone: string;
  whatsappPhone?: string;
}

/**
 * Computes calm, gap-free desktop grid column spans on a 12-col grid for 1..8 products.
 * 1 product fills the width; 2–8 create an editorial shop-window wall of price labels.
 */
function getDesktopSpanClass(count: number, index: number): string {
  switch (count) {
    case 1:
      return "lg:col-span-12";
    case 2:
      return "lg:col-span-6";
    case 3:
      return "lg:col-span-4";
    case 4:
      return index === 0 || index === 3 ? "lg:col-span-7" : "lg:col-span-5";
    case 5:
      if (index === 0) return "lg:col-span-7";
      if (index === 1) return "lg:col-span-5";
      return "lg:col-span-4";
    case 6:
      if (index === 0 || index === 3) return "lg:col-span-7";
      if (index === 1 || index === 2) return "lg:col-span-5";
      return "lg:col-span-6";
    case 7:
      if (index === 0 || index === 6) return "lg:col-span-7";
      if (index === 1 || index === 5) return "lg:col-span-5";
      return "lg:col-span-4";
    default:
      // 8 products: 3 + 2 + 3 calm rhythm
      if (index === 3) return "lg:col-span-7";
      if (index === 4) return "lg:col-span-5";
      return "lg:col-span-4";
  }
}

function getLabelBackground(index: number): string {
  const mod = index % 4;
  if (mod === 0) return "#FFFFFF";
  if (mod === 1) return "var(--et-tag-tint)";
  if (mod === 2) return "#FFFFFF";
  return "var(--et-tag-accent-tint)";
}

/**
 * Pure-typographic shop-label product wall.
 * Strict rule: Products NEVER have photos next to them; the price label is the design.
 */
export function ETicaretProducts({
  businessName,
  products,
  phone,
  whatsappPhone,
}: ETicaretProductsProps) {
  if (products.length === 0) return null;

  const isSingle = products.length === 1;
  const telHref = buildTelHref(phone);
  const hasWhatsapp = Boolean(buildWhatsAppHref(whatsappPhone));

  return (
    <section
      id="urunler"
      aria-labelledby="et-products-heading"
      data-demo-section="products"
      className="bg-white"
    >
      <div className={`${styles.container} pb-14 pt-2 sm:pb-16 lg:pb-20`}>
        <div className="mb-7 flex flex-col gap-3 border-t-[1.5px] border-[#111111]/15 pt-8 sm:mb-9 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-[12px] font-extrabold uppercase tracking-[0.15em] text-[var(--et-brand-ink)]">
              Vitrin Etiketleri
            </p>
            <h2 id="et-products-heading" className={`mt-2 ${styles.sectionHeading}`}>
              {isSingle ? "Öne çıkan ürün" : "Ürünler"}
            </h2>
          </div>

          <p className="max-w-[44ch] text-[14.5px] leading-[1.6] text-[#4b4e53]">
            {hasWhatsapp
              ? "Her ürün etiketinden ürün adıyla doğrudan WhatsApp sipariş mesajı başlatabilirsiniz."
              : "Beğendiğiniz ürün için etiketten telefonla doğrudan sipariş verebilirsiniz."}
          </p>
        </div>

        <ul className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-12 lg:gap-5">
          {products.map((product, index) => {
            const number = String(index + 1).padStart(2, "0");
            const hasPrice = Boolean(product.price);
            const useCutCorner = index % 2 === 0;
            const bg = getLabelBackground(index);
            const spanClass = getDesktopSpanClass(products.length, index);
            const isWide = isSingle || spanClass === "lg:col-span-7";

            const waMessage = `Merhaba ${businessName}, "${product.name}" ürünü için sipariş vermek istiyorum.`;
            const productWaHref = buildWhatsAppHref(whatsappPhone, waMessage);

            const body = (
              <div
                className={
                  isSingle
                    ? "flex h-full flex-col justify-between gap-7 p-6 sm:p-8 lg:flex-row lg:items-center lg:gap-12 lg:p-10"
                    : "flex h-full flex-col justify-between gap-6 p-5 sm:p-6 lg:p-7"
                }
              >
                <div className={isSingle ? "min-w-0 flex-1" : "min-w-0"}>
                  <div className="mb-4 flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2 text-[11.5px] font-bold tracking-[0.15em] text-[#4b4e53]">
                      <span aria-hidden="true" className={styles.eyelet} />
                      <span>NO. {number}</span>
                    </span>
                    {!useCutCorner && (
                      <span
                        aria-hidden="true"
                        className="h-2 w-2 rounded-full bg-[var(--et-accent-dot)]"
                      />
                    )}
                  </div>

                  <h3
                    className={
                      isWide
                        ? "text-[1.4rem] font-extrabold leading-[1.16] tracking-[-0.022em] text-[#111111] sm:text-[1.65rem]"
                        : "text-[1.28rem] font-extrabold leading-[1.18] tracking-[-0.02em] text-[#111111] sm:text-[1.42rem]"
                    }
                  >
                    {product.name}
                  </h3>

                  {product.detail && (
                    <p className="mt-2.5 max-w-[46ch] text-[14.5px] leading-[1.6] text-[#4b4e53]">
                      {product.detail}
                    </p>
                  )}
                </div>

                <div
                  className={
                    isSingle
                      ? "flex shrink-0 flex-col items-start gap-4 border-t border-dashed border-[#111111]/25 pt-5 lg:min-w-[270px] lg:items-end lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0 lg:text-right"
                      : isWide
                        ? "mt-auto flex flex-wrap items-end justify-between gap-4 border-t border-dashed border-[#111111]/25 pt-5"
                        : "mt-auto flex flex-col items-start gap-4 border-t border-dashed border-[#111111]/25 pt-5"
                  }
                >
                  <div>
                    {hasPrice ? (
                      <p className={isWide ? styles.priceValueFeatured : styles.priceValue}>
                        {product.price}
                      </p>
                    ) : (
                      <p className="text-[1.15rem] font-extrabold leading-snug text-[var(--et-brand-ink)]">
                        {hasWhatsapp ? "Fiyat için yazın" : "Fiyat için arayın"}
                      </p>
                    )}
                  </div>

                  {productWaHref ? (
                    <a
                      href={productWaHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`"${product.name}" ürünü için WhatsApp’tan sipariş ver`}
                      className="inline-flex min-h-[46px] w-full shrink-0 items-center justify-center gap-2 rounded-[4px] border-[1.5px] border-[var(--et-cta-border)] bg-[var(--et-cta-bg)] px-4 py-2.5 text-[14px] font-bold text-[var(--et-cta-fg)] hover:opacity-90 sm:w-auto"
                    >
                      <MessageCircle size={17} aria-hidden="true" className="shrink-0" />
                      <span>WhatsApp’tan sipariş ver</span>
                    </a>
                  ) : telHref ? (
                    <a
                      href={telHref}
                      aria-label={`"${product.name}" ürünü için ara ${phone}`}
                      className="inline-flex min-h-[46px] w-full shrink-0 items-center justify-center gap-2 rounded-[4px] border-[1.5px] border-[var(--et-cta-border)] bg-[var(--et-cta-bg)] px-4 py-2.5 text-[14px] font-bold text-[var(--et-cta-fg)] hover:opacity-90 sm:w-auto"
                    >
                      <Phone size={16} aria-hidden="true" className="shrink-0" />
                      <span>Sipariş için ara</span>
                    </a>
                  ) : null}
                </div>
              </div>
            );

            return (
              <li
                key={`${product.name}-${index}`}
                className={`min-w-0 ${isSingle ? "md:col-span-2" : ""} ${spanClass}`}
              >
                {useCutCorner ? (
                  <div className={`${styles.cutLabelFrame} ${styles.interactiveLift} h-full`}>
                    <div className={styles.cutLabelInner} style={{ backgroundColor: bg }}>
                      {body}
                    </div>
                  </div>
                ) : (
                  <div
                    className={`${styles.punchedLabel} ${styles.interactiveLift} h-full`}
                    style={{ backgroundColor: bg }}
                  >
                    {body}
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
