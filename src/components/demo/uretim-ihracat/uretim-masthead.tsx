"use client";

import React from "react";
import { getBusinessInitials } from "@/lib/growb-demo-types";
import type { DemoLang } from "./standards-reference";
import type { UretimCopy } from "./uretim-i18n";
import { UretimLangSwitch } from "./uretim-lang-switch";
import styles from "./uretim.module.css";

export interface UretimNavItem {
  href: string;
  label: string;
}

interface UretimMastheadProps {
  businessName: string;
  lang: DemoLang;
  onLangChange: (nextLang: DemoLang) => void;
  navItems: UretimNavItem[];
  copy: UretimCopy;
}

export function UretimMasthead({
  businessName,
  lang,
  onLangChange,
  navItems,
  copy,
}: UretimMastheadProps) {
  const initials = getBusinessInitials(businessName);

  return (
    <header className="border-b border-[var(--ui-rule)] bg-[var(--ui-sheet)]">
      <div className={`${styles.sheet} flex items-center justify-between gap-4 py-3.5 sm:py-4`}>
        <div className="flex min-w-0 items-center gap-3">
          <span
            aria-hidden="true"
            className={`${styles.condensed} inline-flex h-8 w-8 shrink-0 items-center justify-center border border-[var(--ui-ink)] bg-[var(--ui-ink)] text-xs font-bold tracking-[0.06em] text-white`}
          >
            {initials}
          </span>
          <div className="min-w-0">
            <p
              className={`${styles.condensed} truncate text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--ui-signal-ink)]`}
            >
              {copy.catalogueEyebrow}
            </p>
            <p className="truncate text-sm font-semibold text-[var(--ui-ink)] sm:text-[15px]">
              {businessName}
            </p>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-4 lg:gap-6">
          {navItems.length > 0 && (
            <nav aria-label={copy.navAriaLabel} className="hidden items-center gap-5 lg:flex">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className={`${styles.condensed} whitespace-nowrap text-[13px] font-bold uppercase tracking-[0.08em] text-[var(--ui-muted)] underline-offset-4 hover:text-[var(--ui-ink)] hover:underline`}
                >
                  {item.label}
                </a>
              ))}
            </nav>
          )}

          <UretimLangSwitch
            lang={lang}
            onLangChange={onLangChange}
            ariaLabel={copy.languageSwitchLabel}
          />
        </div>
      </div>
    </header>
  );
}
