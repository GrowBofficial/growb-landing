# E-Ticaret Demo Assets & Font Credits

All assets for the `e_ticaret` demo template are stored locally so no third-party font or image requests occur at runtime (compliant with the strict `font-src 'self' data:` and `img-src 'self'` CSP rules).

## Typeface

- **Bricolage Grotesque** (variable font, `opsz` 12–96, `wght` 200–800)
  - Files: `fonts/bricolage-grotesque-latin.woff2` (77 KB) and `fonts/bricolage-grotesque-latin-ext.woff2` (30 KB)
  - Designer: Mathieu Triay (Atelier Triay)
  - Source: Google Fonts (`https://fonts.google.com/specimen/Bricolage+Grotesque`, v10 variable WOFF2 subsets)
  - Licence: **SIL Open Font License 1.1 (OFL 1.1)** — free for commercial and non-commercial use, modification, and redistribution.
  - Coverage: Full Latin + Latin-Extended including Turkish diacritics (`ğ`, `Ğ`, `ş`, `Ş`, `ı`, `İ`, `ç`, `Ç`, `ö`, `Ö`, `ü`, `Ü`) and Turkish Lira symbol (`₺`, U+20BA).
  - Loaded exclusively on the `e_ticaret` demo template via CSS Module `@font-face` rules.

## General Retail Material Photographs

Both editorial photographs were generated specifically for GrowB Dijital and converted to optimised WebP (`1200×800`) using Sharp. Neither depicts any specific merchandise/product, real store, recognisable person, face, logo, brand mark, barcode, or readable text. Both are placed strictly in the About and Store Info sections — never next to product labels.

- `paketleme-tezgahi.webp` — 3:2 editorial still-life photograph of clean, unbranded retail wrapping supplies on a sunlit pale oak counter: plain kraft paper roll, folded crisp white tissue paper, natural linen twine spool, matte brass shears, empty plain corrugated box, and two blank unprinted cardstock hang-tags with punched eyelet holes. Generated with Nano Banana (`image-generator`) for GrowB Dijital, December 2026. Original artwork owned by GrowB Dijital with full commercial usage rights and zero third-party attribution restrictions. Converted to optimised WebP (1200×800) with Sharp.
- `magaza-tezgahi.webp` — 3:2 architectural retail interior photograph of a calm, sunlit pale natural ash wood boutique counter with a single matte ceramic tray and neatly folded unprinted natural cotton cloth against smooth matte white plaster walls and empty pale timber display ledges. Generated with Nano Banana (`image-generator`) for GrowB Dijital, December 2026. Original artwork owned by GrowB Dijital with full commercial usage rights and zero third-party attribution restrictions. Converted to optimised WebP (1200×800) with Sharp.

## Prompt for paketleme-tezgahi

Photorealistic 35mm editorial still-life photograph (3:2 landscape, Kinfolk / Cereal Magazine style) of clean, unbranded retail gift-wrapping and parcel preparation materials neatly arranged on a sunlit pale natural oak shop counter: a roll of plain natural kraft wrapping paper, neatly folded crisp white tissue paper, a spool of natural linen twine, matte brass shears, a small plain unbranded corrugated shipping box, and two blank unprinted thick cream-white cardstock hang-tags with small round punched holes. Bright crisp morning daylight casting soft clean architectural shadows across a pure white wall behind. Strictly NO products inside boxes, NO food, NO clothing, NO cosmetics, NO people, NO hands, NO faces, NO text, NO numbers, NO logos, NO stamps, NO barcodes, NO watermarks.

## Prompt for magaza-tezgahi

Photorealistic 35mm architectural retail interior photograph (3:2 landscape, Wallpaper* / Monocle style) of a calm, bright, spotless independent boutique shop counter and minimalist empty wall shelving in crisp morning sunlight: a clean pale natural ash wood counter with crisp joinery, smooth matte pure-white architectural plaster walls, empty pale timber display ledges, a single matte ceramic tray and neatly folded unprinted natural cotton cloth resting on the counter. Airy, modern, welcoming, honest craft feel suitable for any independent merchant. Strictly NO merchandise/goods on shelves, NO cash register screens, NO credit card terminals, NO price signs, NO people, NO faces, NO text, NO logos, NO brand marks, NO watermarks.
