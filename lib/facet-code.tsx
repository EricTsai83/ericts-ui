import { highlight } from "fumadocs-core/highlight";

import { facetWellColorReplacements } from "@/lib/facet-code-colors";
import { cn } from "@/lib/utils";
import { facetCodeType } from "@/components/facet-code-panel";

/**
 * Source tokenized on the server in the site's two Shiki themes, for a
 * Facet code well: set in the well's type, with the well's top and bottom
 * padding, and its lines bringing their own side padding (Shiki's `.line`).
 * Token colors are held to 4.5:1 on the well (`facetWellColorReplacements`).
 */
export function highlightFacetCode(source: string, lang: "css" | "tsx") {
  return highlight(source.trimEnd(), {
    lang,
    defaultColor: false,
    colorReplacements: facetWellColorReplacements,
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
