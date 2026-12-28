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

export const GAYRIMENKUL_ALABASTER_BG = "#F7F5F0";
export const GAYRIMENKUL_INK = "#191816";
const DEFAULT_PRIMARY = "#243B35";
const DEFAULT_ACCENT = "#9A6F3B";

export interface GayrimenkulThemeTokens {
  primary: string;
  primaryFg: "#FFFFFF" | "#0B0E14" | "#000000";
  primaryInk: string;
  accent: string;
  footer: string;
  footerAccent: string;
  alabasterBg: string;
  bandBg: string;
  tintBg: string;
  hairlineBrand: string;
  ctaBg: string;
  ctaFg: "#FFFFFF" | "#0B0E14" | "#000000";
  ctaBorder: string;
  secondaryBorder: string;
  footerCtaBg: string;
  footerCtaFg: "#FFFFFF" | "#0B0E14" | "#000000";
}

/**
 * Derives calm architectural-magazine tokens (warm alabaster, gallery white,
 * fine hairline borders and refined brand contrast) that hold up across both
 * dark and very light brand colors.
 */
export function buildGayrimenkulThemeTokens(
  primaryColor: string,
  accentColor: string
): GayrimenkulThemeTokens {
  const base = buildDemoThemeTokens(primaryColor, accentColor);
  const rawPrimary = normalizeHexColor(primaryColor, DEFAULT_PRIMARY);
  const rawAccent = normalizeHexColor(accentColor, DEFAULT_ACCENT);

  const bandBg = mixHex(GAYRIMENKUL_ALABASTER_BG, rawPrimary, 0.025);
  const tintBg = mixHex(DEMO_TEXT_WHITE, rawPrimary, 0.055);
  const darkerLightSurface =
    getRelativeLuminance(tintBg) < getRelativeLuminance(bandBg) ? tintBg : bandBg;

  const primaryInk = ensureContrastAgainst(rawPrimary, darkerLightSurface, 6.2);
  const accent = ensureContrastAgainst(rawAccent, darkerLightSurface, 3.2);
  const hairlineBrand = mixHex(primaryInk, DEMO_TEXT_WHITE, 0.72);

  // Preserve light brand colors cleanly with dark ink & crisp border; ensure medium-to-dark
  // brand fills achieve >= 4.6:1 contrast with pure white text. Fall back to primaryInk only
  // when primary is near-pure-white.
  const primaryLum = getRelativeLuminance(rawPrimary);
  const ctaBg =
    primaryLum > 0.9
      ? primaryInk
      : primaryLum <= 0.35
        ? ensureContrastAgainst(rawPrimary, DEMO_TEXT_WHITE, 4.6)
        : rawPrimary;
  const ctaFg = getReadableForeground(ctaBg);
  const ctaBorder = getContrastRatio(ctaBg, bandBg) >= 3 ? ctaBg : primaryInk;
  const secondaryBorder = mixHex(primaryInk, DEMO_TEXT_WHITE, 0.56);

  const footer = ensureContrastAgainst(rawPrimary, DEMO_TEXT_WHITE, 8.8);
  const footerAccent = ensureContrastAgainst(rawAccent, footer, 4.5);

  const footerCtaBg = getContrastRatio(rawPrimary, footer) >= 3.2 ? rawPrimary : DEMO_TEXT_WHITE;
  const footerCtaFg = getReadableForeground(footerCtaBg);

  return {
    primary: base.primary,
    primaryFg: base.primaryFg,
    primaryInk,
    accent,
    footer,
    footerAccent,
    alabasterBg: GAYRIMENKUL_ALABASTER_BG,
    bandBg,
    tintBg,
    hairlineBrand,
    ctaBg,
    ctaFg,
    ctaBorder,
    secondaryBorder,
    footerCtaBg,
    footerCtaFg,
  };
}

export function buildGayrimenkulCssVars(primary: string, accent: string): React.CSSProperties {
  const tokens = buildGayrimenkulThemeTokens(primary, accent);
  return {
    "--demo-paper": tokens.bandBg,
    "--demo-primary": tokens.primary,
    "--demo-primary-fg": tokens.primaryFg,
    "--demo-ink": tokens.primaryInk,
    "--demo-accent": tokens.accent,
    "--demo-footer": tokens.footer,
    "--demo-footer-accent": tokens.footerAccent,
    "--gm-band": tokens.bandBg,
    "--gm-tint": tokens.tintBg,
    "--gm-hairline-brand": tokens.hairlineBrand,
    "--gm-cta-bg": tokens.ctaBg,
    "--gm-cta-fg": tokens.ctaFg,
    "--gm-cta-border": tokens.ctaBorder,
    "--gm-secondary-border": tokens.secondaryBorder,
    "--gm-footer-cta-bg": tokens.footerCtaBg,
    "--gm-footer-cta-fg": tokens.footerCtaFg,
  } as React.CSSProperties;
}
