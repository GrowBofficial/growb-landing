import type React from "react";
import { HEX_COLOR_REGEX } from "@/lib/growb-demo-types";

export interface RgbColor {
  r: number;
  g: number;
  b: number;
}

const DEFAULT_PRIMARY = "#0F766E";
const DEFAULT_ACCENT = "#D97706";

export const DEMO_SURFACE_WHITE = "#FFFFFF";
export const DEMO_SURFACE_STONE = "#F6F4EF";
export const DEMO_SURFACE_INK = "#10141A";
export const DEMO_TEXT_DARK = "#0B0E14";
export const DEMO_TEXT_WHITE = "#FFFFFF";

export function normalizeHexColor(hex: string, fallback: string): string {
  const trimmed = hex.trim();
  return HEX_COLOR_REGEX.test(trimmed) ? trimmed.toUpperCase() : fallback;
}

export function hexToRgb(hex: string): RgbColor {
  const valid = normalizeHexColor(hex, DEMO_SURFACE_INK);
  return {
    r: parseInt(valid.slice(1, 3), 16),
    g: parseInt(valid.slice(3, 5), 16),
    b: parseInt(valid.slice(5, 7), 16),
  };
}

export function rgbToHex({ r, g, b }: RgbColor): string {
  const clamp = (n: number) => Math.max(0, Math.min(255, Math.round(n)));
  return `#${[clamp(r), clamp(g), clamp(b)]
    .map((v) => v.toString(16).padStart(2, "0"))
    .join("")
    .toUpperCase()}`;
}

export function mixHex(hexA: string, hexB: string, ratioB: number): string {
  const t = Math.max(0, Math.min(1, ratioB));
  const a = hexToRgb(hexA);
  const b = hexToRgb(hexB);
  return rgbToHex({
    r: a.r + (b.r - a.r) * t,
    g: a.g + (b.g - a.g) * t,
    b: a.b + (b.b - a.b) * t,
  });
}

export function getRelativeLuminance(hex: string): number {
  const { r, g, b } = hexToRgb(hex);
  const toLinear = (channel: number) => {
    const s = channel / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);
}

export function getContrastRatio(hexA: string, hexB: string): number {
  const lumA = getRelativeLuminance(hexA);
  const lumB = getRelativeLuminance(hexB);
  const lighter = Math.max(lumA, lumB);
  const darker = Math.min(lumA, lumB);
  return (lighter + 0.05) / (darker + 0.05);
}

/**
 * Picks a guaranteed WCAG AA (>= 4.5:1) readable foreground color for any #RRGGBB fill.
 */
export function getReadableForeground(bgHex: string): "#FFFFFF" | "#0B0E14" | "#000000" {
  const whiteContrast = getContrastRatio(bgHex, DEMO_TEXT_WHITE);
  const darkContrast = getContrastRatio(bgHex, DEMO_TEXT_DARK);

  if (whiteContrast >= darkContrast) {
    if (whiteContrast >= 4.5) return "#FFFFFF";
  } else if (darkContrast >= 4.5) {
    return "#0B0E14";
  }

  return getContrastRatio(bgHex, "#000000") >= whiteContrast ? "#000000" : "#FFFFFF";
}

/**
 * Adjusts a brand color toward a dark or light target only as much as needed
 * so that it reaches at least `minRatio` WCAG contrast against `againstBgHex`.
 */
export function ensureContrastAgainst(
  colorHex: string,
  againstBgHex: string,
  minRatio = 4.8
): string {
  const safeColor = normalizeHexColor(colorHex, DEFAULT_PRIMARY);
  if (getContrastRatio(safeColor, againstBgHex) >= minRatio) {
    return safeColor;
  }

  const bgIsLight = getRelativeLuminance(againstBgHex) > 0.4;
  const target = bgIsLight ? "#0B0E14" : "#FFFFFF";

  let low = 0;
  let high = 1;
  let best = target;

  for (let i = 0; i < 14; i++) {
    const mid = (low + high) / 2;
    const candidate = mixHex(safeColor, target, mid);
    if (getContrastRatio(candidate, againstBgHex) >= minRatio) {
      best = candidate;
      high = mid;
    } else {
      low = mid;
    }
  }

  return best;
}

export function hexToRgba(hex: string, alpha: number): string {
  const { r, g, b } = hexToRgb(hex);
  const clamped = Math.max(0, Math.min(1, alpha));
  return `rgba(${r}, ${g}, ${b}, ${clamped})`;
}

export interface DemoThemeTokens {
  primary: string;
  primaryFg: string;
  accent: string;
  accentFg: string;
  primaryInkOnLight: string;
  accentInkOnLight: string;
  primaryOnDark: string;
  accentOnDark: string;
  heroSurface: string;
  featuredSurface: string;
  ctaOnDarkBg: string;
  ctaOnDarkFg: string;
  ctaOnLightBg: string;
  ctaOnLightFg: string;
  ctaOnLightBorder: string;
  primarySoftBg: string;
  primarySoftBorder: string;
  accentSoftBg: string;
  accentSoftBorder: string;
  heroGlowPrimary: string;
  heroGlowAccent: string;
}

export function buildDemoThemeTokens(
  rawPrimaryColor: string,
  rawAccentColor: string
): DemoThemeTokens {
  const primary = normalizeHexColor(rawPrimaryColor, DEFAULT_PRIMARY);
  const accent = normalizeHexColor(rawAccentColor, DEFAULT_ACCENT);

  const primaryFg = getReadableForeground(primary);
  const accentFg = getReadableForeground(accent);

  // Tinted deep obsidian surfaces that keep >= 11:1 contrast for white copy
  let heroSurface = mixHex(DEMO_SURFACE_INK, primary, 0.16);
  if (getRelativeLuminance(heroSurface) > 0.045) {
    heroSurface = mixHex(DEMO_SURFACE_INK, primary, 0.07);
  }

  let featuredSurface = mixHex("#141922", primary, 0.28);
  if (getRelativeLuminance(featuredSurface) > 0.075) {
    featuredSurface = mixHex("#141922", primary, 0.12);
  }

  // Brand hues guaranteed readable on stone (#F6F4EF) and white (#FFFFFF)
  const primaryInkOnLight = ensureContrastAgainst(primary, DEMO_SURFACE_STONE, 5.0);
  const accentInkOnLight = ensureContrastAgainst(accent, DEMO_SURFACE_STONE, 4.8);

  // Brand hues guaranteed readable on deep dark surfaces
  const primaryOnDark = ensureContrastAgainst(primary, heroSurface, 5.2);
  const accentOnDark = ensureContrastAgainst(accent, heroSurface, 5.2);

  // Primary CTA on dark hero/footer: vibrant and unmistakable even for very dark brand colors
  let ctaOnDarkBg = accent;
  if (getContrastRatio(accent, heroSurface) < 3.4) {
    if (getContrastRatio(primary, heroSurface) >= 3.4) {
      ctaOnDarkBg = primary;
    } else {
      ctaOnDarkBg = ensureContrastAgainst(accent, heroSurface, 4.8);
    }
  }
  const ctaOnDarkFg = getReadableForeground(ctaOnDarkBg);

  // Primary CTA on light surfaces: keeps brand fill, adds subtle border if fill is near-white
  const ctaOnLightBg = primary;
  const ctaOnLightFg = primaryFg;
  const ctaOnLightBorder =
    getContrastRatio(primary, DEMO_SURFACE_WHITE) < 1.6 ? "rgba(16, 20, 26, 0.24)" : "transparent";

  return {
    primary,
    primaryFg,
    accent,
    accentFg,
    primaryInkOnLight,
    accentInkOnLight,
    primaryOnDark,
    accentOnDark,
    heroSurface,
    featuredSurface,
    ctaOnDarkBg,
    ctaOnDarkFg,
    ctaOnLightBg,
    ctaOnLightFg,
    ctaOnLightBorder,
    primarySoftBg: hexToRgba(primaryInkOnLight, 0.09),
    primarySoftBorder: hexToRgba(primaryInkOnLight, 0.22),
    accentSoftBg: hexToRgba(accentInkOnLight, 0.11),
    accentSoftBorder: hexToRgba(accentInkOnLight, 0.24),
    heroGlowPrimary: hexToRgba(primaryOnDark, 0.26),
    heroGlowAccent: hexToRgba(accentOnDark, 0.18),
  };
}

export function buildDemoThemeCssVars(
  primaryColor: string,
  accentColor: string
): React.CSSProperties {
  const t = buildDemoThemeTokens(primaryColor, accentColor);
  return {
    "--demo-primary": t.primary,
    "--demo-primary-fg": t.primaryFg,
    "--demo-accent": t.accent,
    "--demo-accent-fg": t.accentFg,
    "--demo-primary-ink": t.primaryInkOnLight,
    "--demo-accent-ink": t.accentInkOnLight,
    "--demo-primary-on-dark": t.primaryOnDark,
    "--demo-accent-on-dark": t.accentOnDark,
    "--demo-hero-bg": t.heroSurface,
    "--demo-featured-bg": t.featuredSurface,
    "--demo-cta-dark-bg": t.ctaOnDarkBg,
    "--demo-cta-dark-fg": t.ctaOnDarkFg,
    "--demo-cta-light-bg": t.ctaOnLightBg,
    "--demo-cta-light-fg": t.ctaOnLightFg,
    "--demo-cta-light-border": t.ctaOnLightBorder,
    "--demo-primary-soft": t.primarySoftBg,
    "--demo-primary-soft-border": t.primarySoftBorder,
    "--demo-accent-soft": t.accentSoftBg,
    "--demo-accent-soft-border": t.accentSoftBorder,
    "--demo-glow-primary": t.heroGlowPrimary,
    "--demo-glow-accent": t.heroGlowAccent,
  } as React.CSSProperties;
}
