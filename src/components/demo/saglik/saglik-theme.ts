import type React from "react";
import {
  buildDemoThemeTokens,
  DEMO_TEXT_WHITE,
  ensureContrastAgainst,
  getContrastRatio,
  getReadableForeground,
  getRelativeLuminance,
  mixHex,
  normalizeHexColor,
} from "@/lib/demo-theme";

export const SAGLIK_LINEN_BG = "#F6F5F0";
const DEFAULT_ACCENT = "#4D7C6F";

export interface SaglikThemeTokens {
  primary: string;
  primaryFg: "#FFFFFF" | "#0B0E14" | "#000000";
  primaryInk: string;
  accent: string;
  footer: string;
  footerAccent: string;
  linenBg: string;
  heroBg: string;
  softTint: string;
  ctaBg: string;
  ctaFg: "#FFFFFF" | "#0B0E14" | "#000000";
  ctaBorder: string;
  secondaryBorder: string;
  footerCtaBg: string;
  footerCtaFg: "#FFFFFF" | "#0B0E14" | "#000000";
}

/**
 * Derives calm, warm, bright healthcare surface and action tokens for any brand color pair.
 * Preserves brand character while guaranteeing WCAG AA contrast on light surfaces and footers.
 */
export function buildSaglikThemeTokens(
  primaryColor: string,
  accentColor: string
): SaglikThemeTokens {
  const base = buildDemoThemeTokens(primaryColor, accentColor);
  const rawAccent = normalizeHexColor(accentColor, DEFAULT_ACCENT);

  const heroBg = mixHex(SAGLIK_LINEN_BG, base.primary, 0.045);
  const softTint = mixHex(DEMO_TEXT_WHITE, base.primary, 0.09);
  const darkerLightSurface =
    getRelativeLuminance(softTint) < getRelativeLuminance(SAGLIK_LINEN_BG)
      ? softTint
      : SAGLIK_LINEN_BG;
  const primaryInk = ensureContrastAgainst(base.primary, darkerLightSurface, 6.2);
  const accent = ensureContrastAgainst(rawAccent, SAGLIK_LINEN_BG, 3.2);

  // Preserve light brand colors (like sunlit yellow or sky blue) directly without muddying them
  // into dark olive; only fall back to deep primaryInk when the brand color is near-pure-white.
  const primaryLum = getRelativeLuminance(base.primary);
  const ctaBg = primaryLum > 0.92 ? primaryInk : base.primary;
  const ctaFg = getReadableForeground(ctaBg);
  const ctaBorder = getContrastRatio(ctaBg, heroBg) >= 3 ? ctaBg : primaryInk;
  const secondaryBorder = mixHex(primaryInk, DEMO_TEXT_WHITE, 0.58);

  const footer = ensureContrastAgainst(base.primary, DEMO_TEXT_WHITE, 8.5);
  const footerAccent = ensureContrastAgainst(rawAccent, footer, 4.5);

  const footerCtaBg =
    getContrastRatio(base.primary, footer) >= 3.2 ? base.primary : DEMO_TEXT_WHITE;
  const footerCtaFg = getReadableForeground(footerCtaBg);

  return {
    primary: base.primary,
    primaryFg: base.primaryFg,
    primaryInk,
    accent,
    footer,
    footerAccent,
    linenBg: SAGLIK_LINEN_BG,
    heroBg,
    softTint,
    ctaBg,
    ctaFg,
    ctaBorder,
    secondaryBorder,
    footerCtaBg,
    footerCtaFg,
  };
}

export function buildSaglikCssVars(primary: string, accent: string): React.CSSProperties {
  const tokens = buildSaglikThemeTokens(primary, accent);
  return {
    "--demo-paper": tokens.linenBg,
    "--demo-primary": tokens.primary,
    "--demo-primary-fg": tokens.primaryFg,
    "--demo-ink": tokens.primaryInk,
    "--demo-accent": tokens.accent,
    "--demo-footer": tokens.footer,
    "--demo-footer-accent": tokens.footerAccent,
    "--sg-hero-bg": tokens.heroBg,
    "--sg-soft-tint": tokens.softTint,
    "--sg-cta-bg": tokens.ctaBg,
    "--sg-cta-fg": tokens.ctaFg,
    "--sg-cta-border": tokens.ctaBorder,
    "--sg-secondary-border": tokens.secondaryBorder,
    "--sg-footer-cta-bg": tokens.footerCtaBg,
    "--sg-footer-cta-fg": tokens.footerCtaFg,
  } as React.CSSProperties;
}
