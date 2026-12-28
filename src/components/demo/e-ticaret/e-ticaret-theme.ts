import type React from "react";
import {
  DEMO_TEXT_DARK,
  DEMO_TEXT_WHITE,
  ensureContrastAgainst,
  getContrastRatio,
  getRelativeLuminance,
  mixHex,
  normalizeHexColor,
} from "@/lib/demo-theme";

export const ETICARET_GROUND_BG = "#FFFFFF";
export const ETICARET_INK = "#111111";

const DEFAULT_PRIMARY = "#1B4332";
const DEFAULT_ACCENT = "#D97706";

export interface ETicaretThemeTokens {
  ground: string;
  ink: string;
  brand: string;
  brandFg: "#FFFFFF" | "#0B0E14" | "#000000";
  brandFgMuted: string;
  brandBorder: string;
  brandInk: string;
  ctaBg: string;
  ctaFg: "#FFFFFF" | "#0B0E14" | "#000000";
  ctaBorder: string;
  tagTint: string;
  tagAccentTint: string;
  accentDot: string;
  accentOnBrand: string;
  isLightBrand: boolean;
}

function pickReadableFg(bgHex: string): "#FFFFFF" | "#0B0E14" | "#000000" {
  const whiteContrast = getContrastRatio(bgHex, DEMO_TEXT_WHITE);
  const darkContrast = getContrastRatio(bgHex, DEMO_TEXT_DARK);
  if (whiteContrast >= darkContrast) {
    return whiteContrast >= 4.5 ? "#FFFFFF" : "#000000";
  }
  return darkContrast >= 4.5 ? "#0B0E14" : "#000000";
}

export function buildETicaretThemeTokens(
  primaryColor: string,
  accentColor: string
): ETicaretThemeTokens {
  const brand = normalizeHexColor(primaryColor, DEFAULT_PRIMARY);
  const accent = normalizeHexColor(accentColor, DEFAULT_ACCENT);

  const brandLum = getRelativeLuminance(brand);
  const isLightBrand = brandLum > 0.42;
  const brandFg = pickReadableFg(brand);
  const brandFgMuted =
    brandFg === "#FFFFFF" ? "rgba(255, 255, 255, 0.84)" : "rgba(11, 14, 20, 0.78)";
  const brandBorder =
    brandFg === "#FFFFFF" ? "rgba(255, 255, 255, 0.28)" : "rgba(17, 17, 17, 0.24)";

  // Brand ink guaranteed readable on pure white ground
  const brandInk = ensureContrastAgainst(brand, ETICARET_GROUND_BG, 5.2);

  // Primary CTA preserves the shop's authentic brand color with crisp contrast & dark outline when light
  const ctaBg = brand;
  const ctaFg = brandFg;
  const ctaBorder = isLightBrand ? ETICARET_INK : brand;

  // Calm label tints on white ground: visibly distinct while preserving >= 10:1 contrast with #111111
  const tagTintRatio = brandLum > 0.75 ? 0.34 : brandLum > 0.45 ? 0.2 : 0.08;
  const tagTint = mixHex(ETICARET_GROUND_BG, brand, tagTintRatio);

  const accentLum = getRelativeLuminance(accent);
  const accentTintRatio = accentLum > 0.75 ? 0.32 : accentLum > 0.45 ? 0.18 : 0.09;
  const tagAccentTint = mixHex(ETICARET_GROUND_BG, accent, accentTintRatio);

  const accentDot = ensureContrastAgainst(accent, ETICARET_GROUND_BG, 3.2);
  const accentOnBrand = ensureContrastAgainst(accent, brand, 3.2);

  return {
    ground: ETICARET_GROUND_BG,
    ink: ETICARET_INK,
    brand,
    brandFg,
    brandFgMuted,
    brandBorder,
    brandInk,
    ctaBg,
    ctaFg,
    ctaBorder,
    tagTint,
    tagAccentTint,
    accentDot,
    accentOnBrand,
    isLightBrand,
  };
}

export function buildETicaretCssVars(
  primaryColor: string,
  accentColor: string
): React.CSSProperties {
  const tokens = buildETicaretThemeTokens(primaryColor, accentColor);
  return {
    "--demo-paper": ETICARET_GROUND_BG,
    "--demo-primary": tokens.ctaBg,
    "--demo-primary-fg": tokens.ctaFg,
    "--demo-ink": tokens.brandInk,
    "--demo-accent": tokens.accentDot,
    "--et-ground": tokens.ground,
    "--et-ink": tokens.ink,
    "--et-brand": tokens.brand,
    "--et-brand-fg": tokens.brandFg,
    "--et-brand-fg-muted": tokens.brandFgMuted,
    "--et-brand-border": tokens.brandBorder,
    "--et-brand-ink": tokens.brandInk,
    "--et-cta-bg": tokens.ctaBg,
    "--et-cta-fg": tokens.ctaFg,
    "--et-cta-border": tokens.ctaBorder,
    "--et-tag-tint": tokens.tagTint,
    "--et-tag-accent-tint": tokens.tagAccentTint,
    "--et-accent-dot": tokens.accentDot,
    "--et-accent-on-brand": tokens.accentOnBrand,
  } as React.CSSProperties;
}
