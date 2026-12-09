import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

import {
  bevelUtilities,
  bevelUtilitiesCss,
  facetFonts,
  facetRamp,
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

/** Linear sRGB channels of an oklch color, clamped to the gamut. */
function linearRgb([L, C, h]: Oklch): [number, number, number] {
  const a = C * Math.cos((h * Math.PI) / 180);
  const b = C * Math.sin((h * Math.PI) / 180);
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
  ["primary-foreground", "primary-hover", 4.5],
  ["card-foreground", "card-hover", 7],
  ["secondary-foreground", "secondary-hover", 7],
  ["sidebar-primary-foreground", "sidebar-primary", 4.5],
  ["primary", "background", 3],
  ["destructive", "background", 4.5],
  ["destructive", "card", 4.5],
  // Facet Button's destructive tile: a deliberate 4:1 at rest for a face
  // bright enough to read as a warning (see lib/facet-theme.ts), full AA on
  // hover.
  ["destructive-fill-foreground", "destructive-fill", 4],
  ["destructive-fill-foreground", "destructive-fill-hover", 4.5],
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
 * Destructive text sits on its own tint, at rest and on hover, over the page,
 * a card, and the sunk wells previews and trays sit in. Keep these in step with the `bg-destructive/N` classes in
 * facet-badge.
 */
const destructiveTints = [
  ["rest", 0.08, 0.12],
  ["hover", 0.14, 0.18],
] as const;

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

      expect(tokens.bevel).toMatch(/^\d+px$/);
      for (const token of ["top", "left", "right", "bottom"]) {
        expect(alpha(`bevel-${token}`), `${mode} ${token}`).toBeGreaterThan(0);
      }
      expect(alpha("bevel-top")).toBeGreaterThan(alpha("bevel-left"));
      expect(alpha("bevel-bottom")).toBeGreaterThan(alpha("bevel-right"));
      // A colored tile's lit facets tint its own color, never cap it in
      // white: the same light, translucent, and no stronger than the page's.
      expect(alpha("bevel-top-solid")).toBeGreaterThan(
        alpha("bevel-left-solid"),
      );
      expect(alpha("bevel-top-solid")).toBeLessThanOrEqual(0.5);
      expect(alpha("bevel-top-solid")).toBeLessThanOrEqual(alpha("bevel-top"));
    }
  });

  it("stands a control on an opaque ledge as deep as its press", () => {
    for (const mode of modes) {
      const tokens: Record<string, string> = facetTheme[mode];

      expect(tokens["bevel-depth"], mode).toMatch(/^\d+(\.\d+)?px$/);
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

  it("gives every raised and sunk overlay the same shadow layers", () => {
    // A press swaps `bevel` for `bevel-inset`; box-shadow only interpolates
    // between lists of the same length, so a mismatch would snap.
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

    it(`${mode}: each hover sits between its face and the accent`, () => {
      const tokens: Record<string, string> = facetTheme[mode];
      const lightness = (token: string) => parseOklch(tokens[token])[0];
      const accent = lightness("accent");

      for (const face of ["card", "secondary"]) {
        const [low, high] = [lightness(face), accent].sort((a, b) => a - b);
        const hover = lightness(`${face}-hover`);

        expect(hover, face).toBeGreaterThan(low);
        expect(hover, face).toBeLessThan(high);
      }
      expect(lightness("primary-hover")).toBeLessThan(lightness("primary"));
      expect(lightness("destructive-fill-hover")).toBeLessThan(
        lightness("destructive-fill"),
      );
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
