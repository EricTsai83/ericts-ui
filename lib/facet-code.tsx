import { highlight } from "fumadocs-core/highlight";

import { facetSyntaxTheme } from "@/lib/facet-code-theme";
import { cn } from "@/lib/utils";
import { facetCodeType } from "@/components/facet-code-panel";

/**
 * Source tokenized on the server for a Facet code well: set in the well's
 * type, with the well's top and bottom padding, and its lines bringing their
 * own side padding (Shiki's `.line`). Tokens take the theme's syntax palette
 * (`facetSyntaxTheme`), which names custom properties rather than colors,
 * so one tokenizing follows the mode the well sits in.
 */
export function highlightFacetCode(source: string, lang: "css" | "tsx") {
  return highlight(source.trimEnd(), {
    lang,
    theme: facetSyntaxTheme,
    components: {
      pre: ({ className, ...props }) => (
        <pre
          {...props}
          className={cn(className, "w-max min-w-full py-3.5", facetCodeType)}
        />
      ),
    },
  });
}
