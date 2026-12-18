import {
  serializeCssRules,
  type CssRule,
  type CssRules,
} from "@/lib/css-rules";

/**
 * The Facet theme: the shadcn tokens, set to graphite,
 * one crimson action, a cream focus ring and square corners, plus the bevel
 * tokens that ring every raised surface with four facets. Light falls from
 * straight above, and that is decided here, once: a component only says
 * whether it is a raised control (`bevel`), a raised panel (`bevel-panel`),
 * sunk (`bevel-inset`, `bevel-field`), or cut with a groove (`bevel-groove`,
 * `bevel-groove-y`, `bevel-tray`), and the theme decides how each facet
 * catches the light. The facets sit at the
 * surface's edge; the face the text sits on stays one flat color. With the
 * light overhead, the top facet catches the most of it, the two sides are
 * one facet (`--bevel-side`) that catches less, and the lower facet is
 * shaded, so every surface is symmetric left to right. Every key steps
 * the same way from its face, whatever the component: the secondary
 * Button's top, sides and foot are the measure, and an outline key, a
 * Toggle, a tab and a Kbd keep its contrast, a state key only 1px wider.
 * A colored tile (crimson, vermilion) names its color as its face and is
 * lit from it by `--bevel-tile-lift-top` and `--bevel-tile-lift-side`, its
 * foot shaded by `--bevel-tile-bottom`: a white tint washed the crimson top
 * toward pink and left the sides barely apart from the face, so the tile
 * read flat. In dark a tile takes the grey key's own steps, its top 0.22
 * and its sides 0.075 over the face and its foot the key's black at 55%,
 * so every raised surface steps alike; sides shaded under a crimson face
 * read flatter than the grey keys beside it. The lit top runs warm toward
 * salmon, which is the crimson catching the light, not a white wash.
 * Lit from the upper
 * left, a raised key's right and lower facets were both near black in dark
 * and read as one shadow, and its left facet barely differed from a cream
 * face in light, so it read as faceted on three sides.
 *
 * `--bevel` is the facet width a surface draws, and every component sets it
 * from a four-step scale sized to its height, about an eighth of it:
 * `--bevel-xs` (2px) for 20 to 24px parts (badges, keycaps, checkboxes,
 * switches, trays, the xs button), `--bevel-sm` (3px) for 28px controls,
 * fields, panels and overlays, `--bevel-md` (4px) for the default 32px
 * control and dialogs, `--bevel-lg` (5px) for the 36px one. A small part is
 * then not all frame, and a large one does not look thin. Outline steps one
 * width thinner than a solid tile its size. A component sets its own width
 * rather than inheriting one, so a button in a card keeps a button's facets;
 * its `bevel` prop picks another step or `none`, and any other width goes
 * in `[--bevel:…]`. Fields sink with a 1px `--input` edge, which holds 3:1
 * against every surface, the shaded facets as an inner shadow, and a lit
 * lower lip, so a well still reads as sunk on the darkest surfaces.
 *
 * A control is a keycap seen from straight above. At rest it lifts off the
 * page on a faint layered shadow (`--bevel-crease`, `--bevel-near`,
 * `--bevel-far`), tighter than a panel's. Pressed, a momentary key
 * (`bevel-pressed`: a Button, a trigger whose menu is open) goes down: its
 * shadow goes and it shrinks to `--bevel-press-scale` about its center,
 * label and all, as a legend printed on the cap would. Its face and all four
 * facets keep their color, since the key has only moved under the same
 * light; facets that softened at the press read as the button changing
 * color. The size is a step, not an ease, so the label is drawn sharp at
 * both sizes and never in between, while the shadow eases. Going back rather
 * than down keeps the tile in its place, so nothing beside it shifts.
 *
 * A control that holds a state stays down. An outline Toggle's key stands up
 * out of a socket of its own, so it only steps smaller (`--bevel-down-scale`)
 * and lights its legend, its facets keeping their color as a Button's do. A
 * key in a tray shared with others (a joined Toggle Group's, the chosen tab)
 * goes down between the tray's walls (`bevel-down`): the same shadow gone,
 * its shaded facets softened to three
 * fifths, since a key sunk between those walls catches less of the
 * light where one standing free on the page catches as much as before, and
 * a step smaller (`--bevel-down-scale`, 0.96), held for as long as it is
 * down: a little less than a Button's momentary 0.94, since a wide key
 * that stayed at 0.94 opened a gap at its sides three times the one above
 * and below it, and the gap stayed. While up, such a key stands a step taller than a
 * plain one (`bevel-up`: facets 1px wider, lit and shaded as a plain key
 * is, so every pale key shares one contrast), so the one that is
 * down reads at a glance. Its sides, up or down, take their own lift
 * (`--bevel-up-lift-side`, `--bevel-down-lift-side`): in light they sit
 * about halfway between its lit top and its shaded foot, -0.055 up and
 * -0.035 down. Its lower facet, up or down, takes its own shade
 * (`--bevel-up-bottom`, `--bevel-down-bottom`), in light only a step
 * darker than its sides: a lower facet near twice as dark read as a heavy
 * black underline. Going down, it keeps that width and only its
 * light softens, since a facet snapped a pixel thinner as it went. Its
 * shadow and facets ease down together over 150ms as the pointer goes
 * down, so it sinks under the finger rather than at the release and its
 * light has settled by the time it reaches the bottom, and come back up
 * over 200ms. Its size steps rather than eases, as a Button's does, so the
 * label is drawn sharp at both sizes rather than shaking between them. It never turns over into a
 * well: a well is cut into a surface and never moves (a field, a track, a
 * tray, a Toggle's socket), while a key only goes down and comes back up.
 * Raised says off, down says on. A Toggle, which can stand alone with no
 * key up beside it to be measured against, also stands in a socket, so it
 * reads as a key that latches before it is pressed, and lights its legend
 * while on (see `--bevel-on-ink` below).
 *
 * Seen from above a tile shows no side, so the ledge, an opaque side `--bevel-depth` tall under the lower
 * facet, is 0px; on the crimson tile it read as a second dark band under
 * the facet. A theme or one control (`ledge`) can raise it again, painted in
 * `--bevel-ledge`, lighter than the facet above it so the facet, the side
 * and the crease read as three steps.
 *
 * Disabled, a tile is a key with the power off (`bevel-disabled`): its
 * shape stays and its facets keep about half their light, but its shadow
 * goes, and its face falls to `--bevel-off`, keeping a fifth of its own
 * color (`--bevel-tint`, set by the tiles whose color says what they do),
 * so a disabled Delete is still a dull vermilion. The label drops to 40% of
 * the ink. A tile taken flat read as pressed, and a faded one let the page
 * show through. A disabled field powers off the same way
 * (`bevel-field-disabled`): its edge and walls dim to about half, its cast
 * goes, its floor falls to `--bevel-off` and its text to 40% of the ink, so
 * it never reads as a field merely showing a placeholder.
 *
 * A well's lit walls catch `--bevel-well-lit` of what a raised tile's facets
 * do: full strength in both modes, a crisp lower lip that says the floor is
 * below the page. At three quarters the dark wells read as barely sunk once
 * controls stopped standing on a ledge, so the lip is the strongest cue
 * left. A theme that finds the lip too bright lowers it. Dark mode also sets the well's
 * floor a step above the page rather than below it: on a floor near black
 * the shaded facets and the cast under the lip had nothing to darken, and a
 * field read as a black box in an outline. The shading, not the floor, says
 * it is sunk. A well's side walls, a field's or a tray's, both take
 * `--bevel-well-side`, shaded about four fifths as deep as its top one:
 * at half the top's a light well read as a frame with a bar along its top
 * rather than a hole. Its lower wall faces the light and carries the lit
 * lip, but still takes a very faint shade just inside it
 * (`--bevel-well-far`, 12% of the lower facet's tint): a lip over a floor of
 * one flat tone read as a light well cut open along its foot. A
 * field's cast is short and light, at 20% of `--bevel-cast` and as soft
 * as its walls are wide, so its shaded top and side walls keep
 * a hard edge against the floor; a long dark cast smeared them into a
 * gradient and left only the outline and the lip to read in dark.
 *
 * A raised control has no hover color: its facets already say it can be
 * pressed, and the press answers at once, so a tint on hover only repeated
 * them. Flat things a pointer lands on (a ghost button, a menu item, a
 * tab's label) have no facets to say so, and still light on hover toward
 * `--accent`, which is kept for them.
 *
 * The destructive button is a solid vermilion tile, `--destructive-fill` on
 * `--bevel-ledge-destructive`, the same in both modes. It turns toward
 * orange, away from the crimson action, so a Delete beside a Save never
 * reads as a second primary. It is dark enough that its white label holds
 * 4.5:1, about 4.8:1, the small caps reading as plainly as the action's,
 * and still light and orange enough to read as a warning rather than a
 * darker crimson. The
 * label is bold caps, and `--destructive` stays the color for destructive
 * text on a surface (alerts, menu items, an invalid field's ring).
 *
 * Every key, in both modes, names its face in `--bevel-face`, and its top
 * and side facets are that face moved `--bevel-lift-top` and
 * `--bevel-lift-side` in lightness, hue and chroma kept, so each facet is
 * the key's own color catching more or less of the light and meets the
 * next on a clear edge. White light over the face left a white edge on the
 * cream keys and washed the crimson top toward pink. In light the sides of
 * a pale key sit a step under the face (-0.055), between the lit top and
 * the shaded foot; lit a step over it, a cream face's sides were too close
 * to it to see. In dark a grey key's sides sit a step over its face
 * (0.075), so they stay apart from the near-black page. A colored tile
 * takes its own steps (`bevel-tile`). A surface that names no face (a
 * panel in dark, the tooltip) takes the translucent white tints instead. A
 * card or an overlay names its face in `--bevel-panel-face` the same way, a
 * name of its own so the keys on it never take it up.
 *
 * Every raised surface carries a fine grain over its face and its four
 * facets alike, at `--bevel-grain` opacity: 0.04 in dark, 0.03 in light,
 * where the cream keys show it more. It gives the flat faces the tooth of
 * molded plastic without moving any facet off its step.
 *
 * A named face is never drawn lighter than `--bevel-face-max` (0.97). A
 * lit facet needs a face below white to be lighter than; on a theme whose
 * page and cards are white, a white key's top and side facets vanished
 * into it. Such a face is drawn at the ceiling, a key just off white on the
 * white page, and lit from there. Every Facet face sits below the ceiling,
 * so the Facet theme itself draws exactly as it would without it.
 *
 * The tooltip is the one inverted tile, so it names its own face and four
 * facets, `--bevel-tooltip-*`. In light its face is 0.26, the ink's hue a
 * step off the ink's 0.2, which read as the heaviest thing on the page at a
 * tooltip's size; the cream label holds over 4.5:1 on it. The white tints
 * and ink shades every other tile takes vanished on it, leaving a flat
 * label; there it is lit by its own face turned around, the top facet 0.12
 * and the sides 0.10 lighter than the face and the lower facet 0.035
 * darker, softer than a tile's so its edge does not ink it in, hue and
 * chroma kept. In dark its face is the foreground a step toward the page,
 * and it keeps the white tints and the near shadow's black on its lower
 * facet, which read on its pale face.
 *
 * A keycap inside a tooltip lies on `--bevel-tooltip-kbd`, its label the
 * tooltip's own ink. In light it is the page at 20% over the dark face. In
 * dark the page at 10% left a pale cap on the pale face, so it is an opaque
 * face 0.057 under the tooltip's 0.882, the face's near-neutral hue kept,
 * and the ink label holds over 4.5:1 on it.
 *
 * A dialog's scrim is `--bevel-scrim`, shared by the live overlay and the
 * frozen ones the docs draw. In light it is the ink's own cool hue at 15%:
 * a heavier or warmer wash turned the cream page to a mud-grey slab. In dark
 * it is black at 60%, since a graphite page barely dims under less.
 *
 * A highlighted destructive row in a menu lies on
 * `--bevel-destructive-highlight`. In light it is the destructive ink at
 * 10% over the popover, where 14% left the rust label at 5.2:1. In dark an
 * 18% wash read as a muddy brown-grey, and so did a face built from that
 * mix darkened 0.035 with its chroma doubled (about 0.325 0.07 45): the
 * lift and the hue's yellow side made it brown. It is the popover's 0.295
 * face carrying the destructive's hue the way a 17% share of it would,
 * 0.33 and chroma 0.065 at hue 40, a step redder than the ember label, set
 * outright, since a 17% mix into a near-hueless face rises to 0.355 with
 * only 0.03 of chroma and reads grey; at 0.325 it sat under 1.1:1 off the
 * popover. The ember label holds 5.5:1 on it in both modes. The row's shortcut follows its label: the destructive at
 * 70% at rest, full when the row is highlighted.
 *
 * A panel (`bevel-panel`: a card, a dialog) shades its lower facet with
 * `--bevel-panel-bottom`, and an anchored popup (`bevel-popup`: a menu, a
 * popover, a list, a toast) with `--bevel-popup-bottom`; its top and sides
 * are lit from its face as a key's are. In light both are opaque, 0.80, the
 * card's hue kept, so the panel sits a step lower in relief than the keys
 * on it (their lower facets stay the darker tints). In dark a panel keeps
 * a key's own shade, black at 55%, and so does a popup. On the old 0.272
 * popover black at 60% fell to about the page's lightness, so a popup's
 * lower edge vanished where it hung over the page; over the 0.295 popover
 * the key's 55% still sits a step over the page, and the short cast under it
 * stays. A tooltip, inverted, unsets the popup's for its own.
 *
 * A code well lies on `--bevel-code-floor`. In light it is 0.01 over the
 * muted well, so a block of code under its pale walls reads as a groove
 * cut in the page, not the heaviest slab on it; in dark it is the muted
 * well itself.
 *
 * A flat control that stays on (a default Toggle, a Toggle Group item)
 * fills with `--bevel-flat-on`, set under its hover in both modes so "on"
 * reads as lowered, never as lit. In dark the accent's 0.435 read lighter
 * than the hover and raised; there it is 0.275, toward the floor, 0.02 over
 * the card face and about 0.02 under the hover over the page, its label
 * the full ink. In light it is 0.90, a step under the card face an outline
 * key keeps when it is down, so a flat "on" never reads as an outline key.
 *
 * Under the pointer, an off flat control lights to `--bevel-flat-hover`.
 * In dark it is the accent at half strength, about 0.30 over the page and
 * 0.345 over a card, both over the on fill. In light half the accent sat
 * at 0.895, the "on" fill's own grey, so hovering read as turning it on;
 * there it is 0.93, 0.03 over the on fill and a shade under the page, a
 * tint that says "here" and never "on".
 *
 * A control that is on (a Toggle, either variant) prints its legend in
 * `--bevel-on-ink`, the action crimson lit as a lamp is, so "on" reads on a
 * lone key and not only beside one that is up. The primary itself held
 * 3.7:1 on a dark card, so dark lifts it to 0.76 and light takes it a step
 * under the primary, to 0.52: each holds 4.5:1 on the page, the card, the
 * well and a flat key's on and hover fills.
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
  card: "oklch(0.255 0.008 268)",
  "card-foreground": "oklch(0.97 0.004 95)",
  popover: "oklch(0.295 0.009 268)",
  "popover-foreground": "oklch(0.97 0.004 95)",
  primary: "oklch(0.565 0.222 17.6)",
  "primary-foreground": "oklch(1 0 0)",
  secondary: "oklch(0.39 0.011 268)",
  "secondary-foreground": "oklch(0.97 0.004 95)",
  muted: "oklch(0.19 0.007 266)",
  "muted-foreground": "oklch(0.77 0.008 95)",
  accent: "oklch(0.435 0.013 268)",
  "accent-foreground": "oklch(0.97 0.004 95)",
  destructive: "oklch(0.76 0.15 45)",
  "destructive-fill": "oklch(0.585 0.18 38)",
  "destructive-fill-foreground": "oklch(1 0 0)",
  border: "oklch(0.3 0.012 268)",
  input: "oklch(0.565 0.014 268)",
  ring: "oklch(0.95 0.037 90.1)",
  "chart-1": "oklch(0.565 0.222 17.6)",
  "chart-2": "oklch(0.95 0.037 90.1)",
  "chart-3": "oklch(0.62 0.07 250)",
  "chart-4": "oklch(0.72 0.16 45)",
  "chart-5": "oklch(0.5 0.012 268)",
  sidebar: "oklch(0.168 0.006 265)",
  "sidebar-foreground": "oklch(0.97 0.004 95)",
  "sidebar-primary": "oklch(0.565 0.222 17.6)",
  "sidebar-primary-foreground": "oklch(1 0 0)",
  "sidebar-accent": "oklch(0.435 0.013 268)",
  "sidebar-accent-foreground": "oklch(0.97 0.004 95)",
  "sidebar-border": "oklch(0.3 0.012 268)",
  "sidebar-ring": "oklch(0.95 0.037 90.1)",
  bevel: "var(--bevel-md)",
  "bevel-xs": "2px",
  "bevel-sm": "3px",
  "bevel-md": "4px",
  "bevel-lg": "5px",
  "bevel-top": "oklch(1 0 0 / 0.28)",
  "bevel-side": "oklch(1 0 0 / 0.09)",
  "bevel-tile-lift-top": "0.22",
  "bevel-tile-lift-side": "0.075",
  "bevel-tile-bottom": "oklch(0 0 0 / 0.55)",
  "bevel-lift-top": "0.22",
  "bevel-lift-side": "0.075",
  "bevel-bottom": "oklch(0 0 0 / 0.55)",
  "bevel-well-side": "oklch(0 0 0 / 0.48)",
  "bevel-depth": "0px",
  "bevel-grain": "0.04",
  "bevel-press-scale": "0.94",
  "bevel-down-scale": "0.96",
  "bevel-off": "oklch(0.25 0.008 268)",
  "bevel-ledge": "oklch(0.205 0.008 268)",
  "bevel-crease": "oklch(0 0 0 / 0.75)",
  "bevel-near": "oklch(0 0 0 / 0.42)",
  "bevel-far": "oklch(0 0 0 / 0.1)",
  "bevel-up-bottom": "oklch(0 0 0 / 0.55)",
  "bevel-up-lift-top": "0.22",
  "bevel-up-lift-side": "0.075",
  "bevel-down-lift-side": "0.075",
  "bevel-down-bottom": "oklch(0 0 0 / 0.48)",
  "bevel-popup-edge": "oklch(0 0 0 / 0.55)",
  "bevel-popup-cast": "oklch(0 0 0 / 0.6)",
  "bevel-popup-bottom": "oklch(0 0 0 / 0.55)",
  "bevel-panel-bottom": "oklch(0 0 0 / 0.55)",
  "bevel-cast": "oklch(0 0 0 / 0.85)",
  "bevel-well-lit": "100%",
  "bevel-well-shade": "28%",
  "bevel-well-far": "12%",
  "bevel-face-max": "0.97",
  "bevel-down-lit": "60%",
  "bevel-ledge-primary": "oklch(0.43 0.16 17.6)",
  "bevel-ledge-destructive": "oklch(0.46 0.16 38)",
  "bevel-tooltip-face":
    "color-mix(in oklab, var(--foreground) 89%, var(--background))",
  "bevel-tooltip-top": "oklch(1 0 0 / 0.34)",
  "bevel-tooltip-side": "oklch(1 0 0 / 0.12)",
  "bevel-tooltip-bottom": "oklch(0 0 0 / 0.42)",
  "bevel-tooltip-kbd": "oklch(0.825 0.003 97)",
  "bevel-scrim": "oklch(0 0 0 / 0.6)",
  "bevel-destructive-highlight": "oklch(0.33 0.065 40)",
  "bevel-code-floor": "var(--muted)",
  "bevel-flat-on": "oklch(0.275 0.01 268)",
  "bevel-flat-hover": "color-mix(in oklab, var(--accent) 50%, transparent)",
  "bevel-on-ink": "oklch(0.76 0.17 17.6)",
} satisfies FacetThemeTokens;

const light = {
  radius: "0rem",
  background: "oklch(0.94 0.006 90)",
  foreground: "oklch(0.2 0.012 268)",
  card: "oklch(0.955 0.005 90)",
  "card-foreground": "oklch(0.2 0.012 268)",
  popover: "oklch(0.965 0.004 90)",
  "popover-foreground": "oklch(0.2 0.012 268)",
  primary: "oklch(0.59 0.22 17.6)",
  "primary-foreground": "oklch(1 0 0)",
  secondary: "oklch(0.855 0.009 90)",
  "secondary-foreground": "oklch(0.2 0.012 268)",
  muted: "oklch(0.915 0.007 90)",
  "muted-foreground": "oklch(0.46 0.012 268)",
  accent: "oklch(0.85 0.01 90)",
  "accent-foreground": "oklch(0.2 0.012 268)",
  destructive: "oklch(0.47 0.16 45)",
  "destructive-fill": "oklch(0.585 0.18 38)",
  "destructive-fill-foreground": "oklch(1 0 0)",
  border: "oklch(0.86 0.01 90)",
  input: "oklch(0.56 0.012 90)",
  ring: "oklch(0.36 0.03 268)",
  "chart-1": "oklch(0.59 0.22 17.6)",
  "chart-2": "oklch(0.36 0.03 268)",
  "chart-3": "oklch(0.55 0.08 250)",
  "chart-4": "oklch(0.53 0.17 40)",
  "chart-5": "oklch(0.7 0.012 268)",
  sidebar: "oklch(0.94 0.006 90)",
  "sidebar-foreground": "oklch(0.2 0.012 268)",
  "sidebar-primary": "oklch(0.59 0.22 17.6)",
  "sidebar-primary-foreground": "oklch(1 0 0)",
  "sidebar-accent": "oklch(0.85 0.01 90)",
  "sidebar-accent-foreground": "oklch(0.2 0.012 268)",
  "sidebar-border": "oklch(0.86 0.01 90)",
  "sidebar-ring": "oklch(0.36 0.03 268)",
  bevel: "var(--bevel-md)",
  "bevel-xs": "2px",
  "bevel-sm": "3px",
  "bevel-md": "4px",
  "bevel-lg": "5px",
  "bevel-top": "oklch(1 0 0 / 0.3)",
  "bevel-side": "oklch(1 0 0 / 0.12)",
  "bevel-tile-lift-top": "0.08",
  "bevel-tile-lift-side": "-0.05",
  "bevel-tile-bottom": "oklch(0 0 0 / 0.3)",
  "bevel-lift-top": "0.035",
  "bevel-lift-side": "-0.055",
  "bevel-bottom": "oklch(0.2 0.02 268 / 0.22)",
  "bevel-well-side": "oklch(0.2 0.02 268 / 0.34)",
  "bevel-depth": "0px",
  "bevel-grain": "0.03",
  "bevel-press-scale": "0.94",
  "bevel-down-scale": "0.96",
  "bevel-off": "oklch(0.9 0.006 90)",
  "bevel-ledge": "oklch(0.75 0.013 85)",
  "bevel-crease": "oklch(0.2 0.02 268 / 0.12)",
  "bevel-near": "oklch(0.2 0.02 268 / 0.07)",
  "bevel-far": "oklch(0.2 0.02 268 / 0.02)",
  "bevel-up-bottom": "oklch(0.2 0.02 268 / 0.22)",
  "bevel-up-lift-top": "0.035",
  "bevel-up-lift-side": "-0.055",
  "bevel-down-lift-side": "-0.035",
  "bevel-down-bottom": "oklch(0.2 0.02 268 / 0.14)",
  "bevel-popup-edge": "transparent",
  "bevel-popup-cast": "oklch(0.2 0.02 268 / 0.04)",
  "bevel-popup-bottom": "oklch(0.8 0.008 90)",
  "bevel-panel-bottom": "oklch(0.8 0.008 90)",
  "bevel-cast": "oklch(0.2 0.02 268 / 0.14)",
  "bevel-well-lit": "100%",
  "bevel-well-shade": "28%",
  "bevel-well-far": "12%",
  "bevel-face-max": "0.97",
  "bevel-down-lit": "100%",
  "bevel-ledge-primary": "oklch(0.43 0.165 17.6)",
  "bevel-ledge-destructive": "oklch(0.46 0.16 38)",
  "bevel-tooltip-face": "oklch(0.26 0.012 268)",
  "bevel-tooltip-top": "oklch(0.38 0.012 268)",
  "bevel-tooltip-side": "oklch(0.36 0.012 268)",
  "bevel-tooltip-bottom": "oklch(0.225 0.012 268)",
  "bevel-tooltip-kbd":
    "color-mix(in oklab, var(--background) 20%, transparent)",
  "bevel-scrim": "oklch(0.2 0.012 268 / 0.15)",
  "bevel-destructive-highlight":
    "color-mix(in oklab, var(--destructive) 10%, transparent)",
  "bevel-code-floor": "oklch(0.925 0.007 90)",
  "bevel-flat-on": "oklch(0.9 0.008 90)",
  "bevel-flat-hover": "oklch(0.93 0.008 90)",
  "bevel-on-ink": "oklch(0.52 0.2 17.6)",
} satisfies FacetThemeTokens;

export const facetTheme = { light, dark } as const;

/**
 * The type: Tektur, whose corners are cut on the same diagonals as the
 * facets, and Kode Mono for labels, code and readings. Controls set their
 * labels in Tektur caps with a little tracking, as a panel is printed; the
 * condensed width (`font-stretch-condensed`) is for headlines only. Every
 * heading is Tektur, whatever it heads. Kode Mono sets values and code as
 * they are, notes on a part (a specimen's caption, a jump link) in
 * lowercase, and where-you-are labels (an eyebrow, a nav or menu group) in
 * spaced caps. Inline disclosures are notes on the part they extend, set
 * in lowercase Kode Mono with a trailing chevron. A component's
 * description (a dialog's, a popover's, an alert's, a card's, a
 * toast's) is set a little narrow, at 92% (`font-stretch-[92%]`), with a
 * looser leading: at full width Tektur's wide letters made a paragraph slow
 * to read and wrapped a short line onto three. Only a slot of 13px and up
 * is narrowed: a 12px helper or hint under a field keeps the full width,
 * since at 92% it sets about 10.5px of letter. The face needs its width
 * axis loaded for this; without it the text keeps the normal width.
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
 * from the cream tiles. The styles page draws its swatches from this list.
 */
export const facetRamp = [
  { token: "muted", role: "Well", group: "sunk" },
  { token: "background", role: "Page", group: "base" },
  { token: "card", role: "Card", group: "raised" },
  { token: "popover", role: "Overlay", group: "raised" },
  { token: "secondary", role: "Control", group: "interactive" },
  { token: "accent", role: "Highlight", group: "interactive" },
] as const;

/** The two colors that signal rather than sit: the action and danger. */
export const facetSignals = [
  { token: "primary", role: "Action", group: "signal" },
  { token: "destructive-fill", role: "Danger", group: "signal" },
] as const;

/**
 * Every surface as the classes that cut it on an element of your own, once
 * the theme is installed: its color, its text, and how it sits, each as a
 * component already wears it. A well is a tray sunk at the narrowest
 * facets (`bevel-inset`), as Tabs and a Toggle Group set their keys in; the
 * page is its color alone; a card or an overlay is a panel (`bevel-panel`,
 * `bevel-popup`) naming its face in light; a control, the action and danger
 * are keys (`bevel`) cut at a default Button's width. A highlight is never
 * a key: it is the flat tint a menu's or a select's highlighted row takes
 * under the pointer. The raised ones carry the theme's grain. The Facet
 * page draws each swatch from these and copies them as they are, and tests
 * hold every one but the page's to the component it comes from.
 */
export const facetSurfaceClassNames = {
  muted: "relative bg-muted bevel-inset [--bevel:var(--bevel-xs)]",
  background: "bg-background",
  card: "relative bg-card text-card-foreground bevel-panel [--bevel:var(--bevel-sm)] not-dark:[--bevel-panel-face:var(--card)]",
  popover:
    "relative bg-popover text-popover-foreground bevel-popup [--bevel:var(--bevel-sm)] not-dark:[--bevel-panel-face:var(--popover)]",
  secondary:
    "relative bg-secondary text-secondary-foreground bevel [--bevel-face:var(--secondary)] [--bevel:var(--bevel-md)]",
  accent: "bg-accent text-accent-foreground",
  primary:
    "relative bg-primary text-primary-foreground bevel bevel-tile [--bevel-face:var(--primary)] [--bevel-ledge:var(--bevel-ledge-primary)] [--bevel:var(--bevel-md)]",
  "destructive-fill":
    "relative bg-(--destructive-fill) text-(--destructive-fill-foreground) bevel bevel-tile [--bevel-face:var(--destructive-fill)] [--bevel-ledge:var(--bevel-ledge-destructive)] [--bevel:var(--bevel-md)]",
} as const satisfies Record<
  (typeof facetRamp)[number]["token"] | (typeof facetSignals)[number]["token"],
  string
>;

const facetColor = (side: string) => `var(--bevel-${side}, transparent)`;

// The light falls from straight above, so a surface's two sides are one
// facet: a border's four colors, in CSS order (top, right, bottom, left),
// name three facets, the side twice.
const facetEdges = ["top", "side", "bottom", "side"] as const;

// A raised surface's lit facets: its face a step lighter where it names one
// (`--bevel-face` on a key, `--bevel-panel-face` on a card or an overlay,
// so a key on a card never takes the card's), the theme's white tints where
// it doesn't. An unset face leaves `--bevel-lit-*` invalid, which falls back
// to the tint, and so does a browser without relative color, which never
// sets them.
const litFaceSides = ["top", "side"] as const;
const relativeColor = "@supports (color: oklch(from red l c h))";
// The lightest a named face is drawn, `--bevel-face-max`. A lit facet is its
// face a step lighter, so a face at white leaves it nothing to be lighter
// than: on a theme whose cards or page are white, a white key's top and
// side facets vanished into it. Such a face is drawn at the ceiling
// instead, a key just off white on the white page, and its facets are lit
// from there. A face below the ceiling, as every Facet face is, is drawn
// untouched.
const faceCeiling = "var(--bevel-face-max, 1)";
const litFaceDeclarations = (face: string): CssRule => ({
  [relativeColor]: Object.fromEntries(
    litFaceSides.map((side) => [
      `--bevel-lit-${side}`,
      `oklch(from var(${face}) calc(min(l, ${faceCeiling}) + var(--bevel-lift-${side}, 0)) c h)`,
    ]),
  ),
});
// The face held under the ceiling: a fill laid over the surface's own
// background, opaque only where the named face is lighter than the ceiling
// and fully transparent everywhere else, so a face below it, or a surface
// that names none, paints exactly as before.
const cappedFaceColor = (face: string) =>
  `oklch(from var(${face}) min(l, ${faceCeiling}) c h / calc((l - ${faceCeiling}) * 1000))`;
const cappedFaceDeclarations = (face: string): CssRule => ({
  [relativeColor]: {
    "background-image": `linear-gradient(${cappedFaceColor(face)}, ${cappedFaceColor(face)})`,
  },
});
const raisedFacetColor = (side: string) =>
  (litFaceSides as readonly string[]).includes(side)
    ? `var(--bevel-lit-${side}, ${facetColor(side)})`
    : facetColor(side);

// A panel's or an anchored popup's facets: its shaded lower one its own
// (`--bevel-panel-bottom` or `--bevel-popup-bottom`), falling back to the
// tile's.
const shadedOwnFacetColor = (kind: string) => (side: string) =>
  side === "bottom"
    ? `var(--bevel-${kind}-${side}, ${facetColor(side)})`
    : raisedFacetColor(side);
const panelFacetColor = shadedOwnFacetColor("panel");
const popupFacetColor = shadedOwnFacetColor("popup");

// A disabled tile's facets, at a little over half their light.
const offFacetColor = (side: string) =>
  `color-mix(in oklab, ${facetColor(side)} 55%, transparent)`;
// A disabled well's side walls, dimmed the same way.
const offWellSide =
  "color-mix(in oklab, var(--bevel-well-side, transparent) 55%, transparent)";

// A key left down (`bevel-down`): its shaded facets at three fifths of their
// strength, a shallower key, so it reads level with the surface around it
// rather than standing out of it. Its lit facets keep `--bevel-down-lit` of
// a plain key's light, its face a step lighter where it names one: all of
// it in light, where at three fifths of the white tint the top and side
// facets fell to nearly the cream face and the key lost its edge, and three
// fifths in dark, where a full white tint read as a key still up.
const downFacetColor = (side: string) =>
  (litFaceSides as readonly string[]).includes(side)
    ? `color-mix(in oklab, ${raisedFacetColor(side)} var(--bevel-down-lit, 60%), transparent)`
    : `color-mix(in oklab, ${facetColor(side)} 60%, transparent)`;

// A well's lit walls, at the `--bevel-well-lit` strength the theme sets.
const litWallColor = (side: string) =>
  `color-mix(in oklab, ${facetColor(side)} var(--bevel-well-lit, 100%), transparent)`;

function facetOverlay(
  edges: readonly string[],
  shadow: string,
  edge: (side: string) => string = facetColor,
  declarations: CssRule = {},
) {
  return {
    "&::before": {
      ...declarations,
      content: '""',
      position: "absolute",
      inset: "0",
      "border-radius": "inherit",
      "border-style": "solid",
      "border-width": "var(--bevel, 0px)",
      "border-color": edges.map(edge).join(" "),
      "box-shadow": shadow,
      "pointer-events": "none",
      transition: "inherit",
    },
  };
}

// The grain of the material. A raised surface (a key, a panel, a popup) is
// one molded piece, so the grain lies over its face and all four facets
// alike, one layer over both: a tile of fine grey noise spread from black
// to white about a middle grey, at `--bevel-grain` opacity (0 for none),
// so each speck is a shade lighter or darker than what it lies on and the
// facets keep their steps. It is laid plainly, not blended: soft-light and
// overlay greyed the pale keys in light to a dirty stone. The surface holds
// its own stacking (`isolation`), and the facets and the grain go under its
// content (`z-index: -1`), the grain over the facets, so a label or a
// menu's rows lie on the grain rather than under it, and a focus ring is
// drawn over the tile's shadow rather than dimmed by it. The tile is drawn
// once and repeated, never animated.
const grainNoise = [
  "<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'>",
  "<filter id='g' x='0' y='0' color-interpolation-filters='sRGB'>",
  "<feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/>",
  "<feColorMatrix values='1 0 0 0 0 1 0 0 0 0 1 0 0 0 0 0 0 0 0 1'/>",
  "<feComponentTransfer>",
  "<feFuncR type='linear' slope='2.2' intercept='-0.6'/>",
  "<feFuncG type='linear' slope='2.2' intercept='-0.6'/>",
  "<feFuncB type='linear' slope='2.2' intercept='-0.6'/>",
  "</feComponentTransfer>",
  "</filter>",
  "<rect width='160' height='160' filter='url(%23g)'/>",
  "</svg>",
].join("");
const grainLayer = {
  isolation: "isolate",
  "&::after": {
    content: '""',
    position: "absolute",
    inset: "0",
    "z-index": "-1",
    "border-radius": "inherit",
    "background-image": `url("data:image/svg+xml,${grainNoise}")`,
    "background-size": "160px 160px",
    opacity: "var(--bevel-grain, 0)",
    "pointer-events": "none",
  },
};

// Depth beyond the facets. A control (`bevel`) lifts off the page on the
// `--bevel-crease` where it meets it, a tight `--bevel-near` shadow on every
// edge and a wider one as wide as the tile, then a faint `--bevel-far` one,
// so the tile sits on the page rather than on a strip. Under its lower facet
// it can stand on a ledge `--bevel-depth` tall (0px in the theme): its side,
// opaque and lit by light bounced off the page. A press (`bevel-pressed`)
// takes every layer away as the tile goes back into the page. A panel
// (`bevel-panel`) cannot be pressed, so it has no ledge: it lies on the
// page with the crease and a softer, longer shadow. A popup anchored to a
// control (`bevel-popup`: a menu, a popover, a toast, a tooltip) is a panel
// with a tight cast, since it floats just off what it grew from: a hard
// `--bevel-popup-edge` 2px under it and a short `--bevel-popup-cast` 6px
// down. In dark the shaded facets are as dark as the page, so the edge is
// what draws the popup's lower side; in light the facets do and the edge is
// transparent. The longer shadow is kept for a dialog over the page. A sunk surface holds
// `--bevel-cast` under its upper lip, as deep as its facets are wide. Every
// list has the same six layers, five outer and one inset, so a tile that
// changes from one to another interpolates rather than snaps.
const bevelWidth = "var(--bevel, 0px)";
const depth = "var(--bevel-depth, 0px)";
const noShadow = "0 0 0 0 transparent";
const nearShadow = `0 1px 3px 0 var(--bevel-near, transparent)`;
const raisedShadow = [
  `0 ${depth} 0 var(--bevel-ledge, transparent)`,
  `0 calc(${depth} + 1px) 1px 0 var(--bevel-crease, transparent)`,
  nearShadow,
  `0 3px 6px 0 var(--bevel-near, transparent)`,
  `0 7.5px 12px -1.5px var(--bevel-far, transparent)`,
  `inset ${noShadow}`,
].join(", ");
const panelShadow = [
  noShadow,
  `0 1px 1px 0 var(--bevel-crease, transparent)`,
  nearShadow,
  `0 6px 12px 0 var(--bevel-near, transparent)`,
  `0 15px 24px -3px var(--bevel-far, transparent)`,
  `inset ${noShadow}`,
].join(", ");
const popupShadow = [
  `0 2px 0 0 var(--bevel-popup-edge, transparent)`,
  `0 1px 1px 0 var(--bevel-crease, transparent)`,
  nearShadow,
  `0 2px 6px 0 var(--bevel-near, transparent)`,
  `0 6px 14px -4px var(--bevel-popup-cast, transparent)`,
  `inset ${noShadow}`,
].join(", ");
const pressedShadow = [
  noShadow,
  noShadow,
  noShadow,
  noShadow,
  noShadow,
  `inset ${noShadow}`,
].join(", ");
const fieldShadow = `inset 0 ${bevelWidth} ${bevelWidth} color-mix(in oklab, var(--bevel-cast, transparent) 20%, transparent)`;

// A well's shaded walls are shade, not facets: each falls off from the rim
// over twice its width, so the top and the two sides read as shadow cast
// into the well rather than as hard bands laid along its edges. The side
// walls take `--bevel-well-side`, a little lighter than the top in light and
// as deep in dark.
// `--bevel-well-shade` sets how dark that shade is, at a little over a
// quarter of the facets' strength in the theme, so a well reads as cut just
// into the surface rather than as a deep hole; at a half it still read deep.
const wellSide = "var(--bevel-well-side, transparent)";
const wellWall = (x: string, y: string, color: string) =>
  `inset ${x} ${y} calc(${bevelWidth} * 2) color-mix(in oklab, ${color} var(--bevel-well-shade, 100%), transparent)`;
// The far wall, the lower one, faces the light, but a well cut into the
// surface still darkens a little where its floor meets it: without it the
// lit lip met a floor of one flat tone, and a light well read as cut open
// along its foot. `--bevel-well-far` keeps that shade very faint, 12% of the
// lower facet's tint against the near walls' 28%, so the top still says
// where the light comes from.
const wellFarWall = (x: string, y: string) =>
  `inset ${x} ${y} calc(${bevelWidth} * 2) color-mix(in oklab, ${facetColor("bottom")} var(--bevel-well-far, 0%), transparent)`;
const wellFarOffset = `calc(${bevelWidth} * -1)`;
const wellOverlayShadow = [
  noShadow,
  wellFarWall("0", wellFarOffset),
  wellWall(bevelWidth, "0", wellSide),
  wellWall(wellFarOffset, "0", wellSide),
  wellWall("0", bevelWidth, facetColor("bottom")),
  `inset 0 ${bevelWidth} calc(${bevelWidth} * 2) color-mix(in oklab, var(--bevel-cast, transparent) 40%, transparent)`,
].join(", ");

/**
 * The bevel utilities, in the shape of a registry item's `css` field. The
 * facet-theme registry item, the manual install snippet, and app/globals.css
 * all carry these, and tests keep the three identical.
 */
export const bevelUtilities = {
  "@utility bevel": {
    ...cappedFaceDeclarations("--bevel-face"),
    ...facetOverlay(facetEdges, raisedShadow, raisedFacetColor, {
      ...litFaceDeclarations("--bevel-face"),
      "z-index": "-1",
    }),
    ...grainLayer,
  },
  "@utility bevel-panel": {
    ...cappedFaceDeclarations("--bevel-panel-face"),
    ...facetOverlay(facetEdges, panelShadow, panelFacetColor, {
      ...litFaceDeclarations("--bevel-panel-face"),
      "z-index": "-1",
    }),
    ...grainLayer,
  },
  "@utility bevel-popup": {
    ...cappedFaceDeclarations("--bevel-panel-face"),
    ...facetOverlay(facetEdges, popupShadow, popupFacetColor, {
      ...litFaceDeclarations("--bevel-panel-face"),
      "z-index": "-1",
    }),
    ...grainLayer,
  },
  // A keycap pressed back into the page, set on a `bevel` tile while it is
  // held down or its menu is open: smaller about its center, label and all,
  // and its shadow gone. Its face and facets keep their color: it stands
  // free on the page, so the light on it is the same up or down, and facets
  // that softened read as the button changing color under the finger. Only a
  // key that sinks into a groove (`bevel-down`) loses light.
  // `scale` is its own property, so a tile's own translate or transform
  // still applies. The scale is
  // never eased: the tile is drawn at 1 or at `--bevel-press-scale` and
  // nothing between, so its label is set sharp at both sizes. Eased, it
  // was either a bitmap gone soft on a 1x screen (on its own layer) or
  // redrawn at every in-between size, each glyph snapping to the pixel grid
  // on its own; pressables leave `scale` out of their transition.
  "@utility bevel-pressed": {
    scale: "var(--bevel-press-scale, 1)",
    "&::before": {
      "box-shadow": pressedShadow,
    },
  },
  // A key that holds a state, while it is up (an outline Toggle that is
  // off, a tab not chosen): set over `bevel`, it stands a step taller than
  // a plain key, its facets 1px wider, lit and shaded as a plain key is
  // (`--bevel-up-*`), so the key that is down beside it reads at a glance.
  // Its sides take `--bevel-up-lift-side`, and a key down
  // `--bevel-down-lift-side`; its lower facet `--bevel-up-bottom`, and a
  // key down `--bevel-down-bottom`, in light only a step darker than its
  // sides.
  // Its shadow stays a plain key's: a deeper one read as a dark smear under
  // the row. A key that goes down (`bevel-down`) keeps this width, so only
  // its light changes as it goes down and comes up.
  "@utility bevel-up": {
    "--bevel-bottom": "var(--bevel-up-bottom)",
    "--bevel-lift-top": "var(--bevel-up-lift-top)",
    "--bevel-lift-side": "var(--bevel-up-lift-side)",
    "&::before": {
      "border-width": `calc(${bevelWidth} + 1px)`,
    },
  },
  // A colored tile (the crimson action, the vermilion warning), set beside
  // `bevel` on a tile that names its color as `--bevel-face`: its top and
  // sides are that color lit and shaded (`--bevel-tile-lift-*`) and its foot
  // shaded by `--bevel-tile-bottom`, hue and chroma kept, so each facet meets
  // the next on a clear edge. The white tint the grey keys once took washed
  // the crimson top toward pink and left its sides barely apart from it.
  "@utility bevel-tile": {
    "--bevel-lift-top": "var(--bevel-tile-lift-top)",
    "--bevel-lift-side": "var(--bevel-tile-lift-side)",
    "--bevel-bottom": "var(--bevel-tile-bottom)",
  },
  // A key pressed down and left there, set on a `bevel` tile that holds a
  // state in a tray shared with others (a joined Toggle Group's item that is
  // on, the chosen tab), never on one that stands free or in a socket of its
  // own (a Toggle): level with its tray, its
  // shadow gone, its shaded facets at three fifths (`downFacetColor`) and its size
  // `--bevel-down-scale`, a little less than a Button's press since it is
  // held. Its facets keep the 1px it stood taller by while up (`bevel-up`):
  // a facet cannot ease by a pixel, since browsers snap a border to whole
  // pixels, so a key that went back to a plain width as it went down showed
  // its top facet jump thinner at the press and thicker at the release.
  // Its size steps, never eased, as `bevel-pressed`'s does: hosts leave
  // `scale` out of their transition, so the label is sharp at both sizes.
  // Its face
  // keeps its color: the key has only moved, under the same light, so a
  // face that darkened read as a different key rather than the same one
  // pressed. It never turns its facets over into a well: a well is cut into
  // the surface (a field, a tray) and does not move, a key only goes down.
  // The layers match `bevel`'s, so a key eases between the two.
  "@utility bevel-down": {
    scale: "var(--bevel-down-scale, 1)",
    "--bevel-lift-side": "var(--bevel-down-lift-side)",
    "--bevel-bottom": "var(--bevel-down-bottom)",
    "&::before": {
      "border-width": `calc(${bevelWidth} + 1px)`,
      "border-color": facetEdges.map(downFacetColor).join(" "),
      "box-shadow": pressedShadow,
    },
  },
  // A key with the power off, set on a disabled `bevel` tile: the shape and
  // half the facets' light kept, the shadow gone, the face `--bevel-off`
  // with a fifth of the tile's `--bevel-tint`, the label at 40% of the ink.
  "@utility bevel-disabled": {
    "background-image": "none",
    "background-color":
      "color-mix(in oklab, var(--bevel-tint, var(--bevel-off)) 22%, var(--bevel-off))",
    color: "color-mix(in oklab, var(--foreground) 40%, transparent)",
    "&::before": {
      "border-color": facetEdges.map(offFacetColor).join(" "),
      "box-shadow": pressedShadow,
    },
  },
  // A field with the power off, set on a disabled `bevel-field`, by the
  // same logic as a key: its edge and walls at a little over half their
  // light, no cast under the lip, the floor `--bevel-off`, and the value and
  // placeholder at 40% of the ink. The layers match `bevel-field`'s, so a
  // field that changes between the two interpolates.
  "@utility bevel-field-disabled": {
    "background-color": "var(--bevel-off)",
    color: "color-mix(in oklab, var(--foreground) 40%, transparent)",
    "border-color": "color-mix(in oklab, var(--input) 55%, transparent)",
    "box-shadow": [
      wellWall("0", bevelWidth, offFacetColor("bottom")),
      wellWall(bevelWidth, "0", offWellSide),
      wellWall(wellFarOffset, "0", offWellSide),
      `inset 0 -1px 0 ${offFacetColor("top")}`,
      `inset ${noShadow}`,
    ].join(", "),
    "&::placeholder": {
      color: "color-mix(in oklab, var(--foreground) 40%, transparent)",
    },
  },
  // A well: its upper and side walls shade falling off into the floor
  // (`wellWall`), its lower rim a 1px lip catching the light, as a field's
  // does, with a very faint shade just inside the lip (`wellFarWall`). A lit wall as wide as the shade read as a hard
  // band laid along the edge rather than light on a rim. `--bevel-well-lip`
  // sets the lip's width: a socket that holds a key sets it to 0px, since
  // the dark collar around the key already says it is sunk, and in dark a
  // lip as bright as the key's own lit facet read as a stray underline.
  "@utility bevel-inset": {
    "&::before": {
      content: '""',
      position: "absolute",
      inset: "0",
      "border-radius": "inherit",
      "border-style": "solid",
      "border-width": "0 0 var(--bevel-well-lip, 1px)",
      "border-color": `transparent transparent ${litWallColor("top")}`,
      "box-shadow": wellOverlayShadow,
      "pointer-events": "none",
      transition: "inherit",
    },
  },
  "@utility bevel-field": {
    "border-style": "solid",
    "border-width": "1px",
    "border-color": "var(--input)",
    "box-shadow": [
      wellWall("0", bevelWidth, facetColor("bottom")),
      wellWall(bevelWidth, "0", wellSide),
      wellWall(wellFarOffset, "0", wellSide),
      "inset 0 -1px 0 var(--bevel-top, transparent)",
      fieldShadow,
    ].join(", "),
  },
  // Grooves cut into a surface: a shaded wall over a lit one. A rule across
  // (`bevel-groove`) or down (`bevel-groove-y`), and the groove along the top
  // of a sunk tray (`bevel-tray`). A rule down has no wall facing the light,
  // so both its walls take the side's shade, the lower facet's tint at 60%.
  // Without the tokens a groove is a 1px `--border` line. `--bevel-groove-lip` dims a rule's lit wall, so a rule
  // between a popup's groups (60%) reads as a parting rather than a frame.
  "@utility bevel-groove": {
    "box-shadow": [
      "inset 0 1px 0 var(--bevel-bottom, var(--border))",
      "inset 0 -1px 0 color-mix(in oklab, var(--bevel-top, transparent) var(--bevel-groove-lip, 100%), transparent)",
    ].join(", "),
  },
  "@utility bevel-groove-y": {
    "box-shadow": [
      "inset 1px 0 0 color-mix(in oklab, var(--bevel-bottom, var(--border)) 60%, transparent)",
      "inset -1px 0 0 color-mix(in oklab, var(--bevel-bottom, transparent) 60%, transparent)",
    ].join(", "),
  },
  "@utility bevel-tray": {
    "box-shadow": [
      "inset 0 1px 0 var(--bevel-bottom, var(--border))",
      "inset 0 2px 0 var(--bevel-top, transparent)",
    ].join(", "),
  },
  // Type raised off the page under the same light: a lit upper edge, a
  // shaded lower one, and one hard two-pixel ledge with a soft cast below. A second, half-strength step under the ledge read as a misprinted
  // double shadow.
  // Meant for display sizes. The ledge is read where the class sits, so a
  // word in the action color sets
  // `[--bevel-ledge:var(--bevel-ledge-primary)]` beside its own `bevel-text`.
  "@utility bevel-text": {
    "text-shadow": [
      "0 -1px 0 var(--bevel-top, transparent)",
      "0 1px 0 var(--bevel-bottom, transparent)",
      "0 2px 0 var(--bevel-ledge, transparent)",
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
