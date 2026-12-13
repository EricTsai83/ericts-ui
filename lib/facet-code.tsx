import { highlight, type HighlightOptions } from "fumadocs-core/highlight";
import { toHtml } from "hast-util-to-html";

import { facetWellColorReplacements } from "@/lib/facet-code-colors";
import { collapsesImports, getFacetSourceParts } from "@/lib/facet-code-fold";
import { cn } from "@/lib/utils";
import {
  facetCodeType,
  type FacetWellCode,
} from "@/components/facet-code-panel";

/**
 * The colors a Facet code well sets code in: the GitHub themes every other
 * code block on the site uses, so a Facet well reads tags, attributes,
 * strings and keywords in the same hues as the rest of ericts/ui. Each token
 * carries both modes' colors (`--shiki-light`, `--shiki-dark`), so one
 * tokenizing follows the mode the well sits in, and the few GitHub colors
 * that fall short of 4.5:1 on the well's floor are deepened
 * (`facetWellColorReplacements`).
 */
export const facetCodeColors = {
  themes: { light: "github-light", dark: "github-dark" },
  defaultColor: false,
  colorReplacements: facetWellColorReplacements,
};

/**
 * Source tokenized on the server for a Facet code well: set in the well's
 * type, with the well's top and bottom padding, and its lines bringing their
 * own side padding (Shiki's `.line`). Tokens take the site's code colors
 * (`facetCodeColors`). Each line carries
 * its own indent, in characters, as `--code-indent`, so a wrapped well
 * (`FacetCodeEdges`) hangs a broken line's continuation from it from the
 * first paint, whichever part of the file the well sets out. Each run of a
 * line between its spaces (`groupCodeRuns`) is grouped in one
 * `[data-code-run]` span, so a wrapped well breaks a line only at a space.
 *
 * The finished tokens reach the client as one HTML string in the `<code>`,
 * as `CompactCodeBlock`'s do, rather than as thousands of React nodes in the
 * RSC payload: about a quarter less to send and to parse, for every page and
 * every prefetch of one. `toHtml` escapes the source text, so code that looks
 * like HTML stays text.
 */
export function highlightFacetCode(source: string, lang: "css" | "tsx") {
  const code = source.trimEnd();
  const indents = code
    .split("\n")
    .map((line) => /^ */.exec(line)?.[0].length ?? 0);

  let html = "";

  return highlight(code, {
    lang,
    ...facetCodeColors,
    transformers: [
      {
        root() {
          html = toHtml(this.code.children);
        },
        line(node, line) {
          const indent = indents[line - 1] ?? 0;
          if (indent > 0) {
            node.properties.style = `--code-indent:${indent}ch`;
          }
          node.children = groupCodeRuns(node.children);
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
      code: (props) => {
        const attributes = { ...props };
        delete attributes.children;

        return (
          <code {...attributes} dangerouslySetInnerHTML={{ __html: html }} />
        );
      },
    },
  });
}

type CodeTransformer = NonNullable<HighlightOptions["transformers"]>[number];
type CodeLine = Parameters<NonNullable<CodeTransformer["line"]>>[0];
type CodeLineContent = CodeLine["children"][number];

/**
 * A tokenized line's tokens with every run between its spaces grouped in
 * one `[data-code-run]` span, a token that holds a space split at it, each
 * piece keeping its token's color. Wrapped (`FacetCodeEdges`), a run is set
 * as one unit, so `text-[0.78125rem]` or `aria-invalid:border-destructive`
 * is never broken after its hyphen; only a run wider than the well breaks
 * inside itself. Unwrapped, the groups are plain inline spans.
 */
export function groupCodeRuns(tokens: CodeLineContent[]): CodeLineContent[] {
  const grouped: CodeLineContent[] = [];
  let run: CodeLineContent[] = [];
  const closeRun = () => {
    if (run.length === 0) return;
    grouped.push({
      type: "element",
      tagName: "span",
      properties: { dataCodeRun: "" },
      children: run,
    });
    run = [];
  };

  for (const token of tokens) {
    const text =
      token.type === "element" &&
      token.children.length === 1 &&
      token.children[0]?.type === "text"
        ? token.children[0].value
        : undefined;
    if (token.type !== "element" || text === undefined) {
      closeRun();
      grouped.push(token);
      continue;
    }

    for (const piece of text.split(/(\s+)/)) {
      if (piece === "") continue;
      const part: CodeLineContent = {
        ...token,
        properties: { ...token.properties },
        children: [{ type: "text", value: piece }],
      };
      if (/^\s/.test(piece)) {
        closeRun();
        grouped.push(part);
      } else {
        run.push(part);
      }
    }
  }
  closeRun();

  return grouped;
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
