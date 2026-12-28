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

export const DIS_PORCELAIN_BG = "#F3F8FA";
const DEFAULT_PRIMARY = "#0E9496";
const DEFAULT_ACCENT = "#38BDF8";

export interface DisThemeTokens {
  primary: string;
  primaryFg: "#FFFFFF" | "#0B0E14" | "#000000";
  primaryInk: string;
  accent: string;
  footer: string;
  footerAccent: string;
  porcelainBg: string;
  bandTint: string;
  glazeBg: string;
  glazeBorder: string;
  livelyDot: string;
  ctaBg: string;
  ctaFg: "#FFFFFF" | "#0B0E14" | "#000000";
  ctaBorder: string;
  secondaryBorder: string;
  footerCtaBg: string;
  footerCtaFg: "#FFFFFF" | "#0B0E14" | "#000000";
}

/**
 * Derives crisp pure-white + cool porcelain + one lively colour tokens for dental clinics.
 * Preserves bright/light brand colors without muddying them while guaranteeing WCAG AA contrast.
 */
export function buildDisThemeTokens(primaryColor: string, accentColor: string): DisThemeTokens {
  const base = buildDemoThemeTokens(primaryColor, accentColor);
  const rawPrimary = normalizeHexColor(primaryColor, DEFAULT_PRIMARY);
  const rawAccent = normalizeHexColor(accentColor, DEFAULT_ACCENT);

  const bandTint = mixHex(DIS_PORCELAIN_BG, rawPrimary, 0.028);
  const glazeBg = mixHex(DEMO_TEXT_WHITE, rawPrimary, 0.08);
  const darkerLightSurface =
    getRelativeLuminance(glazeBg) < getRelativeLuminance(bandTint) ? glazeBg : bandTint;

  const primaryInk = ensureContrastAgainst(rawPrimary, darkerLightSurface, 6.2);
  const glazeBorder = mixHex(primaryInk, DEMO_TEXT_WHITE, 0.72);
  const livelyDot = ensureContrastAgainst(rawPrimary, darkerLightSurface, 3.2);
  const accent = ensureContrastAgainst(rawAccent, darkerLightSurface, 3.2);

  // For medium-to-dark lively brand colors (e.g. dental teal/sky blue), ensure crisp pure-white
  // CTA text (>= 4.6:1) rather than heavy dark text on mid-tone fills. For truly light brand colors
  // (e.g. sunlit yellow or pastel sky), preserve the bright brand color with crisp dark ink;
  // only fall back to primaryInk when primary is near-pure-white.
  const primaryLum = getRelativeLuminance(rawPrimary);
  const ctaBg =
    primaryLum > 0.9
      ? primaryInk
      : primaryLum <= 0.35
        ? ensureContrastAgainst(rawPrimary, DEMO_TEXT_WHITE, 4.6)
        : rawPrimary;
  const ctaFg = getReadableForeground(ctaBg);
  const ctaBorder = getContrastRatio(ctaBg, DEMO_TEXT_WHITE) >= 3 ? ctaBg : primaryInk;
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
    porcelainBg: DIS_PORCELAIN_BG,
    bandTint,
    glazeBg,
    glazeBorder,
    livelyDot,
    ctaBg,
    ctaFg,
    ctaBorder,
    secondaryBorder,
    footerCtaBg,
    footerCtaFg,
  };
}

export function buildDisCssVars(primary: string, accent: string): React.CSSProperties {
  const tokens = buildDisThemeTokens(primary, accent);
  return {
    "--demo-paper": tokens.bandTint,
    "--demo-primary": tokens.primary,
    "--demo-primary-fg": tokens.primaryFg,
    "--demo-ink": tokens.primaryInk,
    "--demo-accent": tokens.livelyDot,
    "--demo-footer": tokens.footer,
    "--demo-footer-accent": tokens.footerAccent,
    "--dk-band": tokens.bandTint,
    "--dk-glaze": tokens.glazeBg,
    "--dk-glaze-border": tokens.glazeBorder,
    "--dk-lively": tokens.livelyDot,
    "--dk-cta-bg": tokens.ctaBg,
    "--dk-cta-fg": tokens.ctaFg,
    "--dk-cta-border": tokens.ctaBorder,
    "--dk-secondary-border": tokens.secondaryBorder,
    "--dk-footer-cta-bg": tokens.footerCtaBg,
    "--dk-footer-cta-fg": tokens.footerCtaFg,
  } as React.CSSProperties;
}
