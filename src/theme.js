// =============================================================
// Design tokens — Supergreen brand
// Pixel-extracted from Supergreen's official Jan 2026 nutritional PDF
// =============================================================

export const palette = {
  // Hero brand triad
  darkGreen:  '#003820',   // headers, sticky bar, primary structure
  paleGreen:  '#DDE5CC',   // app background
  gold:       '#F2BC1A',   // accent, calorie totals, success

  // Brand supports (all green-derived)
  midGreen:   '#386850',   // secondary text & icons
  lightSage:  '#EBEFDC',   // default card surface
  deepSage:   '#BCC8A6',   // borders, dividers, inactive
  paleOnDark: '#C8D4B8',   // text on dark green

  // Neutrals
  white:      '#FFFFFF',
  darkText:   '#1A2818',

  // Indicator — terracotta complements green without clashing
  extra:      '#D85F3D',
  extraSoft:  '#E88468',
};

// Macro identity: each macro has a colour + label, with on-light and on-dark variants
export const MACROS = {
  carbs:   { label: 'Carbs',   onLight: '#C89010', onDark: '#F2BC1A', dot: '#F2BC1A' },
  fat:     { label: 'Fat',     onLight: '#5A6B45', onDark: '#B8C49E', dot: '#7A8B60' },
  protein: { label: 'Protein', onLight: '#003820', onDark: '#9CC4A8', dot: '#386850' },
};

export const FONT_SERIF = "'Libre Baskerville', serif";
export const FONT_SANS  = "'DM Sans', sans-serif";

// =============================================================
// Semantic layer — components read from tokens, never from palette directly
// =============================================================
export const tokens = {
  // surfaces
  bgPage: palette.paleGreen,          // #DDE5CC
  bgCard: palette.lightSage,          // #EBEFDC  quiet card
  bgCardSelected: palette.white,
  bgHeader: palette.darkGreen,
  // text on light
  textStrong: palette.darkText,       // #1A2818
  textWeak: palette.midGreen,         // #386850  (5.49:1 on lightSage, 4.95:1 on paleGreen)
  textBrand: palette.darkGreen,
  // text on dark
  onDarkStrong: palette.white,
  onDarkWeak: palette.paleOnDark,     // #C8D4B8
  // strokes
  strokeStrong: palette.darkGreen,
  strokeWeak: 'rgba(0,56,32,0.14)',   // hairline on sage, decorative
  // interactive
  accent: palette.gold,
  accentText: palette.darkGreen,      // text on gold
  // status
  extra: palette.extra,
  extraText: '#A8421F',         // terracotta as TEXT on light: 4.66:1 on paleGreen, 5.17:1 on lightSage
  extraOnDark: palette.extraSoft,     // #D85F3D is only 3.8:1 on darkGreen; soft variant is 5.6:1
  // depth (light from above, tinted with darkGreen)
  shadowRaised: '0 1px 2px rgba(0,56,32,0.10), 0 2px 6px rgba(0,56,32,0.06)',
  shadowOverlay: '0 -4px 24px rgba(0,56,32,0.18)',
  // shape — three radii only
  radiusS: 8, radiusM: 12, radiusL: 16,   // px; 8 = pills/chips/buttons, 12 = cards, 16 = sheet/aside
  // spacing — 8pt scale, 4 allowed only inside dense card internals
  space: { xs: 8, s: 16, m: 24, l: 32, xl: 48 },
  // motion
  easeOut: 'cubic-bezier(0.23, 1, 0.32, 1)',
  easeInOut: 'cubic-bezier(0.77, 0, 0.175, 1)',
  // breakpoints
  bpWide: 900,
  contentMax: 1200, listMax: 720, asideW: 360,
  // wide layout: header and list share this inner gutter so their content
  // starts on the same left edge. Shrinks at 1024 so the list keeps side air.
  gutterWide: 'clamp(24px, 4vw, 48px)',
  // hairline that separates the header's dark green from the sidebar's
  strokeOnDark: 'rgba(255,255,255,0.08)',
};
