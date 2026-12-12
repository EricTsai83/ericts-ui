import type { HighlightOptions } from "fumadocs-core/highlight";

import {
  getFacetSyntaxVariable,
  type FacetSyntaxRole,
} from "@/lib/facet-theme";

/** A theme Shiki takes as an object, as `highlight` accepts it. */
type ShikiTheme = Exclude<
  Extract<HighlightOptions, { theme: unknown }>["theme"],
  string
>;

const color = (role: FacetSyntaxRole) => `var(${getFacetSyntaxVariable(role)})`;

/**
 * The Shiki theme a Facet code well tokenizes with. It names no color of
 * its own: each scope reads one role of the theme's syntax palette
 * (`facetSyntax`) from a custom property the Facet scope declares, so one
 * tokenizing serves light and dark, and the well follows the mode it sits
 * in. Anything no rule names is set in the plain ink.
 *
 * TextMate picks the rule whose selector matches a token's innermost scope
 * most closely, so a string's quotes (`punctuation.definition.string`) stay
 * with the string, a stylesheet's `@` with its at-rule, and `new` or
 * `typeof` with the keywords, while other punctuation and operators recede.
 */
export const facetSyntaxTheme: ShikiTheme = {
  name: "facet-syntax",
  type: "dark",
  colors: {
    "editor.foreground": "var(--foreground)",
    "editor.background": "transparent",
  },
  tokenColors: [
    {
      scope: [
        "comment",
        "punctuation",
        "meta.brace",
        "keyword.operator",
        "storage.type.function.arrow",
      ],
      settings: { foreground: color("punctuation") },
    },
    {
      scope: [
        "keyword",
        "storage",
        "variable.language",
        "keyword.operator.new",
        "keyword.operator.expression",
        "keyword.control.at-rule punctuation.definition.keyword",
      ],
      settings: { foreground: color("keyword") },
    },
    {
      scope: ["string", "punctuation.definition.string"],
      settings: { foreground: color("string") },
    },
    {
      scope: [
        "entity.name.tag",
        "entity.other.attribute-name",
        "support.type.property-name",
      ],
      settings: { foreground: color("tag") },
    },
    {
      scope: ["support.class.component"],
      settings: { foreground: color("component") },
    },
    {
      scope: [
        "constant.numeric",
        "constant.language",
        "constant.character",
        "constant.other",
        "keyword.other.unit",
        "support.constant",
      ],
      settings: { foreground: color("literal") },
    },
  ],
};
