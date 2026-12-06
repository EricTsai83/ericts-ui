import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

import {
  bevelUtilities,
  bevelUtilitiesCss,
  facetRamp,
  facetTheme,
  getFacetScopedCss,
  getFacetThemeCss,
  isFacetColorToken,
  type FacetThemeMode,
} from "@/lib/facet-theme";
import { getRegistryItem, registryItems } from "@/lib/registry";
import { getRegistryCssVariablesSource } from "@/lib/registry-css-vars";

type Oklch = [number, number, number];

function parseOklch(value: string): Oklch {
  const match = /^oklch\(([\d.]+) ([\d.]+) ([\d.]+)\)$/.exec(value);

  if (!match) {
    throw new Error(`Expected an opaque oklch() colour, got ${value}`);
  }

  return [Number(match[1]), Number(match[2]), Number(match[3])];
}

/** WCAG relative luminance of an oklch colour, clamped to sRGB. */
function luminance(value: string) {
  const [L, C, h] = parseOklch(value);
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

  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
}

function contrast(first: string, second: string) {
  const [high, low] = [luminance(first), luminance(second)].sort(
    (x, y) => y - x,
  );

  return (high + 0.05) / (low + 0.05);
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
  ["ring", "background", 3],
  ["ring", "card", 3],
] as const;

const modes = Object.keys(facetTheme) as FacetThemeMode[];

describe("Facet theme", () => {
  it("defines the same tokens in light and dark", () => {
    expect(Object.keys(facetTheme.light).sort()).toEqual(
      Object.keys(facetTheme.dark).sort(),
    );
  });

  it("uses opaque colours, so every pairing is measurable", () => {
    for (const mode of modes) {
      for (const [name, value] of Object.entries(facetTheme[mode])) {
        if (!isFacetColorToken(name)) continue;
        expect(() => parseOklch(value), `${mode} --${name}`).not.toThrow();
      }
    }
  });

  it("ships the same bevel utilities the site declares", () => {
    const squash = (css: string) => css.replace(/\s+/g, " ").trim();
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
    }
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
    expect(pasted).toMatch(/^:root \{/);
    expect(pasted).toContain("\n.dark {");
    expect(scoped).toContain(".dark .facet-theme, .facet-theme .dark {");
  });
});
