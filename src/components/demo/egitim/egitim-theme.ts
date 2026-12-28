import type React from "react";
import {
  DEMO_TEXT_DARK,
  DEMO_TEXT_WHITE,
  ensureContrastAgainst,
  getContrastRatio,
  getReadableForeground,
  getRelativeLuminance,
  mixHex,
  normalizeHexColor,
} from "@/lib/demo-theme";

export const EGITIM_BOARD_BG = "#F4F1EA";
export const EGITIM_INK_NEUTRAL = "#171A1F";
const DEFAULT_PRIMARY = "#1E4D40";
const DEFAULT_ACCENT = "#D97706";

export interface EgitimThemeTokens {
  boardBg: string;
  inkNeutral: string;
  primaryInk: string;
  accentInk: string;
  /** Rich/solid primary block for poster mode and focal timetable tiles */
  tileStrongBg: string;
  tileStrongFg: "#FFFFFF" | "#0B0E14" | "#000000";
  tileStrongBorder: string;
  /** Soft flat primary tint block */
  tilePrimarySoftBg: string;
  tilePrimarySoftFg: string;
  tilePrimarySoftBorder: string;
  /** Soft flat accent tint block */
  tileAccentSoftBg: string;
  tileAccentSoftFg: string;
  tileAccentSoftBorder: string;
  /** Crisp white timetable block */
  tileWhiteBg: string;
  tileWhiteBorder: string;
  /** Distinct flat brand bar / marker colour */
  accentBar: string;
  primaryBar: string;
  /** Wide trial lesson band */
  trialBandBg: string;
  trialBandFg: "#FFFFFF" | "#0B0E14" | "#000000";
  trialBtnBg: string;
  trialBtnFg: "#FFFFFF" | "#0B0E14" | "#000000";
  trialBtnBorder: string;
  trialSecondaryBorder: string;
  tileStrongDivider: string;
  /** Primary & secondary action buttons on light surfaces */
  ctaBg: string;
  ctaFg: "#FFFFFF" | "#0B0E14" | "#000000";
  ctaBorder: string;
  secondaryBorder: string;
  /** Light warm Place & Contact block fill (never a dark footer) */
  contactSurfaceBg: string;
}

/**
 * Derives a flat-colour timetable palette from any primary/accent hex pair.
 * Guarantees WCAG AA (>= 4.5:1) foreground contrast on every flat colour block,
 * including very light pastel primaries (#FEF08A, #FFFFFF) and near-black primaries (#0A0A0A).
 */
export function buildEgitimThemeTokens(
  primaryColor: string,
  accentColor: string
): EgitimThemeTokens {
  const rawPrimary = normalizeHexColor(primaryColor, DEFAULT_PRIMARY);
  const rawAccent = normalizeHexColor(accentColor, DEFAULT_ACCENT);
  const primaryLum = getRelativeLuminance(rawPrimary);
  const accentLum = getRelativeLuminance(rawAccent);

  // Soft flat timetable cell fills tinted from brand colours
  const tilePrimarySoftBg =
    primaryLum > 0.72
      ? mixHex(EGITIM_BOARD_BG, rawPrimary, 0.48)
      : mixHex(DEMO_TEXT_WHITE, rawPrimary, 0.12);

  const tileAccentSoftBg =
    accentLum > 0.72
      ? mixHex(EGITIM_BOARD_BG, rawAccent, 0.48)
      : mixHex(DEMO_TEXT_WHITE, rawAccent, 0.14);

  // Find darkest light surface so primaryInk is readable on every light timetable cell
  const lightSurfaces = [EGITIM_BOARD_BG, DEMO_TEXT_WHITE, tilePrimarySoftBg, tileAccentSoftBg];
  const darkestLightSurface = lightSurfaces.reduce((darkest, candidate) =>
    getRelativeLuminance(candidate) < getRelativeLuminance(darkest) ? candidate : darkest
  );

  const primaryInk = ensureContrastAgainst(rawPrimary, darkestLightSurface, 6.2);
  const accentInk = ensureContrastAgainst(rawAccent, darkestLightSurface, 4.8);

  // Solid focal timetable block (used in 1-course poster, mosaic anchor tiles, and trial band)
  // Keep vivid light brand hues (like sunny yellow) intact with dark ink; avoid near-white washout.
  const tileStrongBg =
    primaryLum > 0.88
      ? mixHex(rawPrimary, primaryInk, 0.22)
      : primaryLum <= 0.35
        ? ensureContrastAgainst(rawPrimary, DEMO_TEXT_WHITE, 5.2)
        : rawPrimary;
  const tileStrongFg = getReadableForeground(tileStrongBg);
  const tileStrongBorder =
    getContrastRatio(tileStrongBg, EGITIM_BOARD_BG) >= 2.2
      ? tileStrongBg
      : mixHex(primaryInk, DEMO_TEXT_WHITE, 0.55);

  const tilePrimarySoftFg = ensureContrastAgainst(primaryInk, tilePrimarySoftBg, 6.2);
  const tileAccentSoftFg = ensureContrastAgainst(EGITIM_INK_NEUTRAL, tileAccentSoftBg, 7.0);

  const tilePrimarySoftBorder = mixHex(primaryInk, tilePrimarySoftBg, 0.78);
  const tileAccentSoftBorder = mixHex(accentInk, tileAccentSoftBg, 0.76);
  const tileWhiteBorder = "#DCD7CC";

  const primaryBar = ensureContrastAgainst(rawPrimary, DEMO_TEXT_WHITE, 3.6);
  const accentBar = ensureContrastAgainst(rawAccent, DEMO_TEXT_WHITE, 3.1);

  // Wide trial band: rich solid brand colour (distinct from the soft cells)
  const trialBandBg =
    primaryLum > 0.88
      ? primaryInk
      : primaryLum > 0.42
        ? rawPrimary
        : ensureContrastAgainst(rawPrimary, DEMO_TEXT_WHITE, 6.5);
  const trialBandFg = getReadableForeground(trialBandBg);

  // Button sitting inside the trial band: high contrast against both trialBandBg and its own text
  let trialBtnBg: string;
  if (trialBandFg === DEMO_TEXT_WHITE) {
    // Dark trial band -> bright crisp button (brand accent if readable, else white)
    const brightAccent = accentLum > 0.45 ? rawAccent : DEMO_TEXT_WHITE;
    trialBtnBg =
      getContrastRatio(brightAccent, trialBandBg) >= 3.2 &&
      getContrastRatio(brightAccent, getReadableForeground(brightAccent)) >= 4.5
        ? brightAccent
        : DEMO_TEXT_WHITE;
  } else {
    // Light vivid trial band (e.g. #FEF08A) -> deep dark ink button
    trialBtnBg = DEMO_TEXT_DARK;
  }
  const trialBtnFg = getReadableForeground(trialBtnBg);
  const trialBtnBorder = getContrastRatio(trialBtnBg, trialBandBg) >= 3 ? trialBtnBg : trialBandFg;
  const trialSecondaryBorder = mixHex(trialBandFg, trialBandBg, 0.55);
  const tileStrongDivider = mixHex(tileStrongFg, tileStrongBg, 0.72);

  // Main CTA button on light surfaces (header, hero, contact, mobile dock)
  const ctaBg =
    primaryLum > 0.88
      ? primaryInk
      : primaryLum <= 0.35
        ? ensureContrastAgainst(rawPrimary, DEMO_TEXT_WHITE, 4.8)
        : rawPrimary;
  const ctaFg = getReadableForeground(ctaBg);
  const ctaBorder = getContrastRatio(ctaBg, EGITIM_BOARD_BG) >= 3 ? ctaBg : primaryInk;
  const secondaryBorder = mixHex(primaryInk, DEMO_TEXT_WHITE, 0.58);

  const contactSurfaceBg = mixHex(EGITIM_BOARD_BG, rawPrimary, 0.06);

  return {
    boardBg: EGITIM_BOARD_BG,
    inkNeutral: EGITIM_INK_NEUTRAL,
    primaryInk,
    accentInk,
    tileStrongBg,
    tileStrongFg,
    tileStrongBorder,
    tilePrimarySoftBg,
    tilePrimarySoftFg,
    tilePrimarySoftBorder,
    tileAccentSoftBg,
    tileAccentSoftFg,
    tileAccentSoftBorder,
    tileWhiteBg: DEMO_TEXT_WHITE,
    tileWhiteBorder,
    accentBar,
    primaryBar,
    trialBandBg,
    trialBandFg,
    trialBtnBg,
    trialBtnFg,
    trialBtnBorder,
    trialSecondaryBorder,
    tileStrongDivider,
    ctaBg,
    ctaFg,
    ctaBorder,
    secondaryBorder,
    contactSurfaceBg,
  };
}

export function buildEgitimCssVars(primary: string, accent: string): React.CSSProperties {
  const t = buildEgitimThemeTokens(primary, accent);
  return {
    "--demo-paper": t.boardBg,
    "--demo-primary": t.ctaBg,
    "--demo-primary-fg": t.ctaFg,
    "--demo-ink": t.primaryInk,
    "--demo-accent": t.accentInk,
    "--eg-board": t.boardBg,
    "--eg-ink-neutral": t.inkNeutral,
    "--eg-primary-ink": t.primaryInk,
    "--eg-accent-ink": t.accentInk,
    "--eg-tile-strong-bg": t.tileStrongBg,
    "--eg-tile-strong-fg": t.tileStrongFg,
    "--eg-tile-strong-border": t.tileStrongBorder,
    "--eg-tile-primary-soft-bg": t.tilePrimarySoftBg,
    "--eg-tile-primary-soft-fg": t.tilePrimarySoftFg,
    "--eg-tile-primary-soft-border": t.tilePrimarySoftBorder,
    "--eg-tile-accent-soft-bg": t.tileAccentSoftBg,
    "--eg-tile-accent-soft-fg": t.tileAccentSoftFg,
    "--eg-tile-accent-soft-border": t.tileAccentSoftBorder,
    "--eg-tile-white-bg": t.tileWhiteBg,
    "--eg-tile-white-border": t.tileWhiteBorder,
    "--eg-primary-bar": t.primaryBar,
    "--eg-accent-bar": t.accentBar,
    "--eg-trial-bg": t.trialBandBg,
    "--eg-trial-fg": t.trialBandFg,
    "--eg-trial-btn-bg": t.trialBtnBg,
    "--eg-trial-btn-fg": t.trialBtnFg,
    "--eg-trial-btn-border": t.trialBtnBorder,
    "--eg-trial-secondary-border": t.trialSecondaryBorder,
    "--eg-tile-strong-divider": t.tileStrongDivider,
    "--eg-cta-bg": t.ctaBg,
    "--eg-cta-fg": t.ctaFg,
    "--eg-cta-border": t.ctaBorder,
    "--eg-secondary-border": t.secondaryBorder,
    "--eg-contact-surface": t.contactSurfaceBg,
  } as React.CSSProperties;
}
