import React from "react";
import { DemoDisclosure } from "../shared/demo-disclosure";
import type { DemoLang } from "./standards-reference";
import type { UretimCopy } from "./uretim-i18n";
import styles from "./uretim.module.css";

interface UretimCapabilitiesProps {
  sectionIndex: string;
  capabilities: string[];
  lang: DemoLang;
  copy: UretimCopy;
}

const VISIBLE_CAPABILITIES = 12;

export function UretimCapabilities({
  sectionIndex,
  capabilities,
  lang,
  copy,
}: UretimCapabilitiesProps) {
  if (capabilities.length === 0) return null;

  const initialItems = capabilities.slice(0, VISIBLE_CAPABILITIES);
  const extraItems = capabilities.slice(VISIBLE_CAPABILITIES);

  const colsClass =
    capabilities.length === 1
      ? "grid-cols-1"
      : capabilities.length === 2 || capabilities.length === 4
        ? "grid-cols-1 sm:grid-cols-2"
        : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3";

  const renderGrid = (items: string[], offset: number) => (
    <ul className={`m-0 grid list-none bg-[var(--ui-sheet)] p-0 ${colsClass}`}>
      {items.map((item, idx) => {
        const code = `C-${String(offset + idx + 1).padStart(2, "0")}`;
        return (
          <li
            key={`${code}-${item}`}
            className="border-b border-r border-[var(--ui-rule)] px-4 py-4 sm:px-5"
          >
            <span
              className={`${styles.condensed} ${styles.tabular} block text-[11px] font-bold tracking-[0.12em] text-[var(--ui-signal-ink)]`}
            >
              {code}
            </span>
            <span
              lang={lang === "en" ? "tr" : undefined}
              className="mt-1.5 block text-[15px] font-medium leading-snug text-[var(--ui-ink)]"
            >
              {item}
            </span>
          </li>
        );
      })}
    </ul>
  );

  return (
    <section
      id="yetenekler"
      aria-labelledby="ui-capabilities-title"
      data-demo-section="capabilities"
      className="border-b border-[var(--ui-rule)] bg-[var(--ui-ground)] py-11 sm:py-14 lg:py-16"
    >
      <div className={styles.sheet}>
        <div className="pb-5">
          <p
            className={`${styles.condensed} ${styles.tabular} text-xs font-bold uppercase tracking-[0.14em] text-[var(--ui-signal-ink)]`}
          >
            {sectionIndex} / {copy.navCapabilities}
          </p>
          <h2
            id="ui-capabilities-title"
            className={`${styles.wide} ${styles.sectionHeading} mt-1.5`}
          >
            {copy.capabilitiesTitle}
          </h2>
        </div>

        <div className={`${styles.ledgerRuleTop} overflow-hidden border-l border-[var(--ui-rule)]`}>
          {renderGrid(initialItems, 0)}

          {extraItems.length > 0 && (
            <div className={`${styles.disclosureWrap} border-r border-[var(--ui-rule)]`}>
              <DemoDisclosure title={copy.moreCapabilitiesLabel(extraItems.length)}>
                {renderGrid(extraItems, VISIBLE_CAPABILITIES)}
              </DemoDisclosure>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
