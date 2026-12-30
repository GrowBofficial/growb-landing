import React from "react";
import { ArrowUpRight } from "lucide-react";
import { DemoDisclosure } from "../shared/demo-disclosure";
import type { DemoLang } from "./standards-reference";
import { resolvePrimaryQuoteLink, type UretimCopy } from "./uretim-i18n";
import styles from "./uretim.module.css";

interface UretimProductsProps {
  sectionIndex: string;
  businessName: string;
  phone: string;
  whatsappPhone?: string;
  email?: string;
  products: string[];
  lang: DemoLang;
  copy: UretimCopy;
}

const VISIBLE_PRODUCT_COUNT = 10;

export function UretimProducts({
  sectionIndex,
  businessName,
  phone,
  whatsappPhone,
  email,
  products,
  lang,
  copy,
}: UretimProductsProps) {
  const initialProducts = products.slice(0, VISIBLE_PRODUCT_COUNT);
  const extraProducts = products.slice(VISIBLE_PRODUCT_COUNT);

  const renderRow = (product: string, index: number) => {
    const lineNo = String(index + 1).padStart(2, "0");
    const quoteLink = resolvePrimaryQuoteLink({
      businessName,
      phone,
      whatsappPhone,
      email,
      lang,
      productName: product,
    });

    return (
      <li
        key={`${lineNo}-${product}`}
        className="hover:bg-[var(--ui-ground)]/60 grid grid-cols-[2.75rem_1fr] items-center gap-x-3 gap-y-2 border-b border-[var(--ui-rule)] bg-[var(--ui-sheet)] px-4 py-3.5 transition-colors sm:grid-cols-[4rem_1fr_auto] sm:gap-x-5 sm:px-5 sm:py-4"
      >
        <span
          className={`${styles.condensed} ${styles.tabular} text-xs font-bold tracking-[0.12em] text-[var(--ui-muted)]`}
        >
          {lineNo}
        </span>

        <span
          lang={lang === "en" ? "tr" : undefined}
          className="min-w-0 text-[15.5px] font-semibold leading-snug text-[var(--ui-ink)] sm:text-[16.5px]"
        >
          {product}
        </span>

        {quoteLink && (
          <div className="col-start-2 sm:col-start-auto">
            <a
              href={quoteLink.href}
              target={quoteLink.isExternal ? "_blank" : undefined}
              rel={quoteLink.isExternal ? "noopener noreferrer" : undefined}
              aria-label={copy.productQuoteAria(product)}
              className={`${styles.condensed} inline-flex min-h-[36px] items-center gap-1.5 border border-[var(--ui-rule)] bg-[var(--ui-ground)] px-3 py-1.5 text-xs font-bold uppercase tracking-[0.09em] text-[var(--ui-ink)] transition-colors hover:border-[var(--ui-ink)] hover:bg-[var(--ui-ink)] hover:text-white`}
            >
              <span>{copy.productQuoteAction}</span>
              <ArrowUpRight size={14} aria-hidden="true" className="shrink-0" />
            </a>
          </div>
        )}
      </li>
    );
  };

  return (
    <section
      id="urunler"
      aria-labelledby="ui-products-title"
      data-demo-section="products"
      className="border-b border-[var(--ui-rule)] bg-[var(--ui-ground)] py-11 sm:py-14 lg:py-16"
    >
      <div className={styles.sheet}>
        <div className="flex flex-wrap items-baseline justify-between gap-4 pb-5">
          <div>
            <p
              className={`${styles.condensed} ${styles.tabular} text-xs font-bold uppercase tracking-[0.14em] text-[var(--ui-signal-ink)]`}
            >
              {sectionIndex} / {copy.factProducts}
            </p>
            <h2 id="ui-products-title" className={`${styles.wide} ${styles.sectionHeading} mt-1.5`}>
              {copy.productsTitle}
            </h2>
          </div>
          <p
            className={`${styles.condensed} ${styles.tabular} text-xs font-bold uppercase tracking-[0.12em] text-[var(--ui-muted)]`}
          >
            {copy.itemCount(products.length)}
          </p>
        </div>

        <div className={`${styles.ledgerRuleTop} border-x border-[var(--ui-rule)]`}>
          <div
            aria-hidden="true"
            className={`${styles.condensed} grid grid-cols-[2.75rem_1fr] gap-x-3 border-b border-[var(--ui-rule)] bg-[var(--ui-tint)] px-4 py-2.5 text-[11px] font-bold uppercase tracking-[0.13em] text-[var(--ui-muted)] sm:grid-cols-[4rem_1fr_auto] sm:gap-x-5 sm:px-5`}
          >
            <span>{copy.productsColIndex}</span>
            <span>{copy.productsColName}</span>
            <span className="hidden sm:inline">{copy.productsColAction}</span>
          </div>

          <ol className="m-0 list-none p-0">
            {initialProducts.map((product, index) => renderRow(product, index))}
          </ol>

          {extraProducts.length > 0 && (
            <div className={styles.disclosureWrap}>
              <DemoDisclosure title={copy.moreProductsLabel(extraProducts.length)}>
                <ol start={VISIBLE_PRODUCT_COUNT + 1} className="m-0 list-none p-0">
                  {extraProducts.map((product, offset) =>
                    renderRow(product, VISIBLE_PRODUCT_COUNT + offset)
                  )}
                </ol>
              </DemoDisclosure>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
