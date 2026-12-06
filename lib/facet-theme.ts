import { serializeCssRules, type CssRules } from "@/lib/css-rules";

/**
 * The Facet theme: the shadcn tokens, set to graphite,
 * one crimson action, a cream focus ring and square corners, plus the bevel
 * tokens that ring every raised surface with four facets. Light falls from
 * the upper left, and that is decided here, once: a component only says
 * whether it is raised (`bevel`) or sunk (`bevel-inset`, `bevel-field`), or
 * cut with a groove (`bevel-groove`, `bevel-groove-y`, `bevel-tray`), and the
 * theme decides how each facet catches the light. The facets sit at the
 * surface's edge; the face the text sits on stays one flat color.
 *
 * `--bevel` is the facet width for controls and panels; `--bevel-sm` is the
 * width small parts (badges, keycaps, the xs and sm buttons) switch to with
 * `[--bevel:var(--bevel-sm)]`, so a 20px chip is not a third frame. Fields
 * sink with a 1px `--input` edge, which holds 3:1 against every surface, the
 * shaded facets as an inner shadow, and a lit lower lip, so a well still
 * reads as sunk on the darkest surfaces.
 *
 * A well's lit walls catch `--bevel-well-lit` of what a raised tile's facets
 * do. Light mode keeps them at full strength, a crisp lower lip on a pale
 * floor; dark mode halves them, since a bright lip on a near-black floor
 * reads as a ledge and the well as a slab laid on the surface.
 *
 * Interaction steps are tokens too, so no component mixes its own: a tile's
 * hover (`--card-hover`, `--secondary-hover`) sits half way from its face to
 * `--accent`, which is kept for open and highlighted states; the action has
 * `--primary-hover` and `--primary-active`, and stands on its own
 * `--bevel-ledge-primary`.
 *
 * This file is the only copy of the values. The /facet section applies them,
 * the install snippet is printed from them, and the contrast test reads them,
 * so the three can never disagree. The same goes for the bevel utilities,
 * which the facet-theme registry item and app/globals.css also carry.
 */
export type FacetThemeTokens = Record<string, string>;

const dark = {
  radius: "0rem",
  background: "oklch(0.155 0.006 265)",
  foreground: "oklch(0.97 0.004 95)",
  card: "oklch(0.205 0.008 268)",
  "card-foreground": "oklch(0.97 0.004 95)",
  popover: "oklch(0.225 0.009 268)",
  "popover-foreground": "oklch(0.97 0.004 95)",
  primary: "oklch(0.586 0.222 17.6)",
  "primary-foreground": "oklch(1 0 0)",
  secondary: "oklch(0.29 0.011 268)",
  "secondary-foreground": "oklch(0.97 0.004 95)",
  muted: "oklch(0.13 0.006 265)",
  "muted-foreground": "oklch(0.72 0.008 95)",
  accent: "oklch(0.33 0.012 268)",
  "accent-foreground": "oklch(0.97 0.004 95)",
  "card-hover": "oklch(0.268 0.01 268)",
  "secondary-hover": "oklch(0.31 0.012 268)",
  "primary-hover": "oklch(0.539 0.204 17.6)",
  "primary-active": "oklch(0.504 0.191 17.6)",
  destructive: "oklch(0.76 0.15 45)",
  border: "oklch(0.3 0.012 268)",
  input: "oklch(0.54 0.014 268)",
  ring: "oklch(0.95 0.037 90.1)",
  "chart-1": "oklch(0.586 0.222 17.6)",
  "chart-2": "oklch(0.95 0.037 90.1)",
  "chart-3": "oklch(0.62 0.07 250)",
  "chart-4": "oklch(0.72 0.16 45)",
  "chart-5": "oklch(0.5 0.012 268)",
  sidebar: "oklch(0.205 0.008 268)",
  "sidebar-foreground": "oklch(0.97 0.004 95)",
  "sidebar-primary": "oklch(0.586 0.222 17.6)",
  "sidebar-primary-foreground": "oklch(1 0 0)",
  "sidebar-accent": "oklch(0.33 0.012 268)",
  "sidebar-accent-foreground": "oklch(0.97 0.004 95)",
  "sidebar-border": "oklch(0.3 0.012 268)",
  "sidebar-ring": "oklch(0.95 0.037 90.1)",
  bevel: "2px",
  "bevel-sm": "1px",
  "bevel-top": "oklch(1 0 0 / 0.26)",
  "bevel-left": "oklch(1 0 0 / 0.12)",
  "bevel-right": "oklch(0 0 0 / 0.22)",
  "bevel-bottom": "oklch(0 0 0 / 0.42)",
  "bevel-ledge": "oklch(0 0 0 / 0.55)",
  "bevel-cast": "oklch(0 0 0 / 0.4)",
  "bevel-well-lit": "50%",
  "bevel-ledge-primary": "oklch(0.322 0.122 17.6)",
} satisfies FacetThemeTokens;

const light = {
  radius: "0rem",
  background: "oklch(0.94 0.006 90)",
  foreground: "oklch(0.2 0.012 268)",
  card: "oklch(0.975 0.004 90)",
  "card-foreground": "oklch(0.2 0.012 268)",
  popover: "oklch(0.99 0.002 90)",
  "popover-foreground": "oklch(0.2 0.012 268)",
  primary: "oklch(0.55 0.22 17.6)",
  "primary-foreground": "oklch(1 0 0)",
  secondary: "oklch(0.905 0.008 90)",
  "secondary-foreground": "oklch(0.2 0.012 268)",
  muted: "oklch(0.915 0.007 90)",
  "muted-foreground": "oklch(0.46 0.012 268)",
  accent: "oklch(0.875 0.009 90)",
  "accent-foreground": "oklch(0.2 0.012 268)",
  "card-hover": "oklch(0.925 0.007 90)",
  "secondary-hover": "oklch(0.89 0.009 90)",
  "primary-hover": "oklch(0.506 0.202 17.6)",
  "primary-active": "oklch(0.473 0.189 17.6)",
  destructive: "oklch(0.47 0.17 36)",
  border: "oklch(0.86 0.01 90)",
  input: "oklch(0.56 0.012 90)",
  ring: "oklch(0.36 0.03 268)",
  "chart-1": "oklch(0.55 0.22 17.6)",
  "chart-2": "oklch(0.36 0.03 268)",
  "chart-3": "oklch(0.55 0.08 250)",
  "chart-4": "oklch(0.53 0.17 40)",
  "chart-5": "oklch(0.7 0.012 268)",
  sidebar: "oklch(0.975 0.004 90)",
  "sidebar-foreground": "oklch(0.2 0.012 268)",
  "sidebar-primary": "oklch(0.55 0.22 17.6)",
  "sidebar-primary-foreground": "oklch(1 0 0)",
  "sidebar-accent": "oklch(0.875 0.009 90)",
  "sidebar-accent-foreground": "oklch(0.2 0.012 268)",
  "sidebar-border": "oklch(0.86 0.01 90)",
  "sidebar-ring": "oklch(0.36 0.03 268)",
  bevel: "2px",
  "bevel-sm": "1px",
  "bevel-top": "oklch(1 0 0 / 0.75)",
  "bevel-left": "oklch(1 0 0 / 0.4)",
  "bevel-right": "oklch(0.2 0.02 268 / 0.11)",
  "bevel-bottom": "oklch(0.2 0.02 268 / 0.22)",
  "bevel-ledge": "oklch(0.2 0.02 268 / 0.26)",
  "bevel-cast": "oklch(0.2 0.02 268 / 0.14)",
  "bevel-well-lit": "100%",
  "bevel-ledge-primary": "oklch(0.303 0.121 17.6)",
} satisfies FacetThemeTokens;

export const facetTheme = { light, dark } as const;

export type FacetThemeMode = keyof typeof facetTheme;

/** True for the tokens that hold one opaque surface or text color. */
export function isFacetColorToken(name: string) {
  return name !== "radius" && name !== "bevel" && !name.startsWith("bevel-");
}

/**
 * The ramp, in order, with what each step is for. The page draws its swatches
 * from this list.
 */
export const facetRamp = [
  { token: "muted", role: "Well" },
  { token: "background", role: "Page" },
  { token: "card", role: "Card" },
  { token: "popover", role: "Overlay" },
  { token: "secondary", role: "Control" },
  { token: "accent", role: "Highlight" },
] as const;

const facetColor = (side: string) => `var(--bevel-${side}, transparent)`;

// A well's lit walls, at the `--bevel-well-lit` strength the theme sets.
const litWallColor = (side: string) =>
  `color-mix(in oklab, ${facetColor(side)} var(--bevel-well-lit, 100%), transparent)`;

function facetOverlay(
  [top, right, bottom, left]: readonly [string, string, string, string],
  shadow: string,
  edge: (side: string) => string = facetColor,
) {
  return {
    "&::before": {
      content: '""',
      position: "absolute",
      inset: "0",
      "border-radius": "inherit",
      "border-style": "solid",
      "border-width": "var(--bevel, 0px)",
      "border-color": [top, right, bottom, left].map(edge).join(" "),
      "box-shadow": shadow,
      "pointer-events": "none",
      transition: "inherit",
    },
  };
}

// Depth beyond the facets, sized from `--bevel` where it is used, so a small
// part's narrow facets also get a shallower ledge. A raised tile stands on a
// ledge of `--bevel-ledge` (its side, seen from above) and casts a short soft
// `--bevel-cast` shadow; a sunk one holds that shadow under its upper lip.
// Both lists have the same three layers, outer, outer, inset, so a tile that
// sinks interpolates: its ledge shrinks to nothing as the face drops.
const bevelWidth = "var(--bevel, 0px)";
const noShadow = "0 0 0 0 transparent";
const raisedShadow = [
  `0 ${bevelWidth} 0 var(--bevel-ledge, transparent)`,
  `0 calc(${bevelWidth} * 2) calc(${bevelWidth} * 3) calc(${bevelWidth} * -1) var(--bevel-cast, transparent)`,
  `inset ${noShadow}`,
].join(", ");
const sunkShadow = `inset 0 ${bevelWidth} calc(${bevelWidth} * 2) var(--bevel-cast, transparent)`;
const sunkOverlayShadow = [noShadow, noShadow, sunkShadow].join(", ");

/**
 * The bevel utilities, in the shape of a registry item's `css` field. The
 * facet-theme registry item, the manual install snippet, and app/globals.css
 * all carry these, and tests keep the three identical.
 */
export const bevelUtilities = {
  "@utility bevel": facetOverlay(
    ["top", "right", "bottom", "left"],
    raisedShadow,
  ),
  "@utility bevel-inset": facetOverlay(
    ["bottom", "left", "top", "right"],
    sunkOverlayShadow,
    (side) =>
      (side === "top" || side === "left" ? litWallColor : facetColor)(side),
  ),
  "@utility bevel-field": {
    "border-style": "solid",
    "border-width": "1px",
    "border-color": "var(--input)",
    "box-shadow": [
      "inset 0 var(--bevel, 0px) 0 var(--bevel-bottom, transparent)",
      "inset var(--bevel, 0px) 0 0 var(--bevel-right, transparent)",
      "inset 0 -1px 0 var(--bevel-top, transparent)",
      sunkShadow,
    ].join(", "),
  },
  // Grooves cut into a surface: a shaded wall over a lit one. A rule across
  // (`bevel-groove`) or down (`bevel-groove-y`), and the groove along the top
  // of a sunk tray (`bevel-tray`). Without the tokens a groove is a 1px
  // `--border` line.
  "@utility bevel-groove": {
    "box-shadow": [
      "inset 0 1px 0 var(--bevel-bottom, var(--border))",
      "inset 0 -1px 0 var(--bevel-top, transparent)",
    ].join(", "),
  },
  "@utility bevel-groove-y": {
    "box-shadow": [
      "inset 1px 0 0 var(--bevel-bottom, var(--border))",
      "inset -1px 0 0 var(--bevel-left, transparent)",
    ].join(", "),
  },
  "@utility bevel-tray": {
    "box-shadow": [
      "inset 0 1px 0 var(--bevel-bottom, var(--border))",
      "inset 0 2px 0 var(--bevel-top, transparent)",
    ].join(", "),
  },
} satisfies CssRules;

/** The bevel utilities as CSS text. */
export const bevelUtilitiesCss = serializeCssRules(bevelUtilities);

function declarations(tokens: FacetThemeTokens, indent: string) {
  return Object.entries(tokens)
    .map(([name, value]) => `${indent}--${name}: ${value};`)
    .join("\n");
}

/** The theme as a consumer pastes it into their global CSS. */
export function getFacetThemeCss() {
  return [
    `:root {\n${declarations(light, "  ")}\n}`,
    `.dark {\n${declarations(dark, "  ")}\n}`,
    bevelUtilitiesCss,
  ].join("\n\n");
}

/**
 * The theme scoped to one subtree of this site, following the site's own
 * light and dark mode. `.facet-theme .dark` lets a section inside it pin
 * itself to the dark values.
 */
export function getFacetScopedCss(scope: string) {
  return [
    `${scope} {\n${declarations(light, "  ")}\n}`,
    `.dark ${scope}, ${scope} .dark {\n${declarations(dark, "  ")}\n}`,
  ].join("\n");
}
