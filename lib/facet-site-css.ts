import {
  facetFonts,
  facetFontVariables,
  getFacetScopedCss,
  getFacetSyntaxCss,
} from "@/lib/facet-theme";

/** The font-family strings `next/font` resolved for the theme's two faces. */
export type FacetSiteFaces = {
  sans: string;
  mono: string;
};

/**
 * Everything the site needs to show its own chrome in Facet under `scope`:
 * the theme's tokens, a square radius scale, the theme's faces, and the
 * colors its code wells set code in.
 *
 * The site's radius scale is resolved once at :root from the default
 * `--radius`, so scoping `--radius: 0` alone would leave the chrome inside
 * the scope (code panels, install tabs, menus) with the default corners.
 * Zeroing the scale squares them up like the components they frame.
 *
 * The site's `font-sans` and `font-mono` resolve to the Geist variables at
 * build time (`@theme inline` in app/globals.css), so the scope points those
 * variables at the theme's stacks, and the stacks at the faces passed in,
 * rather than redefining `--font-sans`. The scope sets its own `font-family`
 * too: inherited text would otherwise keep the face resolved at the root.
 *
 * Theme values stay in `lib/facet-theme.ts`; this only places them.
 */
export function getFacetSiteCss(scope: string, faces: FacetSiteFaces) {
  const radius = ["sm", "md", "lg", "xl", "2xl", "3xl", "4xl"]
    .map((size) => `--radius-${size}: 0px;`)
    .join(" ");

  return [
    getFacetScopedCss(scope),
    getFacetSyntaxCss(scope),
    `${scope} { ${radius} }`,
    `${scope} {
  ${facetFontVariables.sans}: ${faces.sans};
  ${facetFontVariables.mono}: ${faces.mono};
  --font-geist-sans: ${facetFonts["font-sans"]};
  --font-geist-mono: ${facetFonts["font-mono"]};
  font-family: var(--font-geist-sans);
}`,
  ].join("\n");
}
