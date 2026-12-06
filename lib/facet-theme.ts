import { serializeCssRules, type CssRules } from "@/lib/css-rules";

/**
 * The Facet theme: the shadcn tokens, set to graphite,
 * one crimson action, a cream focus ring and square corners, plus the bevel
 * tokens that ring every raised surface with four facets. Light falls from
 * the upper left, and that is decided here, once: a component only says
 * whether it is raised (`bevel`) or sunk (`bevel-inset`, `bevel-field`), and
 * the theme decides how each facet catches the light. The facets sit at the
 * surface's edge; the face the text sits on stays one flat colour.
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
  destructive: "oklch(0.72 0.16 45)",
  border: "oklch(0.3 0.012 268)",
  input: "oklch(0.36 0.014 268)",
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
  bevel: "3px",
  "bevel-top": "oklch(1 0 0 / 0.2)",
  "bevel-left": "oklch(1 0 0 / 0.09)",
  "bevel-right": "oklch(0 0 0 / 0.22)",
  "bevel-bottom": "oklch(0 0 0 / 0.42)",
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
  destructive: "oklch(0.53 0.17 40)",
  border: "oklch(0.86 0.01 90)",
  input: "oklch(0.8 0.012 90)",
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
  bevel: "3px",
  "bevel-top": "oklch(1 0 0 / 0.75)",
  "bevel-left": "oklch(1 0 0 / 0.4)",
  "bevel-right": "oklch(0.2 0.02 268 / 0.08)",
  "bevel-bottom": "oklch(0.2 0.02 268 / 0.16)",
} satisfies FacetThemeTokens;

export const facetTheme = { light, dark } as const;

export type FacetThemeMode = keyof typeof facetTheme;

/** True for the tokens that hold one opaque surface or text colour. */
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
  { token: "accent", role: "Hover" },
] as const;

function facetOverlay(
  top: string,
  right: string,
  bottom: string,
  left: string,
) {
  const edge = (side: string) => `var(--bevel-${side}, transparent)`;

  return {
    "&::before": {
      content: '""',
      position: "absolute",
      inset: "0",
      "border-radius": "inherit",
      "border-style": "solid",
      "border-width": "var(--bevel, 0px)",
      "border-color": [top, right, bottom, left].map(edge).join(" "),
      "pointer-events": "none",
    },
  };
}

/**
 * The bevel utilities, in the shape of a registry item's `css` field. The
 * facet-theme registry item, the manual install snippet, and app/globals.css
 * all carry these, and tests keep the three identical.
 */
export const bevelUtilities = {
  "@utility bevel": facetOverlay("top", "right", "bottom", "left"),
  "@utility bevel-inset": facetOverlay("bottom", "left", "top", "right"),
  "@utility bevel-field": {
    "border-style": "solid",
    "border-width": "var(--bevel, 1px)",
    "border-color": ["bottom", "left", "top", "right"]
      .map((side) => `var(--bevel-${side}, var(--input))`)
      .join(" "),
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
