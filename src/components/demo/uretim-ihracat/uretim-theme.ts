import type React from "react";
import {
  ensureContrastAgainst,
  getContrastRatio,
  getReadableForeground,
  getRelativeLuminance,
  mixHex,
  normalizeHexColor,
} from "@/lib/demo-theme";

export const URETIM_GROUND_BG = "#F1F3F5";
export const URETIM_SHEET_BG = "#FFFFFF";
export const URETIM_TINT_BG = "#E7EBF0";
export const URETIM_INK = "#111519";
export const URETIM_MUTED = "#4A5563";
export const URETIM_RULE = "#CBD2DA";

const DEFAULT_PRIMARY = "#1E3A5F";
const DEFAULT_ACCENT = "#0F766E";

export interface UretimThemeTokens {
  primary: string;
  accent: string;
  ctaBg: string;
  ctaFg: "#FFFFFF" | "#0B0E14" | "#000000";
  ctaBorder: string;
  signalBar: string;
  signalInk: string;
  accentSignal: string;
  colophonBg: string;
  colophonAccent: string;
}

/**
 * Ensures a CTA button background reaches at least 5:1 contrast with its
 * chosen foreground text color, even for mid-tone or very light brand colors.
 */
function resolveCtaColors(brandHex: string): {
  bg: string;
  fg: "#FFFFFF" | "#0B0E14" | "#000000";
  border: string;
} {
  const fg = getReadableForeground(brandHex);
  const ratio = getContrastRatio(brandHex, fg);
  const isLight = getRelativeLuminance(brandHex) > 0.45;

  if (ratio >= 5.0) {
    return {
      bg: brandHex,
      fg,
      border: isLight ? URETIM_INK : brandHex,
    };
  }

  // Adjust slightly darker toward near-black so white text hits >= 5.2:1 cleanly.
  const darkened = ensureContrastAgainst(brandHex, "#FFFFFF", 5.2);
  return {
    bg: darkened,
    fg: "#FFFFFF",
    border: darkened,
  };
}

export function buildUretimThemeTokens(
  primaryColor: string,
  accentColor: string
): UretimThemeTokens {
  const primary = normalizeHexColor(primaryColor, DEFAULT_PRIMARY);
  const accent = normalizeHexColor(accentColor, DEFAULT_ACCENT);
  const cta = resolveCtaColors(primary);

  const signalBar = ensureContrastAgainst(primary, URETIM_SHEET_BG, 3.2);
  const signalInk = ensureContrastAgainst(primary, URETIM_GROUND_BG, 5.2);
  const accentSignal = ensureContrastAgainst(accent, URETIM_SHEET_BG, 3.2);
  const colophonBg = mixHex(URETIM_INK, primary, 0.08);
  const colophonAccent = ensureContrastAgainst(accent, colophonBg, 4.5);

  return {
    primary,
    accent,
    ctaBg: cta.bg,
    ctaFg: cta.fg,
    ctaBorder: cta.border,
    signalBar,
    signalInk,
    accentSignal,
    colophonBg,
    colophonAccent,
  };
}

export function buildUretimCssVars(primaryColor: string, accentColor: string): React.CSSProperties {
  const tokens = buildUretimThemeTokens(primaryColor, accentColor);
  return {
    "--ui-ground": URETIM_GROUND_BG,
    "--ui-sheet": URETIM_SHEET_BG,
    "--ui-tint": URETIM_TINT_BG,
    "--ui-ink": URETIM_INK,
    "--ui-muted": URETIM_MUTED,
    "--ui-rule": URETIM_RULE,
    "--ui-cta-bg": tokens.ctaBg,
    "--ui-cta-fg": tokens.ctaFg,
    "--ui-cta-border": tokens.ctaBorder,
    "--ui-signal": tokens.signalBar,
    "--ui-signal-ink": tokens.signalInk,
    "--ui-accent": tokens.accentSignal,
    "--ui-colophon-bg": tokens.colophonBg,
    "--ui-colophon-accent": tokens.colophonAccent,
    "--demo-ink": tokens.signalInk,
    "--demo-primary": tokens.ctaBg,
    "--demo-primary-fg": tokens.ctaFg,
    "--demo-accent": tokens.accentSignal,
  } as React.CSSProperties;
}
