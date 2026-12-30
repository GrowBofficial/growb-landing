import React from "react";
import { ArrowUpRight } from "lucide-react";
import { buildWhatsAppHref, type ETicaretDemoConfig } from "@/lib/growb-demo-types";
import { ETicaretCategoryWall } from "./e-ticaret-category-wall";
import styles from "./e-ticaret.module.css";

interface ETicaretWindowHeroProps {
  config: ETicaretDemoConfig;
  categories: readonly string[];
  hasProducts: boolean;
  productsCount: number;
  actions: React.ReactNode;
}

export function ETicaretWindowHero({
  config,
  categories,
  hasProducts,
  productsCount,
  actions,
}: ETicaretWindowHeroProps) {
  const isLongName = config.businessName.length > 38;
  const hasWhatsapp = Boolean(buildWhatsAppHref(config.whatsappPhone));

  return (
    <section aria-labelledby="et-shop-title" data-demo-section="hero" className="bg-white">
      <div className={`${styles.container} pb-10 pt-6 sm:pb-12 sm:pt-9 lg:pb-14 lg:pt-11`}>
        {/* Shop name, one sentence, and immediate primary action — NO hero photo */}
        <div className="flex flex-col gap-5 border-b-[1.5px] border-[#111111] pb-5 sm:pb-7 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
          <div className="min-w-0 max-w-3xl">
            <h1 id="et-shop-title" className={isLongName ? styles.shopTitleLong : styles.shopTitle}>
              {config.businessName}
            </h1>
            <p className={`mt-3 ${styles.shopLead}`}>{config.tagline}</p>
          </div>

          <div className="hidden shrink-0 md:block">{actions}</div>
        </div>

        {/* Category wall directly on the first screen (desktop & 390px phone) */}
        <div id="kategoriler" data-demo-section="categories" className="pt-5 sm:pt-7">
          <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2 sm:mb-5">
            <div className="flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="inline-block h-2.5 w-2.5 rounded-full border-[1.5px] border-[#111111] bg-[var(--et-brand)]"
              />
              <h2 className="text-[13px] font-extrabold uppercase tracking-[0.14em] text-[#111111]">
                Kategoriler ({categories.length})
              </h2>
            </div>

            {hasProducts ? (
              <a
                href="#urunler"
                className="inline-flex items-center gap-1 text-[13.5px] font-bold text-[var(--et-brand-ink)] underline-offset-4 hover:underline"
              >
                <span>Öne çıkan {productsCount} ürün</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            ) : (
              <p className="text-[13.5px] font-medium text-[#4b4e53]">
                {hasWhatsapp
                  ? "İlgilendiğiniz etikete dokunup WhatsApp’tan sorabilirsiniz."
                  : "İlgilendiğiniz kategori için doğrudan arayabilirsiniz."}
              </p>
            )}
          </div>

          <ETicaretCategoryWall
            businessName={config.businessName}
            phone={config.phone}
            whatsappPhone={config.whatsappPhone}
            categories={categories}
            hasProducts={hasProducts}
          />
        </div>
      </div>
    </section>
  );
}
