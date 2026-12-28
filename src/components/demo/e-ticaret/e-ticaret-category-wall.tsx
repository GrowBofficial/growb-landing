import React from "react";
import { ArrowUpRight, MessageCircle, Phone } from "lucide-react";
import { DemoDisclosure } from "../shared/demo-disclosure";
import { buildTelHref, buildWhatsAppHref } from "@/lib/growb-demo-types";
import styles from "./e-ticaret.module.css";

interface ETicaretCategoryWallProps {
  businessName: string;
  phone: string;
  whatsappPhone?: string;
  categories: readonly string[];
  hasProducts: boolean;
}

const VISIBLE_CATEGORIES_LIMIT = 12;

function getCategorySurface(index: number): string {
  const mod = index % 4;
  if (mod === 1) return "var(--et-tag-tint)";
  if (mod === 3) return "var(--et-tag-accent-tint)";
  return "#FFFFFF";
}

function getCategoryColumnsClass(count: number): string {
  if (count === 1) return "grid-cols-1 max-w-2xl";
  if (count === 2) return "grid-cols-1 sm:grid-cols-2";
  return "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3";
}

function buildCategoryHref(
  businessName: string,
  category: string,
  phone: string,
  whatsappPhone?: string
): string | null {
  const msg = `Merhaba ${businessName}, "${category}" kategorisindeki ürünler hakkında bilgi alabilir miyim?`;
  return buildWhatsAppHref(whatsappPhone, msg) ?? buildTelHref(phone);
}

interface TagShellProps {
  href: string | null;
  hasWhatsapp: boolean;
  ariaLabel: string;
  useCutCorner: boolean;
  compact: boolean;
  bg: string;
  children: React.ReactNode;
}

function TagShell({
  href,
  hasWhatsapp,
  ariaLabel,
  useCutCorner,
  compact,
  bg,
  children,
}: TagShellProps) {
  const linkProps = href
    ? {
        href,
        target: hasWhatsapp ? "_blank" : undefined,
        rel: hasWhatsapp ? "noopener noreferrer" : undefined,
        "aria-label": ariaLabel,
      }
    : undefined;

  if (useCutCorner) {
    const outerClass = `${compact ? styles.cutLabelCompactFrame : styles.cutLabelFrame} ${href ? styles.interactiveLift : ""} ${compact ? "max-w-full" : "h-full"}`;
    const inner = (
      <span
        className={`${compact ? `${styles.cutLabelCompactInner} gap-2.5 px-3.5 py-2.5 sm:px-4` : styles.cutLabelInner}`}
        style={{ backgroundColor: bg }}
      >
        {children}
      </span>
    );
    return linkProps ? (
      <a {...linkProps} className={outerClass}>
        {inner}
      </a>
    ) : (
      <div className={outerClass}>{inner}</div>
    );
  }

  const punchedClass = `${styles.punchedLabel} ${href ? styles.interactiveLift : ""} ${
    compact ? "inline-flex max-w-full items-center gap-2.5 px-3.5 py-2.5 sm:px-4" : "block h-full"
  }`;

  return linkProps ? (
    <a {...linkProps} className={punchedClass} style={{ backgroundColor: bg }}>
      {children}
    </a>
  ) : (
    <div className={punchedClass} style={{ backgroundColor: bg }}>
      {children}
    </div>
  );
}

export function ETicaretCategoryWall({
  businessName,
  phone,
  whatsappPhone,
  categories,
  hasProducts,
}: ETicaretCategoryWallProps) {
  const hasWhatsapp = Boolean(buildWhatsAppHref(whatsappPhone));
  const visible = categories.slice(0, VISIBLE_CATEGORIES_LIMIT);
  const hidden = categories.slice(VISIBLE_CATEGORIES_LIMIT);

  return (
    <>
      {hasProducts ? (
        <ul aria-label="Ürün kategorileri" className="flex flex-wrap gap-2.5 sm:gap-3">
          {visible.map((category, index) => {
            const href = buildCategoryHref(businessName, category, phone, whatsappPhone);
            const bg = getCategorySurface(index);
            const ariaLabel = hasWhatsapp
              ? `"${category}" kategorisi için WhatsApp’tan bilgi al`
              : `"${category}" kategorisi için ara ${phone}`;

            return (
              <li key={category} className="max-w-full">
                <TagShell
                  href={href}
                  hasWhatsapp={hasWhatsapp}
                  ariaLabel={ariaLabel}
                  useCutCorner={index % 2 === 0}
                  compact
                  bg={bg}
                >
                  <span
                    aria-hidden="true"
                    className={styles.eyeletSmall}
                    style={{ backgroundColor: bg === "#FFFFFF" ? "var(--et-brand)" : "#FFFFFF" }}
                  />
                  <span className="text-[14.5px] font-bold leading-snug text-[#111111] sm:text-[15.5px]">
                    {category}
                  </span>
                  {href && (
                    <ArrowUpRight
                      size={15}
                      aria-hidden="true"
                      className="ml-0.5 shrink-0 text-[#4b4e53]"
                    />
                  )}
                </TagShell>
              </li>
            );
          })}
        </ul>
      ) : (
        <ul
          aria-label="Ürün kategorileri"
          className={`grid gap-3.5 sm:gap-4 ${getCategoryColumnsClass(visible.length)}`}
        >
          {visible.map((category, index) => {
            const href = buildCategoryHref(businessName, category, phone, whatsappPhone);
            const bg = getCategorySurface(index);
            const tagNumber = String(index + 1).padStart(2, "0");
            const ariaLabel = hasWhatsapp
              ? `"${category}" kategorisi için WhatsApp’tan sor`
              : `"${category}" kategorisi için ara ${phone}`;

            return (
              <li key={category} className="min-w-0">
                <TagShell
                  href={href}
                  hasWhatsapp={hasWhatsapp}
                  ariaLabel={ariaLabel}
                  useCutCorner={index % 2 === 0}
                  compact={false}
                  bg={bg}
                >
                  <div className="flex h-full flex-col justify-between gap-5 p-5 sm:p-6">
                    <div className="flex items-start justify-between gap-3">
                      <span className="flex items-center gap-2 text-[11.5px] font-bold tracking-[0.14em] text-[#4b4e53]">
                        <span aria-hidden="true" className={styles.eyelet} />
                        <span>KAT. {tagNumber}</span>
                      </span>
                      {href && (
                        <ArrowUpRight
                          size={18}
                          aria-hidden="true"
                          className="shrink-0 text-[#111111]"
                        />
                      )}
                    </div>

                    <h3 className="text-[1.35rem] font-extrabold leading-[1.16] tracking-[-0.02em] text-[#111111] sm:text-[1.5rem]">
                      {category}
                    </h3>

                    {href && (
                      <div className="flex items-center gap-2 border-t border-dashed border-[#111111]/25 pt-3.5 text-[14px] font-bold text-[var(--et-brand-ink)]">
                        {hasWhatsapp ? (
                          <>
                            <MessageCircle size={16} aria-hidden="true" className="shrink-0" />
                            <span>WhatsApp’tan sor</span>
                          </>
                        ) : (
                          <>
                            <Phone size={15} aria-hidden="true" className="shrink-0" />
                            <span>Bilgi için ara</span>
                          </>
                        )}
                      </div>
                    )}
                  </div>
                </TagShell>
              </li>
            );
          })}
        </ul>
      )}

      {hidden.length > 0 && (
        <div className="mt-5">
          <DemoDisclosure title={`Diğer kategoriler (${hidden.length})`}>
            <ul className="flex flex-wrap gap-2.5 pt-1">
              {hidden.map((category) => {
                const href = buildCategoryHref(businessName, category, phone, whatsappPhone);
                return (
                  <li key={category}>
                    {href ? (
                      <a
                        href={href}
                        target={hasWhatsapp ? "_blank" : undefined}
                        rel={hasWhatsapp ? "noopener noreferrer" : undefined}
                        className="inline-flex items-center gap-2 rounded-[4px] border-[1.5px] border-[#111111]/80 bg-white px-3.5 py-2 text-[14px] font-bold text-[#111111] hover:bg-[var(--et-tag-tint)]"
                      >
                        <span>{category}</span>
                        <ArrowUpRight size={14} aria-hidden="true" />
                      </a>
                    ) : (
                      <span className="inline-flex items-center rounded-[4px] border-[1.5px] border-[#111111]/80 bg-white px-3.5 py-2 text-[14px] font-bold text-[#111111]">
                        {category}
                      </span>
                    )}
                  </li>
                );
              })}
            </ul>
          </DemoDisclosure>
        </div>
      )}
    </>
  );
}
