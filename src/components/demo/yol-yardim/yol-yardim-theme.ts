import type React from "react";
import {
  buildDemoThemeTokens,
  DEMO_TEXT_WHITE,
  ensureContrastAgainst,
  getContrastRatio,
  getReadableForeground,
  mixHex,
  normalizeHexColor,
} from "@/lib/demo-theme";

export const YOL_YARDIM_MIST_BG = "#F3F5F8";
const DEEP_ASPHALT = "#080D14";
const DEFAULT_ACCENT = "#F59E0B";

export interface YolYardimThemeTokens {
  primary: string;
  primaryFg: "#FFFFFF" | "#0B0E14" | "#000000";
  primaryInk: string;
  accent: string;
  footer: string;
  footerAccent: string;
  nightBg: string;
  nightCard: string;
  heroAccent: string;
  heroCallBg: string;
  heroCallFg: "#FFFFFF" | "#0B0E14" | "#000000";
  mistBg: string;
}

/**
 * Derives high-contrast night-vision and daylight tokens for any business brand color pair.
 * Keeps the hero calm and readable at night while honoring bright or dark brand colors cleanly.
 */
export function buildYolYardimThemeTokens(
  primaryColor: string,
  accentColor: string
): YolYardimThemeTokens {
  const base = buildDemoThemeTokens(primaryColor, accentColor);
  const rawAccent = normalizeHexColor(accentColor, DEFAULT_ACCENT);

  let nightBg = mixHex(base.footer, DEEP_ASPHALT, 0.58);
  if (getContrastRatio(nightBg, DEMO_TEXT_WHITE) < 12) {
    nightBg = mixHex(nightBg, DEEP_ASPHALT, 0.65);
  }
  const nightCard = mixHex(nightBg, "#1D2A3A", 0.36);

  let heroCallBg: string;
  if (getContrastRatio(base.primary, nightBg) >= 3.2) {
    heroCallBg = base.primary;
  } else if (getContrastRatio(rawAccent, nightBg) >= 3.5) {
    heroCallBg = rawAccent;
  } else {
    heroCallBg = DEMO_TEXT_WHITE;
  }

  const heroCallFg = getReadableForeground(heroCallBg);
  const heroAccent = ensureContrastAgainst(rawAccent, nightBg, 4.8);
  const primaryInk = ensureContrastAgainst(base.primary, YOL_YARDIM_MIST_BG, 6.5);
  const accent = ensureContrastAgainst(rawAccent, YOL_YARDIM_MIST_BG, 3.2);

  return {
    primary: base.primary,
    primaryFg: base.primaryFg,
    primaryInk,
    accent,
    footer: base.footer,
    footerAccent: base.footerAccent,
    nightBg,
    nightCard,
    heroAccent,
    heroCallBg,
    heroCallFg,
    mistBg: YOL_YARDIM_MIST_BG,
  };
}

export function buildYolYardimCssVars(primary: string, accent: string): React.CSSProperties {
  const tokens = buildYolYardimThemeTokens(primary, accent);
  return {
    "--demo-paper": tokens.mistBg,
    "--demo-primary": tokens.primary,
    "--demo-primary-fg": tokens.primaryFg,
    "--demo-ink": tokens.primaryInk,
    "--demo-accent": tokens.accent,
    "--demo-footer": tokens.footer,
    "--demo-footer-accent": tokens.footerAccent,
    "--yy-night": tokens.nightBg,
    "--yy-night-card": tokens.nightCard,
    "--yy-hero-accent": tokens.heroAccent,
    "--yy-hero-call-bg": tokens.heroCallBg,
    "--yy-hero-call-fg": tokens.heroCallFg,
  } as React.CSSProperties;
}
