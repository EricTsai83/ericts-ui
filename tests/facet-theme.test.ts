import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

import {
  bevelUtilities,
  bevelUtilitiesCss,
  facetFonts,
  facetRamp,
  facetSyntax,
  facetTheme,
  getFacetScopedCss,
  getFacetThemeCss,
  isFacetColorToken,
  type FacetThemeMode,
} from "@/lib/facet-theme";
import {
  getRegistryItem,
  getRegistryThemeDependencies,
  registryItems,
} from "@/lib/registry";
import { getRegistryCssVariablesSource } from "@/lib/registry-css-vars";

type Oklch = [number, number, number];

function parseOklch(value: string): Oklch {
  const match = /^oklch\(([\d.]+) ([\d.]+) ([\d.]+)\)$/.exec(value);

  if (!match) {
    throw new Error(`Expected an opaque oklch() color, got ${value}`);
  }

  return [Number(match[1]), Number(match[2]), Number(match[3])];
}

type Oklab = [number, number, number];

function toOklab([L, C, h]: Oklch): Oklab {
  return [
    L,
    C * Math.cos((h * Math.PI) / 180),
    C * Math.sin((h * Math.PI) / 180),
  ];
}

/** Linear sRGB channels of an oklch color, clamped to the gamut. */
function linearRgb(color: Oklch): [number, number, number] {
  return linearRgbOfLab(toOklab(color));
}

/** Linear sRGB channels of an oklab color, clamped to the gamut. */
function linearRgbOfLab([L, a, b]: Oklab): [number, number, number] {
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
  const [red, green, blue] = [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ].map((channel) => Math.min(1, Math.max(0, channel)));

  return [red, green, blue];
}

const encode = (channel: number) =>
  channel <= 0.0031308 ? 12.92 * channel : 1.055 * channel ** (1 / 2.4) - 0.055;
const decode = (channel: number) =>
  channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;

/** Oklab lightness of linear sRGB channels. */
function lightnessOf([red, green, blue]: [number, number, number]) {
  const l = Math.cbrt(
    0.4122214708 * red + 0.5363325363 * green + 0.0514459929 * blue,
  );
  const m = Math.cbrt(
    0.2119034982 * red + 0.6806995451 * green + 0.1073969566 * blue,
  );
  const s = Math.cbrt(
    0.0883024619 * red + 0.2817188376 * green + 0.6299787005 * blue,
  );

  return 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s;
}

/** WCAG relative luminance of linear sRGB channels. */
function luminanceOf([red, green, blue]: [number, number, number]) {
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
}

/** WCAG relative luminance of an oklch color, clamped to sRGB. */
function luminance(value: string) {
  return luminanceOf(linearRgb(parseOklch(value)));
}

function ratio(first: number, second: number) {
  const [high, low] = [first, second].sort((x, y) => y - x);

  return (high + 0.05) / (low + 0.05);
}

function contrast(first: string, second: string) {
  return ratio(luminance(first), luminance(second));
}

/**
 * `fill` at `alpha` laid over `surface`, as the browser composites it: in
 * gamma-encoded sRGB. Returns linear channels.
 */
function composite(fill: string, alpha: number, surface: string) {
  const top = linearRgb(parseOklch(fill)).map(encode);
  const bottom = linearRgb(parseOklch(surface)).map(encode);

  return top.map((channel, index) =>
    decode(channel * alpha + bottom[index] * (1 - alpha)),
  ) as [number, number, number];
}

/**
 * The luminance of the face a highlighted destructive menu row lies on,
 * `--bevel-destructive-highlight` resolved against the mode's tokens: in
 * light the destructive at N% composited over the popover, in dark the
 * opaque face mixed in oklch from the destructive and the hueless popover,
 * its lightness offset and its chroma scaled.
 */
function destructiveHighlightFace(tokens: Record<string, string>) {
  const value = tokens["bevel-destructive-highlight"];
  const wash =
    /^color-mix\(in oklab, var\(--destructive\) ([\d.]+)%, transparent\)$/.exec(
      value,
    );

  if (wash) {
    return luminanceOf(
      composite(tokens.destructive, Number(wash[1]) / 100, tokens.popover),
    );
  }

  const face =
    /^oklch\(from color-mix\(in oklch, var\(--destructive\) ([\d.]+)%, oklch\(from var\(--popover\) l c none\)\) calc\(l - ([\d.]+)\) calc\(c \* ([\d.]+)\) h\)$/.exec(
      value,
    );

  if (!face) {
    throw new Error(`Unexpected --bevel-destructive-highlight: ${value}`);
  }

  const share = Number(face[1]) / 100;
  const [destructiveL, destructiveC, hue] = parseOklch(tokens.destructive);
  const [popoverL, popoverC] = parseOklch(tokens.popover);

  return luminanceOf(
    linearRgb([
      destructiveL * share + popoverL * (1 - share) - Number(face[2]),
      (destructiveC * share + popoverC * (1 - share)) * Number(face[3]),
      hue,
    ]),
  );
}

/** [text, surface, minimum ratio] */
const pairings = [
  ["foreground", "background", 7],
  ["card-foreground", "card", 7],
  ["popover-foreground", "popover", 7],
  ["secondary-foreground", "secondary", 7],
  ["accent-foreground", "accent", 7],
  ["foreground", "muted", 7],
  ["sidebar-foreground", "sidebar", 7],
  ["sidebar-accent-foreground", "sidebar-accent", 7],
  ["muted-foreground", "background", 4.5],
  ["muted-foreground", "card", 4.5],
  ["muted-foreground", "muted", 4.5],
  ["muted-foreground", "popover", 4.5],
  ["muted-foreground", "secondary", 4.5],
  ["primary-foreground", "primary", 4.5],
  ["sidebar-primary-foreground", "sidebar-primary", 4.5],
  ["primary", "background", 3],
  ["destructive", "background", 4.5],
  ["destructive", "card", 4.5],
  // Facet Button's destructive tile: its white small caps label.
  ["destructive-fill-foreground", "destructive-fill", 4.5],
  ["ring", "background", 3],
  ["ring", "card", 3],
  ["ring", "popover", 3],
  // A field's edge is all that marks it (WCAG 1.4.11).
  ["input", "background", 3],
  ["input", "card", 3],
  ["input", "popover", 3],
  ["input", "muted", 3],
] as const;

/**
 * The tinted faces the components paint: [label, light alpha, dark alpha].
 * Destructive text sits on its own tint over the page, a card, and the sunk
 * wells previews and trays sit in. Keep these in step with the `bg-destructive/N` classes in
 * facet-badge.
 */
const destructiveTints = [["rest", 0.08, 0.12]] as const;

const modes = Object.keys(facetTheme) as FacetThemeMode[];

describe("Facet theme", () => {
  it("defines the same tokens in light and dark", () => {
    expect(Object.keys(facetTheme.light).sort()).toEqual(
      Object.keys(facetTheme.dark).sort(),
    );
  });

  it("uses opaque colors, so every pairing is measurable", () => {
    for (const mode of modes) {
      for (const [name, value] of Object.entries(facetTheme[mode])) {
        if (!isFacetColorToken(name)) continue;
        expect(() => parseOklch(value), `${mode} --${name}`).not.toThrow();
      }
    }
  });

  it("ships the same bevel utilities the site declares", () => {
    // Whitespace-insensitive, including the padding Prettier leaves inside
    // a function call it breaks across lines, such as a long color-mix().
    const squash = (css: string) =>
      css.replace(/\s+/g, " ").replace(/\( /g, "(").replace(/ \)/g, ")").trim();
    const globals = readFileSync(
      join(process.cwd(), "app/globals.css"),
      "utf8",
    );

    expect(squash(globals)).toContain(squash(bevelUtilitiesCss));
    expect(getFacetThemeCss()).toContain(bevelUtilitiesCss);
  });

  it("publishes exactly these tokens and utilities as the facet-theme item", () => {
    const item = getRegistryItem("facet-theme");

    expect(item?.type).toBe("registry:theme");
    expect(item?.cssVars).toEqual({
      theme: facetFonts,
      light: facetTheme.light,
      dark: facetTheme.dark,
    });
    expect(item?.css).toEqual(bevelUtilities);
  });

  it("installs the theme with every Facet component", () => {
    const components = registryItems.filter(
      (entry) => entry.style === "facet" && entry.type === "registry:ui",
    );

    expect(components.length).toBeGreaterThan(0);
    for (const component of components) {
      expect(component.registryDependencies, component.name).toContain(
        "https://ui.ericts.com/r/facet-theme.json",
      );
      expect(
        getRegistryCssVariablesSource(component),
        component.name,
      ).toContain(bevelUtilitiesCss);
    }
  });

  it("names loaded faces first and a system face to fall back on", () => {
    expect(facetFonts["font-sans"]).toMatch(
      /^var\(--font-tektur, "Tektur"\), .*sans-serif$/,
    );
    expect(facetFonts["font-mono"]).toMatch(
      /^var\(--font-kode-mono, "Kode Mono"\), .*monospace$/,
    );
  });

  it("names the theme in every Facet component's install command", () => {
    // Pulled in as a dependency, the theme keeps a project's own colors,
    // radius and fonts; named, it replaces them.
    for (const component of registryItems.filter(
      (entry) => entry.style === "facet" && entry.type === "registry:ui",
    )) {
      expect(getRegistryThemeDependencies(component), component.name).toEqual([
        "facet-theme",
      ]);
    }
  });

  it("raises with the lit facets and sinks with the shaded ones", () => {
    for (const mode of modes) {
      const tokens: Record<string, string> = facetTheme[mode];
      const alpha = (token: string) =>
        Number(/\/ ([\d.]+)\)$/.exec(tokens[token])?.[1]);

      // Four widths, each a whole pixel wider than the last, so a step is
      // always visible; the default width is the middle one.
      const widths = ["xs", "sm", "md", "lg"].map((step) =>
        Number(/^(\d+)px$/.exec(tokens[`bevel-${step}`])?.[1]),
      );
      for (const [index, width] of widths.entries()) {
        expect(width, `${mode} ${index}`).toBeGreaterThan(
          index ? widths[index - 1] : 0,
        );
      }
      expect(tokens.bevel).toBe("var(--bevel-md)");
      for (const token of ["top", "left", "right", "bottom"]) {
        expect(alpha(`bevel-${token}`), `${mode} ${token}`).toBeGreaterThan(0);
      }
      expect(alpha("bevel-top")).toBeGreaterThan(alpha("bevel-left"));
      expect(alpha("bevel-bottom")).toBeGreaterThan(alpha("bevel-right"));
      // Translucent, so a lit facet lightens the face it rings; opaque
      // white capped the crimson and vermilion tiles in white.
      expect(alpha("bevel-top"), mode).toBeLessThanOrEqual(0.5);
    }
  });

  it("presses a control back into the page, on an opaque ledge if any", () => {
    for (const mode of modes) {
      const tokens: Record<string, string> = facetTheme[mode];

      expect(tokens["bevel-depth"], mode).toMatch(/^\d+(\.\d+)?px$/);
      // Smaller, but never gone: a press is a few pixels back.
      for (const token of ["bevel-press-scale"]) {
        const value = Number(tokens[token]);
        expect(value, `${mode} ${token}`).toBeGreaterThan(0.8);
        expect(value, `${mode} ${token}`).toBeLessThan(1);
      }
      // Opaque, so the shadows under it never show through the side.
      expect(() => parseOklch(tokens["bevel-ledge"]), mode).not.toThrow();
      expect(
        () => parseOklch(tokens["bevel-ledge-primary"]),
        mode,
      ).not.toThrow();
      expect(
        () => parseOklch(tokens["bevel-ledge-destructive"]),
        mode,
      ).not.toThrow();
      for (const token of ["crease", "near", "far"]) {
        expect(tokens[`bevel-${token}`], `${mode} ${token}`).toMatch(
          /\/ [\d.]+\)$/,
        );
      }
    }
  });

  it("sets a flat key's on fill a step clear of the latched well in light", () => {
    // A default Toggle that is on and an outline one that is on must not
    // read as the same grey.
    const { light } = facetTheme;
    const step =
      parseOklch(light["bevel-flat-on"])[0] -
      parseOklch(light["bevel-latch-floor"])[0];

    expect(step).toBeGreaterThanOrEqual(0.05);
    expect(
      contrast(light.foreground, light["bevel-flat-on"]),
    ).toBeGreaterThanOrEqual(7);
  });

  it("sinks a latched key well under a disabled key's face in light", () => {
    // An outline Toggle that is on must read locked down, not powered off,
    // its label still clear on the floor.
    const { light } = facetTheme;
    const floor = parseOklch(light["bevel-latch-floor"])[0];

    expect(parseOklch(light["bevel-off"])[0] - floor).toBeGreaterThanOrEqual(
      0.07,
    );
    expect(
      contrast(light.foreground, light["bevel-latch-floor"]),
    ).toBeGreaterThanOrEqual(4.5);
  });

  it("cuts a latched key's walls a clear step either side of its floor in light", () => {
    // Both cut edges of an outline Toggle that is on must read: the shaded
    // top and left walls under the floor, the lit lip at the card's face.
    const { light } = facetTheme;
    const floor = parseOklch(light["bevel-latch-floor"])[0];
    const card = parseOklch(light.card)[0];

    for (const wall of ["bevel-latch-bottom", "bevel-latch-right"] as const) {
      const shade = parseOklch(light[wall])[0];
      expect(floor - shade, wall).toBeGreaterThanOrEqual(0.09);
      expect(floor - shade, wall).toBeLessThanOrEqual(0.11);
    }
    for (const lip of ["bevel-latch-top", "bevel-latch-left"] as const) {
      expect(parseOklch(light[lip])[0], lip).toBeCloseTo(card, 2);
      expect(parseOklch(light[lip])[0] - floor, lip).toBeGreaterThanOrEqual(
        0.14,
      );
    }
  });

  it("cuts a large latched key's walls deeper than a small one's in light", () => {
    // From a 4px facet up the well must read sunk, not as a flat grey
    // square; the 2 and 3px walls keep their step.
    const { light } = facetTheme;
    const floor = parseOklch(light["bevel-latch-floor"])[0];

    for (const side of ["bottom", "right"] as const) {
      const deep = parseOklch(light[`bevel-latch-deep-${side}`])[0];
      expect(floor - deep, side).toBeCloseTo(0.16, 2);
      expect(
        parseOklch(light[`bevel-latch-${side}`])[0] - deep,
        side,
      ).toBeGreaterThanOrEqual(0.05);
    }
  });

  it("keeps a latched key's walls on the raised shade tints in dark", () => {
    const { dark } = facetTheme;

    expect(dark["bevel-latch-bottom"]).toBe(dark["bevel-bottom"]);
    expect(dark["bevel-latch-right"]).toBe(dark["bevel-right"]);
    expect(dark["bevel-latch-deep-bottom"]).toBe(dark["bevel-bottom"]);
    expect(dark["bevel-latch-deep-right"]).toBe(dark["bevel-right"]);
  });

  it("lights a flat key under the pointer clearly short of its on fill in light", () => {
    // Hovering an off default Toggle must not read as turning it on.
    const { light } = facetTheme;
    const hover = parseOklch(light["bevel-flat-hover"])[0];
    const on = parseOklch(light["bevel-flat-on"])[0];

    expect(hover - on).toBeGreaterThanOrEqual(0.03);
    expect(hover).toBeLessThan(parseOklch(light.background)[0]);
    expect(
      contrast(light.foreground, light["bevel-flat-hover"]),
    ).toBeGreaterThanOrEqual(7);
  });

  it("sets a flat key's on fill under its hover and toward the floor in dark", () => {
    // A default Toggle that is on reads lowered, as an outline one does,
    // never lighter than the hover nor level with the outline key's face.
    const { dark } = facetTheme;
    const on = parseOklch(dark["bevel-flat-on"])[0];
    const hover =
      /^color-mix\(in oklab, var\(--accent\) ([\d.]+)%, transparent\)$/.exec(
        dark["bevel-flat-hover"],
      );

    expect(hover).not.toBeNull();
    for (const surface of ["background", "card", "muted"] as const) {
      const lit = lightnessOf(
        composite(dark.accent, Number(hover?.[1]) / 100, dark[surface]),
      );
      expect(lit - on, surface).toBeGreaterThanOrEqual(0.02);
    }
    expect(on - parseOklch(dark.card)[0]).toBeGreaterThanOrEqual(0.02);
    expect(on).toBeGreaterThan(parseOklch(dark.background)[0]);
    expect(
      contrast(dark.foreground, dark["bevel-flat-on"]),
    ).toBeGreaterThanOrEqual(7);
  });

  it("sets the light tooltip a step off the ink, its cream label over 4.5:1", () => {
    // The inverted tile: lifted from the ink so it is not the heaviest
    // thing on the page, lit above and to the left, shaded softly below.
    const { light } = facetTheme;
    const face = parseOklch(light["bevel-tooltip-face"])[0];

    expect(face - parseOklch(light.foreground)[0]).toBeGreaterThanOrEqual(0.05);
    expect(
      contrast(light.background, light["bevel-tooltip-face"]),
    ).toBeGreaterThanOrEqual(4.5);
    expect(parseOklch(light["bevel-tooltip-top"])[0]).toBeGreaterThan(face);
    expect(parseOklch(light["bevel-tooltip-left"])[0]).toBeGreaterThan(face);
    for (const side of [
      "bevel-tooltip-right",
      "bevel-tooltip-bottom",
    ] as const) {
      const shade = face - parseOklch(light[side])[0];
      expect(shade, side).toBeGreaterThan(0);
      expect(shade, side).toBeLessThanOrEqual(0.04);
    }
  });

  it("sets a dark tooltip's keycap a step under its face, the ink label over 4.5:1", () => {
    // The dark tooltip is the foreground mixed toward the page; a keycap in
    // it lies on its own opaque face 0.05 to 0.06 darker, so it reads as a
    // cap rather than a pale smudge on the pale tile, and keeps the
    // tooltip's ink for its label.
    const { dark, light } = facetTheme;
    const mix =
      /^color-mix\(in oklab, var\(--foreground\) ([\d.]+)%, var\(--background\)\)$/.exec(
        dark["bevel-tooltip-face"],
      );

    expect(mix).not.toBeNull();

    const share = Number(mix![1]) / 100;
    const ink = toOklab(parseOklch(dark.foreground));
    const page = toOklab(parseOklch(dark.background));
    const face = ink.map(
      (channel, index) => channel * share + page[index] * (1 - share),
    ) as Oklab;
    const cap = parseOklch(dark["bevel-tooltip-kbd"]);
    const step = face[0] - cap[0];

    expect(step).toBeGreaterThanOrEqual(0.05);
    expect(step).toBeLessThanOrEqual(0.06);
    expect(
      ratio(luminance(dark.background), luminanceOf(linearRgb(cap))),
    ).toBeGreaterThanOrEqual(4.5);
    // Light keeps the page's wash over its dark tooltip face.
    expect(light["bevel-tooltip-kbd"]).toBe(
      "color-mix(in oklab, var(--background) 20%, transparent)",
    );
  });

  it("gives every raised and sunk overlay the same shadow layers", () => {
    // A press lays `bevel-pressed` over `bevel`, and a tile can change
    // between raised, panel and sunk; box-shadow only interpolates between
    // lists of the same length, so a mismatch would snap.
    const layers = (utility: string) => {
      const rules = bevelUtilities[utility as keyof typeof bevelUtilities];
      const overlay = (rules as Record<string, Record<string, string>>)[
        "&::before"
      ];
      let depth = 0;
      let count = 1;
      for (const char of overlay["box-shadow"]) {
        if (char === "(") depth++;
        if (char === ")") depth--;
        if (char === "," && depth === 0) count++;
      }
      return count;
    };

    expect(layers("@utility bevel-panel")).toBe(layers("@utility bevel"));
    expect(layers("@utility bevel-inset")).toBe(layers("@utility bevel"));
    expect(layers("@utility bevel-pressed")).toBe(layers("@utility bevel"));
  });

  for (const mode of modes) {
    it.each(pairings)(
      `${mode}: --%s on --%s reaches %s:1`,
      (text, surface, minimum) => {
        const tokens: Record<string, string> = facetTheme[mode];
        expect(contrast(tokens[text], tokens[surface])).toBeGreaterThanOrEqual(
          minimum,
        );
      },
    );

    it.each(destructiveTints)(
      `${mode}: destructive text on its %s tint reaches 4.5:1`,
      (_, lightAlpha, darkAlpha) => {
        const tokens: Record<string, string> = facetTheme[mode];
        const alpha = mode === "light" ? lightAlpha : darkAlpha;

        for (const surface of ["background", "card", "muted", "popover"]) {
          const face = composite(tokens.destructive, alpha, tokens[surface]);

          expect(
            ratio(luminance(tokens.destructive), luminanceOf(face)),
            surface,
          ).toBeGreaterThanOrEqual(4.5);
        }
      },
    );

    it(`${mode}: a highlighted destructive row's label reaches 5.5:1 on its tint`, () => {
      const tokens: Record<string, string> = facetTheme[mode];
      const label = luminance(tokens.destructive);
      const face = destructiveHighlightFace(tokens);

      expect(ratio(label, face)).toBeGreaterThanOrEqual(5.5);
      // Still a tint: it reads apart from the popover it lies on.
      expect(ratio(face, luminance(tokens.popover))).toBeGreaterThan(1.1);
    });

    it(`${mode}: every step of the ramp is its own shade`, () => {
      const tokens: Record<string, string> = facetTheme[mode];
      const lightness = (token: string) => parseOklch(tokens[token])[0];
      const page = lightness("background");

      for (const step of facetRamp.filter((s) => s.token !== "background")) {
        expect(lightness(step.token), step.token).not.toBe(page);
      }
      expect(lightness("accent")).not.toBe(lightness("secondary"));
    });
  }

  for (const mode of modes) {
    it.each(Object.entries(facetSyntax))(
      `${mode}: code in the %s color holds its contrast on the code well`,
      (role, color) => {
        const tokens: Record<string, string> = facetTheme[mode];
        const resolve = (value: string) =>
          value.replace(/^var\(--([\w-]+)\)$/, (_, name) => tokens[name]);
        const floor = resolve(tokens["bevel-code-floor"]);
        // A token may itself be a mix of two tokens in oklab.
        const mixed =
          /^color-mix\(in oklab, var\(--([\w-]+)\) ([\d.]+)%, var\(--([\w-]+)\)\)$/.exec(
            tokens[color.token],
          );
        const base: Oklab = mixed
          ? (toOklab(parseOklch(tokens[mixed[1]])).map(
              (channel, index) =>
                (channel * Number(mixed[2])) / 100 +
                (toOklab(parseOklch(tokens[mixed[3]]))[index] *
                  (100 - Number(mixed[2]))) /
                  100,
            ) as Oklab)
          : toOklab(parseOklch(tokens[color.token]));
        const share = color.percent / 100;
        // Mixed toward another token in oklab, or laid over the floor at
        // that strength when mixed toward transparent.
        const toward = "toward" in color ? color.toward : undefined;
        const text = toward
          ? linearRgbOfLab(
              base.map(
                (channel, index) =>
                  channel * share +
                  toOklab(parseOklch(tokens[toward]))[index] * (1 - share),
              ) as Oklab,
            )
          : share === 1
            ? linearRgbOfLab(base)
            : composite(tokens[color.token], share, floor);
        const minimum = role === "punctuation" ? 3 : 4.5;

        expect(
          ratio(luminanceOf(text), luminance(floor)),
        ).toBeGreaterThanOrEqual(minimum);
      },
    );
  }

  it("sets code literals apart from the crimson keywords by value in light", () => {
    // The ember and the crimson share a red; in light they must also part
    // by a clear step of value, the ember the darker and the browner.
    const { light } = facetTheme;
    const [literalL, literalC, literalH] = parseOklch(
      light["bevel-code-literal"],
    );
    const { token, percent, toward } = facetSyntax.keyword;
    const crimson = toOklab(parseOklch(light[token]));
    const ink = toOklab(parseOklch(light[toward]));
    const keyword = crimson.map(
      (channel, index) =>
        (channel * percent) / 100 + (ink[index] * (100 - percent)) / 100,
    );
    const keywordC = Math.hypot(keyword[1], keyword[2]);

    expect(keyword[0] - literalL).toBeGreaterThanOrEqual(0.07);
    expect(literalC).toBeLessThan(keywordC * 0.6);
    expect(literalH).toBeGreaterThan(30);
    expect(literalH).toBeLessThan(45);
  });

  it("keeps the dark code literal the vermilion mixed 30% toward the ink", () => {
    expect(facetTheme.dark["bevel-code-literal"]).toBe(
      "color-mix(in oklab, var(--destructive-fill) 70%, var(--foreground))",
    );
  });

  it("prints every token into both snippets", () => {
    const pasted = getFacetThemeCss();
    const scoped = getFacetScopedCss(".facet-theme");

    for (const mode of modes) {
      for (const [name, value] of Object.entries(facetTheme[mode])) {
        expect(pasted).toContain(`--${name}: ${value};`);
        expect(scoped).toContain(`--${name}: ${value};`);
      }
    }
    for (const [name, value] of Object.entries(facetFonts)) {
      expect(pasted).toContain(`--${name}: ${value};`);
    }
    expect(pasted).toMatch(/^@theme inline \{/);
    expect(pasted).toContain("\n:root {");
    expect(pasted).toContain("\n.dark {");
    expect(scoped).toContain(".dark .facet-theme, .facet-theme .dark {");
  });
});
