/**
 * Facet is a theme, not a component set: the shadcn tokens, set to flat
 * colours, square corners, and one stepped ramp of shades. Any component that
 * reads the semantic tokens is a Facet component once these are in place.
 *
 * This file is the only copy of the values. The /facet section applies them,
 * the install snippet is printed from them, and the contrast test reads them,
 * so the three can never disagree.
 *
 * The ramp is the system. Elevation and state move along it a step at a time:
 * the page, a card one step up, an overlay one more; a control sits on
 * `secondary`, hover lifts it to `accent`, and the `border` is the next shade,
 * so an edge is where two flat faces meet.
 */
export type FacetThemeTokens = Record<string, string>;

const dark = {
  radius: "0rem",
  background: "oklch(0.155 0.006 265)",
  foreground: "oklch(0.97 0.004 95)",
  card: "oklch(0.19 0.008 268)",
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
  sidebar: "oklch(0.19 0.008 268)",
  "sidebar-foreground": "oklch(0.97 0.004 95)",
  "sidebar-primary": "oklch(0.586 0.222 17.6)",
  "sidebar-primary-foreground": "oklch(1 0 0)",
  "sidebar-accent": "oklch(0.3 0.012 268)",
  "sidebar-accent-foreground": "oklch(0.97 0.004 95)",
  "sidebar-border": "oklch(0.3 0.012 268)",
  "sidebar-ring": "oklch(0.95 0.037 90.1)",
} satisfies FacetThemeTokens;

const light = {
  radius: "0rem",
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
} satisfies FacetThemeTokens;

export const facetTheme = { light, dark } as const;

export type FacetThemeMode = keyof typeof facetTheme;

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

/** The theme as a consumer pastes it over their own `:root` and `.dark`. */
export function getFacetThemeCss() {
  return [
    `:root {\n${declarations(light, "  ")}\n}`,
    `.dark {\n${declarations(dark, "  ")}\n}`,
  ].join("\n\n");
}

/**
 * The theme scoped to one subtree of this site, following the site's own
 * light and dark mode. `.facet-theme .dark` lets a section inside it pin
 * itself to the dark ramp.
 */
export function getFacetScopedCss(scope: string) {
  return [
    `${scope} {\n${declarations(light, "  ")}\n}`,
    `.dark ${scope}, ${scope} .dark {\n${declarations(dark, "  ")}\n}`,
  ].join("\n");
}
