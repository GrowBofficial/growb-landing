"use client";

import React from "react";
import type { DemoLang } from "./standards-reference";
import styles from "./uretim.module.css";

interface UretimLangSwitchProps {
  lang: DemoLang;
  onLangChange: (nextLang: DemoLang) => void;
  ariaLabel: string;
}

export function UretimLangSwitch({ lang, onLangChange, ariaLabel }: UretimLangSwitchProps) {
  return (
    <div
      role="group"
      aria-label={ariaLabel}
      className="inline-flex shrink-0 border border-[var(--ui-ink)] bg-[var(--ui-ground)] p-0.5"
    >
      <button
        type="button"
        onClick={() => onLangChange("tr")}
        aria-pressed={lang === "tr"}
        className={`${styles.condensed} min-h-[34px] min-w-[40px] px-2.5 text-xs font-bold uppercase tracking-[0.1em] transition-colors ${
          lang === "tr"
            ? "bg-[var(--ui-ink)] text-white"
            : "text-[var(--ui-ink)] hover:bg-[var(--ui-tint)]"
        }`}
      >
        TR
      </button>
      <button
        type="button"
        onClick={() => onLangChange("en")}
        aria-pressed={lang === "en"}
        className={`${styles.condensed} min-h-[34px] min-w-[40px] px-2.5 text-xs font-bold uppercase tracking-[0.1em] transition-colors ${
          lang === "en"
            ? "bg-[var(--ui-ink)] text-white"
            : "text-[var(--ui-ink)] hover:bg-[var(--ui-tint)]"
        }`}
      >
        EN
      </button>
    </div>
  );
}
