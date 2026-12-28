import React from "react";
import { DemoActionButtons } from "../shared/demo-action-buttons";
import { DemoMobileDock } from "../shared/demo-mobile-dock";
import { ETicaretAbout } from "./e-ticaret-about";
import { ETicaretContactFooter } from "./e-ticaret-contact-footer";
import { ETicaretHeader } from "./e-ticaret-header";
import { ETicaretOrderStrip } from "./e-ticaret-order-strip";
import { ETicaretProducts } from "./e-ticaret-products";
import { buildETicaretCssVars } from "./e-ticaret-theme";
import { ETicaretWhereWhen } from "./e-ticaret-where-when";
import { ETicaretWindowHero } from "./e-ticaret-window-hero";
import styles from "./e-ticaret.module.css";
import {
  buildWhatsAppHref,
  formatLocationLabel,
  type ETicaretDemoConfig,
} from "@/lib/growb-demo-types";

export interface ETicaretTemplateProps {
  config: ETicaretDemoConfig;
}

export function ETicaretTemplate({ config }: ETicaretTemplateProps) {
  const location = formatLocationLabel(config.city, config.district);
  const categories = [...new Set(config.categories)];
  const products = config.products ?? [];
  const trustBadges = [...new Set(config.trustBadges ?? [])];

  const generalWhatsappMessage = `Merhaba ${config.businessName}, ürünleriniz ve sipariş hakkında bilgi alabilir miyim?`;
  const hasWhatsapp = Boolean(buildWhatsAppHref(config.whatsappPhone, generalWhatsappMessage));

  const hasProducts = products.length > 0;
  const showAbout = Boolean(config.aboutText || trustBadges.length > 0);

  const navItems = [
    { href: "#kategoriler", label: "Kategoriler" },
    ...(hasProducts ? [{ href: "#urunler", label: "Ürünler" }] : []),
    { href: "#siparis", label: "Sipariş" },
    ...(showAbout ? [{ href: "#hakkimizda", label: "Hakkımızda" }] : []),
    { href: "#nerede-ne-zaman", label: "Mağaza" },
    { href: "#iletisim", label: "İletişim" },
  ];

  const footerNavItems = navItems.filter((item) => item.href !== "#iletisim");

  const contact = {
    phone: config.phone,
    whatsappPhone: config.whatsappPhone,
    message: generalWhatsappMessage,
  };

  const primaryBtnClasses =
    "rounded-[4px] border-[1.5px] border-[var(--et-cta-border)] bg-[var(--et-cta-bg)] text-[var(--et-cta-fg)] hover:opacity-90";
  const secondaryBtnClasses =
    "rounded-[4px] border-[1.5px] border-[#111111] bg-white text-[#111111] hover:bg-[var(--et-tag-tint)]";

  return (
    <div
      className={styles.page}
      style={buildETicaretCssVars(config.primaryColor, config.accentColor)}
    >
      <ETicaretHeader
        businessName={config.businessName}
        location={location}
        deliveryInfo={config.deliveryInfo}
        phone={config.phone}
        whatsappPhone={config.whatsappPhone}
        whatsappMessage={generalWhatsappMessage}
        navItems={navItems}
      />

      <main id="main-content" className="flex-1">
        <ETicaretWindowHero
          config={config}
          categories={categories}
          hasProducts={hasProducts}
          productsCount={products.length}
          actions={
            <DemoActionButtons
              {...contact}
              shape="rect"
              primaryChannel={hasWhatsapp ? "whatsapp" : "phone"}
              whatsappLabel="WhatsApp’tan Sipariş Ver"
              whatsappAriaLabel="WhatsApp ile sipariş ver"
              callLabel={
                hasWhatsapp ? `Ara · ${config.phone}` : `Sipariş İçin Ara · ${config.phone}`
              }
              whatsappClassName={primaryBtnClasses}
              callClassName={hasWhatsapp ? secondaryBtnClasses : primaryBtnClasses}
            />
          }
        />

        {hasProducts && (
          <ETicaretProducts
            businessName={config.businessName}
            products={products}
            phone={config.phone}
            whatsappPhone={config.whatsappPhone}
          />
        )}

        <ETicaretOrderStrip hasWhatsapp={hasWhatsapp} />

        {showAbout && (
          <ETicaretAbout
            businessName={config.businessName}
            aboutText={config.aboutText}
            trustBadges={trustBadges}
          />
        )}

        <ETicaretWhereWhen
          city={config.city}
          location={location}
          address={config.address}
          workingHours={config.workingHours}
          deliveryInfo={config.deliveryInfo}
          hasWhatsapp={hasWhatsapp}
          photoSrc={
            showAbout
              ? "/demo/e-ticaret/magaza-tezgahi.webp"
              : "/demo/e-ticaret/paketleme-tezgahi.webp"
          }
          photoAlt={
            showAbout
              ? "Gün ışığı alan sade ahşap mağaza tezgâhı ve boş beyaz raf yüzeyi"
              : "Doğal ahşap mağaza tezgâhında sade kraft ambalaj kâğıdı, keten ip ve baskısız boş ürün etiketleri"
          }
          photoCaption={
            showAbout
              ? "Sade mağaza tezgâhı ve teslimat hazırlık alanı (temsilî görsel)"
              : "Özenli paketleme ve mağaza hazırlığı (temsilî görsel)"
          }
        />
      </main>

      <ETicaretContactFooter
        businessName={config.businessName}
        location={location}
        phone={config.phone}
        whatsappPhone={config.whatsappPhone}
        whatsappMessage={generalWhatsappMessage}
        email={config.email}
        address={config.address}
        workingHours={config.workingHours}
        navItems={footerNavItems}
        actions={
          <DemoActionButtons
            {...contact}
            shape="rect"
            primaryChannel={hasWhatsapp ? "whatsapp" : "phone"}
            whatsappLabel="WhatsApp’tan Sipariş Ver"
            whatsappAriaLabel="WhatsApp ile sipariş ver"
            callLabel={hasWhatsapp ? `Ara · ${config.phone}` : `Sipariş İçin Ara · ${config.phone}`}
            whatsappClassName={primaryBtnClasses}
            callClassName={hasWhatsapp ? secondaryBtnClasses : primaryBtnClasses}
          />
        }
      />

      <DemoMobileDock tone="light">
        <DemoActionButtons
          {...contact}
          shape="rect"
          primaryChannel={hasWhatsapp ? "whatsapp" : "phone"}
          whatsappPriority={hasWhatsapp}
          callPriority={!hasWhatsapp}
          whatsappLabel="WhatsApp Sipariş"
          whatsappAriaLabel="WhatsApp ile sipariş ver"
          callLabel={hasWhatsapp ? "Ara" : `Sipariş İçin Ara · ${config.phone}`}
          whatsappClassName={primaryBtnClasses}
          callClassName={hasWhatsapp ? secondaryBtnClasses : primaryBtnClasses}
          className="flex flex-nowrap gap-2.5"
        />
      </DemoMobileDock>
    </div>
  );
}
