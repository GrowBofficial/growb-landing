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

export const YAPI_CONCRETE_BG = "#F1EFEA";
export const YAPI_STONE_BG = "#E7E3DB";
const DEFAULT_ACCENT = "#B45309";
const STEEL_DARK = "#171513";

export interface YapiThemeTokens {
  primary: string;
  primaryFg: "#FFFFFF" | "#0B0E14" | "#000000";
  primaryInk: string;
  accent: string;
  footer: string;
  footerAccent: string;
  concreteBg: string;
  stoneBg: string;
  heroBg: string;
  topBar: string;
  ctaBg: string;
  ctaFg: "#FFFFFF" | "#0B0E14" | "#000000";
  ctaBorder: string;
  secondaryBorder: string;
  footerCtaBg: string;
  footerCtaFg: "#FFFFFF" | "#0B0E14" | "#000000";
  surveyBg: string;
  surveyFg: "#FFFFFF" | "#0B0E14" | "#000000";
  surveyDot: string;
}

/**
 * Derives raw-concrete, earth, and steel surface and CTA tokens for any brand color pair.
 * Keeps straight-edged architectural contrast >= WCAG AA (4.5:1) for light and dark brands alike.
 */
export function buildYapiThemeTokens(primaryColor: string, accentColor: string): YapiThemeTokens {
  const base = buildDemoThemeTokens(primaryColor, accentColor);
  const rawAccent = normalizeHexColor(accentColor, DEFAULT_ACCENT);

  const heroBg = mixHex(YAPI_CONCRETE_BG, base.primary, 0.03);
  const primaryInk = ensureContrastAgainst(base.primary, YAPI_STONE_BG, 6.5);
  const accent = ensureContrastAgainst(rawAccent, YAPI_STONE_BG, 3.3);

  // Preserve bright/light brand colors (e.g. industrial yellow) as bold CTA fills with crisp
  // dark text and a dark steel border; fall back to deep ink only for near-white colors.
  const primaryLum = getRelativeLuminance(base.primary);
  const ctaBg = primaryLum > 0.92 ? primaryInk : base.primary;
  const ctaFg = getReadableForeground(ctaBg);
  const ctaBorder = getContrastRatio(ctaBg, heroBg) >= 3.2 ? ctaBg : STEEL_DARK;
  const secondaryBorder = mixHex(STEEL_DARK, DEMO_TEXT_WHITE, 0.45);

  const topBar = getContrastRatio(base.primary, DEMO_TEXT_WHITE) >= 1.5 ? base.primary : primaryInk;

  const footer = ensureContrastAgainst(mixHex(base.primary, STEEL_DARK, 0.45), DEMO_TEXT_WHITE, 10);
  const footerAccent = ensureContrastAgainst(rawAccent, footer, 4.6);

  let footerCtaBg: string;
  if (getContrastRatio(base.primary, footer) >= 3.2) {
    footerCtaBg = base.primary;
  } else if (getContrastRatio(rawAccent, footer) >= 3.2) {
    footerCtaBg = rawAccent;
  } else {
    footerCtaBg = DEMO_TEXT_WHITE;
  }
  const footerCtaFg = getReadableForeground(footerCtaBg);

  const surveyBg = STEEL_DARK;
  const surveyFg = DEMO_TEXT_WHITE;
  const surveyDot = ensureContrastAgainst(rawAccent, surveyBg, 4.6);

  return {
    primary: base.primary,
    primaryFg: base.primaryFg,
    primaryInk,
    accent,
    footer,
    footerAccent,
    concreteBg: YAPI_CONCRETE_BG,
    stoneBg: YAPI_STONE_BG,
    heroBg,
    topBar,
    ctaBg,
    ctaFg,
    ctaBorder,
    secondaryBorder,
    footerCtaBg,
    footerCtaFg,
    surveyBg,
    surveyFg,
    surveyDot,
  };
}

export function buildYapiCssVars(primary: string, accent: string): React.CSSProperties {
  const tokens = buildYapiThemeTokens(primary, accent);
  return {
    "--demo-paper": tokens.concreteBg,
    "--demo-primary": tokens.primary,
    "--demo-primary-fg": tokens.primaryFg,
    "--demo-ink": tokens.primaryInk,
    "--demo-accent": tokens.accent,
    "--demo-footer": tokens.footer,
    "--demo-footer-accent": tokens.footerAccent,
    "--ym-stone": tokens.stoneBg,
    "--ym-hero-bg": tokens.heroBg,
    "--ym-top-bar": tokens.topBar,
    "--ym-cta-bg": tokens.ctaBg,
    "--ym-cta-fg": tokens.ctaFg,
    "--ym-cta-border": tokens.ctaBorder,
    "--ym-secondary-border": tokens.secondaryBorder,
    "--ym-footer-cta-bg": tokens.footerCtaBg,
    "--ym-footer-cta-fg": tokens.footerCtaFg,
    "--ym-survey-bg": tokens.surveyBg,
    "--ym-survey-fg": tokens.surveyFg,
    "--ym-survey-dot": tokens.surveyDot,
  } as React.CSSProperties;
}
