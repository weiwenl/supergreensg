# Supergreen Bowl Calculator

It's a vibe coded app with intentions to count my calories when I visit [Supergreen](https://supergreen.sg) stores in Singapore.

The app is a simple calorie and macro calculator for Supergreen bowls. Pick one of the signature bowls or build your own from bases, proteins, hot and cold toppings and dressings, then see live totals as you go. It also surfaces allergens and tracks Supergreen's minimum-order requirements for build-your-own bowls. It is mobile-first for quick checks in-store, but works well on wide screens too.

**Live app:** https://weiwenl.github.io/supergreensg/

This is an unofficial, community project and is not affiliated with Supergreen.

## Screenshots

<p align="center">
  <img src="docs/screenshot-mobile-signature.png" alt="Signature bowls, mobile" width="280" />
  &nbsp;&nbsp;
  <img src="docs/screenshot-mobile-build.png" alt="Build your own, mobile" width="280" />
</p>

<p align="center">
  <img src="docs/screenshot-desktop-build.png" alt="Build your own, desktop" width="100%" />
</p>

## Quick start

Requires Node 18 or later.

```bash
npm install
npm run dev       # http://localhost:5173
```

```bash
npm run build      # production build to dist/
npm run preview    # serve the production build locally
```

## How to use

Open the app before ordering, then use the tabs at the top to choose one of two modes.

**Signature bowls.** Use this when you are ordering one of Supergreen's preset bowls. Tap a bowl to see its calories and macros; tap it again to deselect. Figures for signature bowls exclude base and dressing, per Supergreen's own menu.

**Build your own.** Use this when you are customising a bowl in-store. Add each ingredient with the `+` and `-` steppers under its section. Quantities multiply that item's calories and macros, so adding two servings counts twice.

For a build-your-own bowl, Supergreen's minimum order rules are:

| Requirement | Minimum |
|---|---|
| Bases | 2 |
| Toppings (hot + cold combined) | 4 |
| Protein | 1 |
| Dressing | 1 |

Each section header shows progress against its minimum, for example `1 of 2` while short, `2` once met, or `2 +1 extra` once you have added more than the minimum.

Watch the summary panel as you add items. It shows total kcal, carbs, fat, protein, whether the bowl is complete, and a `Contains:` line listing allergens across every selected item. On phones the summary sits at the bottom of the screen; on wider screens it becomes a sidebar on the right.

In practice: choose the same items you are ordering at Supergreen, check the total calories/macros, then decide whether to keep the bowl as-is or adjust it before paying.

## Deploy to GitHub Pages

The repo ships with `.github/workflows/deploy.yml`, which builds the app and deploys it to GitHub Pages on every push to `master` or `main`. `vite.config.js` sets `base: './'` so the build works whether it's served from `<user>.github.io/<repo>/` or a custom domain root — no per-repo edits needed.

To deploy your own fork: push to `master` or `main`, then enable GitHub Pages for the repo (Settings → Pages → Source: GitHub Actions) if it isn't already.

## Project structure

```
src/
  App.jsx                    composition only — mode state, selectedPreset state, the useBowlBuilder hook
  App.styles.js              shell/layout styles for App.jsx
  theme.js                   `palette` (raw brand colours), `tokens` (semantic roles), `MACROS`, fonts
  data.js                    menu data and MINIMUMS
  hooks/
    useBowlBuilder.js        build-your-own state: quantities, totals, allergens, requirements
  lib/
    nutrition.js             pure helpers: getQty, totalQty, expand, sumTotals, uniqueAllergens
  styles/
    GlobalStyle.js           global CSS
    mixins.js                shared styled-components mixins
  components/
    <Name>/
      index.jsx               component
      <Name>.styles.js         its styled-components
```

Each component lives in its own folder, split into `index.jsx` and `<Name>.styles.js`:

| Component | Purpose |
|---|---|
| `AppHeader` | Brand pill, title, subtitle, and the mode tabs |
| `ModeTabs` | Segmented control switching Signature bowls / Build your own |
| `SignatureBowlList` | Instruction line plus the list of signature bowls |
| `SignatureBowlCard` | One selectable signature bowl card |
| `BowlBuilder` | Requirements line and the five build-your-own sections |
| `BuilderSection` | Sticky section header (name + requirement status) and its item cards |
| `RequirementStatus` | The `1 of 2` / `✓ 2 +1 extra` text shown in section headers |
| `IngredientCard` | One item: name, kcal, macro bar, macro legend, allergens, stepper |
| `QuantityStepper` | The `−`/count/`+` control for one item |
| `MacroBar` | Proportional carbs/fat/protein strip |
| `MacroLegend` | Dot + label + grams row under a macro bar |
| `AllergenTags` | Allergen list for an item or the summary |
| `NutritionSummary` | Totals panel — bottom sheet on mobile, sticky sidebar on wide screens |
| `EmptyState` | Plain-text placeholder for an empty selection |

## Colour palette

The palette lives in `src/theme.js` as the `palette` object, with semantic `tokens` layered on top so components never reference raw palette names. It was pixel-extracted from Supergreen's own January 2026 nutritional PDF.

| Role | Hex | Where used |
|---|---|---|
| Dark green | `#003820` | Header, summary sheet/sidebar, selected borders, filled buttons |
| Pale green | `#DDE5CC` | App background |
| Gold | `#F2BC1A` | Brand pill, active tab, total-calorie number |
| Mid green | `#386850` | Secondary text and icons |
| Light sage | `#EBEFDC` | Default card surface |
| Deep sage | `#BCC8A6` | Palette entry from the PDF; currently unused (hairlines use a dark-green alpha) |
| Pale on dark | `#C8D4B8` | Text on dark green |
| White | `#FFFFFF` | Neutral surface/text |
| Dark text | `#1A2818` | Primary text on light surfaces |
| Terracotta | `#D85F3D` | Source colour for the "extra" indicator; not used directly as text (see rules) |
| Terracotta (soft) | `#E88468` | `+N extra` text on dark surfaces |
| Terracotta (text) | `#A8421F` | `+N extra` text on light surfaces (derived for WCAG AA; in `tokens.extraText`) |

Macro colours (`MACROS` in `theme.js`): carbs `#F2BC1A` (gold, dot/on-dark) / `#C89010` (on-light), fat `#7A8B60` (dot) / `#5A6B45` (on-light) / `#B8C49E` (on-dark), protein `#386850` (dot) / `#003820` (on-light) / `#9CC4A8` (on-dark).

**Colour rules**

- Gold appears in exactly four places: the brand pill, the active mode tab, the total-calorie number in the summary, and the carbs indicator in the summary. Nowhere else.
- Terracotta is used only for the `+N extra` text — `#A8421F` on light surfaces (for WCAG AA), `#E88468` on dark surfaces.
- Macro colours are never used as text on light surfaces — carbs at `#C89010` is only 2.4:1 against light backgrounds, below AA. Only the macro dots and bars carry macro colour; macro labels and values use the neutral text colour.
- No text below 12px.
- Text contrast is at least 4.5:1 throughout.

## Design decisions and assumptions

**Hierarchy.** The brand pill and mode tabs are the one focal point at the top of the screen; the active tab is the only interactive gold outside the summary. In Signature mode, the instruction line ("Tap a bowl to see its calories and macros.") stays visible above the list. In Build mode, section headers are primary and item cards are secondary — cards keep their macro bar, macro legend, and allergen tags, but muted, so the section headers stay the thing your eye lands on. The app targets at most one or two call-to-action elements on screen at once (the "squint test": blur the screen and only the header, tabs, and total number should still read clearly).

**Layout.** Section headers are sticky so you always know which section you're in while scrolling. At 900px and wider the layout splits into two columns: the item list on the left, and a full-height, dark sidebar holding the nutrition summary on the right, so totals stay visible while you keep adding items.

**Motion.** Transitions name explicit properties (never `transition: all`). Pressed elements scale to `0.97` for tactile feedback. Transitions run roughly 150–240ms with an ease-out curve. Switching tabs is instant — no animation, since it happens often. `prefers-reduced-motion` is respected throughout.

**Accessibility.** The mode tabs are a proper `tablist` with arrow-key navigation. Signature bowl cards behave as radio buttons. Steppers carry `Add <item>` / `Remove one <item>` labels for screen readers. Interactive targets are at least 48px. Focus rings are always visible. Pinch-to-zoom is never disabled.

**Assumptions.**

- Nutrition figures are static values from the January 2026 Supergreen PDF; no adjustment is made for cooking method or oil variation.
- Signature bowl figures exclude base and dressing, matching Supergreen's own menu disclaimer.
- Hot and cold toppings share a single combined minimum of 4 items.
- The "extras" count is the number of items above each section's minimum, once that minimum is met.
- Selecting a signature bowl a second time deselects it.

## Updating the menu

Menu items live in `src/data.js`, in `DATA`. Each item has the shape:

```js
{ name, serving /* g */, cal, carbs, fat, protein, allergens: [], emoji /* optional */ }
```

Minimum requirements for build-your-own bowls are set in the same file, in `MINIMUMS`. Colours live in `src/theme.js`.

The source PDF lives in `data/`. When Supergreen publishes a new sheet, drop it in `data/` and run the converter, which extracts the five nutrition columns and the allergen tick marks (drawn as vector shapes, not text) into `data/menu.json` and lists every value that differs from `src/data.js`:

```bash
pip install pdfplumber
python3 scripts/convert-nutrition-pdf.py data/supergreen-nutrition-allergen.pdf \
  --out data/menu.json --diff src/data.js
```

Review the printed differences, then copy the accepted values into `src/data.js` (the JSON has the same shape as `DATA`, minus the `emoji` field).

## Licence

No licence has been chosen yet.
