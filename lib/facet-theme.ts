import { serializeCssRules, type CssRules } from "@/lib/css-rules";

/**
 * The Facet theme: the shadcn tokens, set to graphite,
 * one crimson action, a cream focus ring and square corners, plus the bevel
 * tokens that ring every raised surface with four facets. Light falls from
 * the upper left, and that is decided here, once: a component only says
 * whether it is a raised control (`bevel`), a raised panel (`bevel-panel`),
 * sunk (`bevel-inset`, `bevel-field`), or cut with a groove (`bevel-groove`,
 * `bevel-groove-y`, `bevel-tray`), and the theme decides how each facet
 * catches the light. The facets sit at the
 * surface's edge; the face the text sits on stays one flat color.
 *
 * `--bevel` is the facet width for controls and panels; `--bevel-sm` is the
 * width small parts (badges, keycaps, the xs and sm buttons) switch to with
 * `[--bevel:var(--bevel-sm)]`, so a 20px chip is not a third frame. Fields
 * sink with a 1px `--input` edge, which holds 3:1 against every surface, the
 * shaded facets as an inner shadow, and a lit lower lip, so a well still
 * reads as sunk on the darkest surfaces.
 *
 * A control stands on a ledge `--bevel-depth` tall, the distance a press
 * travels: 1.5px, enough to read as a drop at a glance without the tile
 * hopping (a half pixel lands whole on 2x screens), and a panel lies flat
 * on the page; both shed the same faint layered shadow (`--bevel-crease`,
 * `--bevel-near`, `--bevel-far`). The
 * ledge is opaque and lighter than the shaded facet above it, so the facet,
 * the side and the crease read as three steps rather than one dark band.
 *
 * A well's lit walls catch `--bevel-well-lit` of what a raised tile's facets
 * do. Light mode keeps them at full strength, a crisp lower lip on a pale
 * floor; dark mode takes three quarters, since a bright lip reads as a ledge
 * and the well as a slab laid on the surface. Dark mode also sets the well's
 * floor a step above the page rather than below it: on a floor near black
 * the shaded facets and the cast under the lip had nothing to darken, and a
 * field read as a black box in an outline. The shading, not the floor, says
 * it is sunk.
 *
 * Interaction steps are tokens too, so no component mixes its own: a tile's
 * hover (`--card-hover`, `--secondary-hover`) sits more than half way from
 * its face to `--accent`, which is kept for highlighted menu items, so a
 * hovered tile reads as lit at a glance; the action has
 * `--primary-hover` and stands on its own `--bevel-ledge-primary`. A press
 * has no color step at all: it changes a control's height, never its face.
 *
 * The destructive button is a solid vermilion tile, `--destructive-fill` with
 * `--destructive-fill-hover` on `--bevel-ledge-destructive`, the same in both
 * modes. It turns toward orange, away from the crimson action, so a Delete
 * beside a Save never reads as a second primary. Its white label holds 4:1
 * at rest and 4.5:1 on hover: a deliberate trade, short of 4.5:1 at rest, for
 * a face bright enough to read as a warning rather than a darker crimson. The
 * label is bold caps, and `--destructive` stays the color for destructive
 * text on a surface (alerts, menu items, an invalid field's ring).
 *
 * A colored tile (the crimson action, the vermilion warning, a solid badge)
 * takes its lit facets from `--bevel-top-solid` and `--bevel-left-solid`,
 * translucent white that lightens its own color. Light mode's page facets
 * are opaque white, which on a colored face read as a white cap.
 *
 * The sidebar takes the page's color in both modes, set off by its rule, so
 * the shell is one plane with the same structure in light and dark.
 *
 * This file is the only copy of the values. The /facet section applies them,
 * the install snippet is printed from them, and the contrast test reads them,
 * so the three can never disagree. The same goes for the bevel utilities,
 * which the facet-theme registry item and app/globals.css also carry.
 */
export type FacetThemeTokens = Record<string, string>;

const dark = {
  radius: "0rem",
  background: "oklch(0.168 0.006 265)",
  foreground: "oklch(0.97 0.004 95)",
  card: "oklch(0.225 0.008 268)",
  "card-foreground": "oklch(0.97 0.004 95)",
  popover: "oklch(0.258 0.009 268)",
  "popover-foreground": "oklch(0.97 0.004 95)",
  primary: "oklch(0.586 0.222 17.6)",
  "primary-foreground": "oklch(1 0 0)",
  secondary: "oklch(0.3 0.011 268)",
  "secondary-foreground": "oklch(0.97 0.004 95)",
  muted: "oklch(0.19 0.007 266)",
  "muted-foreground": "oklch(0.72 0.008 95)",
  accent: "oklch(0.36 0.013 268)",
  "accent-foreground": "oklch(0.97 0.004 95)",
  "card-hover": "oklch(0.3 0.01 268)",
  "secondary-hover": "oklch(0.345 0.012 268)",
  "primary-hover": "oklch(0.47 0.19 17.6)",
  destructive: "oklch(0.76 0.15 45)",
  "destructive-fill": "oklch(0.6 0.19 38)",
  "destructive-fill-foreground": "oklch(1 0 0)",
  "destructive-fill-hover": "oklch(0.55 0.19 38)",
  border: "oklch(0.3 0.012 268)",
  input: "oklch(0.54 0.014 268)",
  ring: "oklch(0.95 0.037 90.1)",
  "chart-1": "oklch(0.586 0.222 17.6)",
  "chart-2": "oklch(0.95 0.037 90.1)",
  "chart-3": "oklch(0.62 0.07 250)",
  "chart-4": "oklch(0.72 0.16 45)",
  "chart-5": "oklch(0.5 0.012 268)",
  sidebar: "oklch(0.168 0.006 265)",
  "sidebar-foreground": "oklch(0.97 0.004 95)",
  "sidebar-primary": "oklch(0.586 0.222 17.6)",
  "sidebar-primary-foreground": "oklch(1 0 0)",
  "sidebar-accent": "oklch(0.36 0.013 268)",
  "sidebar-accent-foreground": "oklch(0.97 0.004 95)",
  "sidebar-border": "oklch(0.3 0.012 268)",
  "sidebar-ring": "oklch(0.95 0.037 90.1)",
  bevel: "2px",
  "bevel-sm": "1px",
  "bevel-top": "oklch(1 0 0 / 0.3)",
  "bevel-left": "oklch(1 0 0 / 0.12)",
  "bevel-top-solid": "oklch(1 0 0 / 0.3)",
  "bevel-left-solid": "oklch(1 0 0 / 0.12)",
  "bevel-right": "oklch(0 0 0 / 0.38)",
  "bevel-bottom": "oklch(0 0 0 / 0.6)",
  "bevel-depth": "1.5px",
  "bevel-ledge": "oklch(0.205 0.008 268)",
  "bevel-crease": "oklch(0 0 0 / 0.4)",
  "bevel-near": "oklch(0 0 0 / 0.18)",
  "bevel-far": "oklch(0 0 0 / 0.1)",
  "bevel-cast": "oklch(0 0 0 / 0.72)",
  "bevel-well-lit": "75%",
  "bevel-ledge-primary": "oklch(0.43 0.16 17.6)",
  "bevel-ledge-destructive": "oklch(0.46 0.16 38)",
} satisfies FacetThemeTokens;

const light = {
  radius: "0rem",
  background: "oklch(0.94 0.006 90)",
  foreground: "oklch(0.2 0.012 268)",
  card: "oklch(0.955 0.005 90)",
  "card-foreground": "oklch(0.2 0.012 268)",
  popover: "oklch(0.98 0.003 90)",
  "popover-foreground": "oklch(0.2 0.012 268)",
  primary: "oklch(0.55 0.22 17.6)",
  "primary-foreground": "oklch(1 0 0)",
  secondary: "oklch(0.905 0.008 90)",
  "secondary-foreground": "oklch(0.2 0.012 268)",
  muted: "oklch(0.915 0.007 90)",
  "muted-foreground": "oklch(0.46 0.012 268)",
  accent: "oklch(0.85 0.01 90)",
  "accent-foreground": "oklch(0.2 0.012 268)",
  "card-hover": "oklch(0.905 0.008 90)",
  "secondary-hover": "oklch(0.865 0.01 90)",
  "primary-hover": "oklch(0.46 0.19 17.6)",
  destructive: "oklch(0.47 0.16 45)",
  "destructive-fill": "oklch(0.6 0.19 38)",
  "destructive-fill-foreground": "oklch(1 0 0)",
  "destructive-fill-hover": "oklch(0.55 0.19 38)",
  border: "oklch(0.86 0.01 90)",
  input: "oklch(0.56 0.012 90)",
  ring: "oklch(0.36 0.03 268)",
  "chart-1": "oklch(0.55 0.22 17.6)",
  "chart-2": "oklch(0.36 0.03 268)",
  "chart-3": "oklch(0.55 0.08 250)",
  "chart-4": "oklch(0.53 0.17 40)",
  "chart-5": "oklch(0.7 0.012 268)",
  sidebar: "oklch(0.94 0.006 90)",
  "sidebar-foreground": "oklch(0.2 0.012 268)",
  "sidebar-primary": "oklch(0.55 0.22 17.6)",
  "sidebar-primary-foreground": "oklch(1 0 0)",
  "sidebar-accent": "oklch(0.85 0.01 90)",
  "sidebar-accent-foreground": "oklch(0.2 0.012 268)",
  "sidebar-border": "oklch(0.86 0.01 90)",
  "sidebar-ring": "oklch(0.36 0.03 268)",
  bevel: "2px",
  "bevel-sm": "1px",
  "bevel-top": "oklch(1 0 0 / 1)",
  "bevel-left": "oklch(1 0 0 / 0.65)",
  "bevel-top-solid": "oklch(1 0 0 / 0.38)",
  "bevel-left-solid": "oklch(1 0 0 / 0.16)",
  "bevel-right": "oklch(0.2 0.02 268 / 0.15)",
  "bevel-bottom": "oklch(0.2 0.02 268 / 0.34)",
  "bevel-depth": "1.5px",
  "bevel-ledge": "oklch(0.79 0.012 85)",
  "bevel-crease": "oklch(0.2 0.02 268 / 0.12)",
  "bevel-near": "oklch(0.2 0.02 268 / 0.045)",
  "bevel-far": "oklch(0.2 0.02 268 / 0.02)",
  "bevel-cast": "oklch(0.2 0.02 268 / 0.14)",
  "bevel-well-lit": "100%",
  "bevel-ledge-primary": "oklch(0.43 0.165 17.6)",
  "bevel-ledge-destructive": "oklch(0.46 0.16 38)",
} satisfies FacetThemeTokens;

export const facetTheme = { light, dark } as const;

/**
 * The type: Tektur, whose corners are cut on the same diagonals as the
 * facets, and Kode Mono for labels, code and readings. Controls set their
 * labels in Tektur caps with a little tracking, as a panel is printed; the
 * condensed width (`font-stretch-condensed`) is for headlines only; running
 * text inside a component keeps the normal width with a looser leading.
 *
 * The theme names the faces but never ships them: a project loads them, with
 * `next/font` under these variable names or any other way under these family
 * names, and an unloaded face falls back to the system sans or mono rather
 * than to the browser default. These go in the `@theme` block, so
 * `font-sans` and `font-mono` follow them.
 */
export const facetFontVariables = {
  sans: "--font-tektur",
  mono: "--font-kode-mono",
} as const;

export const facetFonts = {
  "font-sans": `var(${facetFontVariables.sans}, "Tektur"), ui-sans-serif, system-ui, sans-serif`,
  "font-mono": `var(${facetFontVariables.mono}, "Kode Mono"), ui-monospace, SFMono-Regular, monospace`,
} as const;

export type FacetThemeMode = keyof typeof facetTheme;

/** True for the tokens that hold one opaque surface or text color. */
export function isFacetColorToken(name: string) {
  return name !== "radius" && name !== "bevel" && !name.startsWith("bevel-");
}

/**
 * The graphite surfaces, with what each is for, in four groups by where it
 * sits: sunk, the page, raised, and the faces a pointer lights. They are not
 * one lightness ramp: dark mode sets the well's floor a step above the page
 * (see the well note above), and in light the interactive faces step down
 * from the cream tiles. The page draws its swatches from this list.
 */
export const facetRamp = [
  { token: "muted", role: "Well", group: "sunk" },
  { token: "background", role: "Page", group: "base" },
  { token: "card", role: "Card", group: "raised" },
  { token: "popover", role: "Overlay", group: "raised" },
  { token: "secondary", role: "Control", group: "interactive" },
  { token: "accent", role: "Highlight", group: "interactive" },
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

// Depth beyond the facets. A control (`bevel`) stands on a ledge
// `--bevel-depth` tall: its side, opaque and lit by light bounced off the
// page, so it reads apart from the shaded lower facet above it and the
// `--bevel-crease` where it meets the page below. Under that, a tight
// `--bevel-near` shadow on every edge and a wider one as wide as the tile,
// then a faint `--bevel-far` one, so the tile sits on the page rather than
// on a strip. A press sinks the face by the same depth, onto its ledge. A
// panel (`bevel-panel`) cannot be pressed, so it has no ledge: it lies on the
// page, seen from straight above, with the crease and a softer, longer
// shadow. A sunk surface holds `--bevel-cast` under its upper lip. Every list
// has the same six layers, five outer and one inset, so a tile that sinks
// interpolates: its ledge and shadows shrink to nothing as the face drops.
const bevelWidth = "var(--bevel, 0px)";
const depth = "var(--bevel-depth, 0px)";
const noShadow = "0 0 0 0 transparent";
const nearShadow = `0 1px 3px 0 var(--bevel-near, transparent)`;
const raisedShadow = [
  `0 ${depth} 0 var(--bevel-ledge, transparent)`,
  `0 calc(${depth} + 1px) 1px 0 var(--bevel-crease, transparent)`,
  nearShadow,
  `0 calc(${depth} * 2) calc(${depth} * 4) 0 var(--bevel-near, transparent)`,
  `0 calc(${depth} * 5) calc(${depth} * 8) calc(${depth} * -1) var(--bevel-far, transparent)`,
  `inset ${noShadow}`,
].join(", ");
const panelShadow = [
  noShadow,
  `0 1px 1px 0 var(--bevel-crease, transparent)`,
  nearShadow,
  `0 calc(${depth} * 4) calc(${depth} * 8) 0 var(--bevel-near, transparent)`,
  `0 calc(${depth} * 10) calc(${depth} * 16) calc(${depth} * -2) var(--bevel-far, transparent)`,
  `inset ${noShadow}`,
].join(", ");
const sunkOverlayShadow = [
  noShadow,
  noShadow,
  noShadow,
  noShadow,
  noShadow,
  `inset 0 ${depth} calc(${depth} * 2) var(--bevel-cast, transparent)`,
].join(", ");
const fieldShadow = `inset 0 ${bevelWidth} calc(${bevelWidth} * 2) var(--bevel-cast, transparent)`;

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
  "@utility bevel-panel": facetOverlay(
    ["top", "right", "bottom", "left"],
    panelShadow,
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
      fieldShadow,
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
  // Type raised off the page under the same light: a lit upper-left edge, a
  // shaded lower-right one, and a two-pixel ledge with a soft cast below.
  // Meant for display sizes. The ledge is read where the class sits, so a
  // word in the action color sets
  // `[--bevel-ledge:var(--bevel-ledge-primary)]` beside its own `bevel-text`.
  "@utility bevel-text": {
    "text-shadow": [
      "-1px -1px 0 var(--bevel-top, transparent)",
      "1px 1px 0 var(--bevel-bottom, transparent)",
      "0 2px 0 var(--bevel-ledge, transparent)",
      "0 3px 0 color-mix(in oklab, var(--bevel-ledge, transparent) 50%, transparent)",
      "0 3px 4px color-mix(in oklab, var(--bevel-cast, transparent) 60%, transparent)",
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
    `@theme inline {\n${declarations(facetFonts, "  ")}\n}`,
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
