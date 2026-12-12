import { highlight } from "fumadocs-core/highlight";

import { collapsesImports, getFacetSourceParts } from "@/lib/facet-code-fold";
import { facetSyntaxTheme } from "@/lib/facet-code-theme";
import { cn } from "@/lib/utils";
import {
  facetCodeType,
  type FacetWellCode,
} from "@/components/facet-code-panel";

/**
 * Source tokenized on the server for a Facet code well: set in the well's
 * type, with the well's top and bottom padding, and its lines bringing their
 * own side padding (Shiki's `.line`). Tokens take the theme's syntax palette
 * (`facetSyntaxTheme`), which names custom properties rather than colors,
 * so one tokenizing follows the mode the well sits in. Each line carries
 * its own indent, in characters, as `--code-indent`, so a wrapped well
 * (`FacetCodeEdges`) hangs a broken line's continuation from it from the
 * first paint, whichever part of the file the well sets out.
 */
export function highlightFacetCode(source: string, lang: "css" | "tsx") {
  const code = source.trimEnd();
  const indents = code
    .split("\n")
    .map((line) => /^ */.exec(line)?.[0].length ?? 0);

  return highlight(code, {
    lang,
    theme: facetSyntaxTheme,
    transformers: [
      {
        line(node, line) {
          const indent = indents[line - 1] ?? 0;
          if (indent > 0) {
            node.properties.style = `--code-indent:${indent}ch`;
          }
        },
      },
    ],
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

/**
 * A source tokenized for `FacetCodePanel`: the whole file, and the parts the
 * fold rules (`lib/facet-code-fold.ts`) may set apart, so every well folds
 * the same way whichever page it sits on. Only the parts a file has are
 * tokenized.
 */
export async function highlightFacetWell(
  source: string,
  lang: "css" | "tsx",
): Promise<FacetWellCode> {
  const parts = getFacetSourceParts(source);
  const { lines, notes, imports, bodyStart } = parts;
  const collapses = collapsesImports(parts);

  const [highlighted, importsCode, body, excerpt] = await Promise.all([
    highlightFacetCode(source, lang),
    collapses
      ? highlightFacetCode(lines.slice(notes, notes + imports).join("\n"), lang)
      : undefined,
    collapses
      ? highlightFacetCode(lines.slice(bodyStart).join("\n"), lang)
      : undefined,
    notes > 0 && !collapses
      ? highlightFacetCode(lines.slice(notes).join("\n"), lang)
      : undefined,
  ]);

  return { highlighted, imports: importsCode, body, excerpt };
}
