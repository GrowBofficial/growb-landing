import type React from "react";
import { HEX_COLOR_REGEX } from "@/lib/growb-demo-types";

export interface RgbColor {
  r: number;
  g: number;
  b: number;
}

const DEFAULT_PRIMARY = "#0F766E";
const DEFAULT_ACCENT = "#D97706";

export const DEMO_SURFACE_STONE = "#FAF8F2";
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

export function buildDemoThemeTokens(primaryColor: string, accentColor: string) {
  const primary = normalizeHexColor(primaryColor, DEFAULT_PRIMARY);
  const accent = normalizeHexColor(accentColor, DEFAULT_ACCENT);
  const footer = ensureContrastAgainst(primary, DEMO_TEXT_WHITE, 8);
  return {
    primary,
    primaryFg: getReadableForeground(primary),
    primaryInk: ensureContrastAgainst(primary, DEMO_SURFACE_STONE, 6),
    accent: ensureContrastAgainst(accent, DEMO_SURFACE_STONE, 3),
    footer,
    footerAccent: ensureContrastAgainst(accent, footer, 3.2),
  };
}

export function buildDemoThemeCssVars(primary: string, accent: string): React.CSSProperties {
  const theme = buildDemoThemeTokens(primary, accent);
  return {
    "--demo-paper": DEMO_SURFACE_STONE,
    "--demo-primary": theme.primary,
    "--demo-primary-fg": theme.primaryFg,
    "--demo-ink": theme.primaryInk,
    "--demo-accent": theme.accent,
    "--demo-footer": theme.footer,
    "--demo-footer-accent": theme.footerAccent,
  } as React.CSSProperties;
}
