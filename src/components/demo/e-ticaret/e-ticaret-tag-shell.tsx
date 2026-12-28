import React from "react";
import styles from "./e-ticaret.module.css";

interface ETicaretTagShellProps {
  href: string | null;
  hasWhatsapp: boolean;
  ariaLabel: string;
  useCutCorner: boolean;
  compact: boolean;
  bg: string;
  children: React.ReactNode;
}

export function ETicaretTagShell({
  href,
  hasWhatsapp,
  ariaLabel,
  useCutCorner,
  compact,
  bg,
  children,
}: ETicaretTagShellProps) {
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
