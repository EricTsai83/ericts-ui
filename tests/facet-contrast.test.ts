import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

/**
 * Facet is allowed its facets only while every label stays easy to read. This
 * file holds the style to that, from the tokens it actually ships: WCAG
 * contrast for each pairing of text and the face it sits on, with the faces'
 * lit facets applied at their strongest.
 *
 * The facet amounts mirror `FacetSolid`: raise a lit facet there and its
 * budget here must rise with it, which is the point of writing it down.
 */
const LIT_FACETS = [0.04, 0.02];
/** Destructive keys: the primary tint, then the hover fill over it. */
const DESTRUCTIVE_TINTS = [0.16, 0.25];

type Oklab = [number, number, number];

const registry = JSON.parse(
  readFileSync(path.join(process.cwd(), "registry.json"), "utf8"),
) as {
  items: Array<{ name: string; cssVars?: { dark?: Record<string, string> } }>;
};
const tokens = registry.items.find((item) => item.name === "facet-plate")
  ?.cssVars?.dark;

function token(name: string): Oklab {
  const value = tokens?.[`facet-${name}`];
  const match = value?.match(/^oklch\(([\d.]+) ([\d.]+) ([\d.]+)\)$/);

  if (!match) {
    throw new Error(`facet-${name} is not an oklch() token: ${value}`);
  }

  const [lightness, chroma, hue] = match.slice(1).map(Number);
  const radians = (hue * Math.PI) / 180;

  return [lightness, chroma * Math.cos(radians), chroma * Math.sin(radians)];
}

function mix(base: Oklab, over: Oklab, amount: number): Oklab {
  return base.map(
    (channel, index) => channel * (1 - amount) + over[index] * amount,
  ) as Oklab;
}

const white: Oklab = [1, 0, 0];

function luminance([lightness, a, b]: Oklab) {
  const l = (lightness + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (lightness - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (lightness - 0.0894841775 * a - 1.291485548 * b) ** 3;
  const rgb = [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ].map((channel) => Math.min(1, Math.max(0, channel)));

  return 0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2];
}

function contrast(text: Oklab, face: Oklab) {
  const [light, dark] = [luminance(text), luminance(face)].sort(
    (x, y) => y - x,
  );

  return (light + 0.05) / (dark + 0.05);
}

const litPlate = LIT_FACETS.reduce(
  (face, amount) => mix(face, white, amount),
  token("solid-face"),
);
const destructiveFace = DESTRUCTIVE_TINTS.reduce(
  (face, amount) => mix(face, token("primary"), amount),
  token("background"),
);

describe("Facet readability", () => {
  it.each([
    ["foreground", litPlate, 7],
    ["muted-foreground", litPlate, 4.5],
  ] as const)(
    "keeps %s readable on a plate's most lit facet",
    (text, face, minimum) => {
      expect(contrast(token(text), face)).toBeGreaterThanOrEqual(minimum);
    },
  );

  it("keeps labels readable on every key", () => {
    expect(
      contrast(token("primary-foreground"), token("primary")),
    ).toBeGreaterThanOrEqual(4.5);
    expect(
      contrast(token("foreground"), token("solid-face-lit")),
    ).toBeGreaterThanOrEqual(7);
    expect(
      contrast(token("muted-foreground"), token("background")),
    ).toBeGreaterThanOrEqual(4.5);
    expect(
      contrast(token("primary-top"), token("background")),
    ).toBeGreaterThanOrEqual(4.5);
    expect(
      contrast(token("primary-top"), destructiveFace),
    ).toBeGreaterThanOrEqual(4.5);
  });

  it("draws focus in a colour that stands off the page", () => {
    expect(
      contrast(token("accent"), token("background")),
    ).toBeGreaterThanOrEqual(3);
  });
});
