/**
 * Facet is a theme, not a component set: the shadcn tokens, set to flat
 * glazed colours, softly squared corners, and an elevation scale that draws
 * every raised surface as a tile. Any component that reads the semantic
 * tokens and the shadow scale is a Facet component once these are in place.
 *
 * This file is the only copy of the values. The /facet section applies them,
 * the install snippet is printed from them, and the contrast test reads them,
 * so the three can never disagree.
 *
 * Light is a theme decision, made once here: it falls from above, so each
 * elevation is a lit top edge, a shaded bottom edge, and a drop under the
 * tile. Components never say where light comes from; they only say how high
 * they sit (`shadow-xs` for a control, `shadow-sm` for a card, `shadow-md`
 * and `shadow-lg` for overlays). The edges sit inside the tile's border box
 * and outside its padding, so they never pass under text.
 */
export type FacetThemeTokens = Record<string, string>;

/** Tailwind shadow levels the theme redraws, each read from `--elevation-*`. */
export const facetElevations = ["xs", "sm", "md", "lg"] as const;

const dark = {
  radius: "0.375rem",
  background: "oklch(0.155 0.006 265)",
  foreground: "oklch(0.97 0.004 95)",
  card: "oklch(0.195 0.008 268)",
  "card-foreground": "oklch(0.97 0.004 95)",
  popover: "oklch(0.225 0.009 268)",
  "popover-foreground": "oklch(0.97 0.004 95)",
  primary: "oklch(0.586 0.222 17.6)",
  "primary-foreground": "oklch(1 0 0)",
  secondary: "oklch(0.26 0.01 268)",
  "secondary-foreground": "oklch(0.97 0.004 95)",
  muted: "oklch(0.225 0.009 268)",
  "muted-foreground": "oklch(0.72 0.008 95)",
  accent: "oklch(0.3 0.012 268)",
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
  sidebar: "oklch(0.195 0.008 268)",
  "sidebar-foreground": "oklch(0.97 0.004 95)",
  "sidebar-primary": "oklch(0.586 0.222 17.6)",
  "sidebar-primary-foreground": "oklch(1 0 0)",
  "sidebar-accent": "oklch(0.3 0.012 268)",
  "sidebar-accent-foreground": "oklch(0.97 0.004 95)",
  "sidebar-border": "oklch(0.3 0.012 268)",
  "sidebar-ring": "oklch(0.95 0.037 90.1)",
  "elevation-xs":
    "inset 0 1px 0 0 oklch(1 0 0 / 0.16), inset 0 -2px 0 0 oklch(0 0 0 / 0.35), 0 1px 2px 0 oklch(0 0 0 / 0.5)",
  "elevation-sm":
    "inset 0 1px 0 0 oklch(1 0 0 / 0.12), inset 0 -3px 0 0 oklch(0 0 0 / 0.3), 0 2px 4px -1px oklch(0 0 0 / 0.5), 0 8px 16px -6px oklch(0 0 0 / 0.55)",
  "elevation-md":
    "inset 0 1px 0 0 oklch(1 0 0 / 0.12), 0 4px 8px -2px oklch(0 0 0 / 0.5), 0 12px 24px -10px oklch(0 0 0 / 0.6)",
  "elevation-lg":
    "inset 0 1px 0 0 oklch(1 0 0 / 0.12), 0 8px 16px -4px oklch(0 0 0 / 0.5), 0 24px 48px -16px oklch(0 0 0 / 0.65)",
} satisfies FacetThemeTokens;

const light = {
  radius: "0.375rem",
  background: "oklch(0.955 0.006 90)",
  foreground: "oklch(0.2 0.012 268)",
  card: "oklch(0.985 0.003 90)",
  "card-foreground": "oklch(0.2 0.012 268)",
  popover: "oklch(1 0 0)",
  "popover-foreground": "oklch(0.2 0.012 268)",
  primary: "oklch(0.55 0.22 17.6)",
  "primary-foreground": "oklch(1 0 0)",
  secondary: "oklch(0.915 0.008 90)",
  "secondary-foreground": "oklch(0.2 0.012 268)",
  muted: "oklch(0.925 0.007 90)",
  "muted-foreground": "oklch(0.46 0.012 268)",
  accent: "oklch(0.885 0.009 90)",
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
  sidebar: "oklch(0.985 0.003 90)",
  "sidebar-foreground": "oklch(0.2 0.012 268)",
  "sidebar-primary": "oklch(0.55 0.22 17.6)",
  "sidebar-primary-foreground": "oklch(1 0 0)",
  "sidebar-accent": "oklch(0.885 0.009 90)",
  "sidebar-accent-foreground": "oklch(0.2 0.012 268)",
  "sidebar-border": "oklch(0.86 0.01 90)",
  "sidebar-ring": "oklch(0.36 0.03 268)",
  "elevation-xs":
    "inset 0 1px 0 0 oklch(1 0 0 / 0.45), inset 0 -2px 0 0 oklch(0.2 0.02 268 / 0.14), 0 1px 2px 0 oklch(0.2 0.02 268 / 0.14)",
  "elevation-sm":
    "inset 0 1px 0 0 oklch(1 0 0 / 0.8), inset 0 -3px 0 0 oklch(0.2 0.02 268 / 0.06), 0 1px 2px 0 oklch(0.2 0.02 268 / 0.1), 0 6px 14px -6px oklch(0.2 0.02 268 / 0.16)",
  "elevation-md":
    "inset 0 1px 0 0 oklch(1 0 0 / 0.8), 0 3px 6px -2px oklch(0.2 0.02 268 / 0.12), 0 12px 24px -10px oklch(0.2 0.02 268 / 0.2)",
  "elevation-lg":
    "inset 0 1px 0 0 oklch(1 0 0 / 0.8), 0 6px 12px -4px oklch(0.2 0.02 268 / 0.12), 0 24px 48px -16px oklch(0.2 0.02 268 / 0.24)",
} satisfies FacetThemeTokens;

export const facetTheme = { light, dark } as const;

export type FacetThemeMode = keyof typeof facetTheme;

/** True for the tokens that hold a single colour. */
export function isFacetColorToken(name: string) {
  return name !== "radius" && !name.startsWith("elevation-");
}

/**
 * The ramp, in order, with what each step is for. The page draws its swatches
 * from this list.
 */
export const facetRamp = [
  { token: "background", role: "Page" },
  { token: "card", role: "Card" },
  { token: "popover", role: "Overlay" },
  { token: "secondary", role: "Control" },
  { token: "accent", role: "Hover" },
  { token: "border", role: "Edge" },
] as const;

function declarations(tokens: FacetThemeTokens, indent: string) {
  return Object.entries(tokens)
    .map(([name, value]) => `${indent}--${name}: ${value};`)
    .join("\n");
}

/**
 * Points Tailwind's shadow scale at the elevation tokens. A shadcn project's
 * global CSS does not do this by default, so the snippet carries it.
 */
export function getFacetShadowScaleCss() {
  const lines = facetElevations.map(
    (level) => `  --shadow-${level}: var(--elevation-${level});`,
  );

  return `@theme inline {\n${lines.join("\n")}\n}`;
}

/** The theme as a consumer pastes it into their global CSS. */
export function getFacetThemeCss() {
  return [
    getFacetShadowScaleCss(),
    `:root {\n${declarations(light, "  ")}\n}`,
    `.dark {\n${declarations(dark, "  ")}\n}`,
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
