import type { CSSProperties } from "react";
import { highlightHast, type HighlightOptions } from "fumadocs-core/highlight";
import { toHtml } from "hast-util-to-html";

import { facetCodeType, type FacetWellCode } from "@/lib/code-model";
import { cn } from "@/lib/utils";

/**
 * The GitHub themes' token colors that fall short of 4.5:1 on a Facet code
 * well (`--muted`: cream in light, graphite in dark), each replaced by the
 * same hue darkened (light) or lifted (dark) until it holds 4.5:1. Comments,
 * keywords, tags, variables and links in light; comments in dark. Shiki
 * applies them per theme to the code in a Facet code well
 * (`facetCodeColors`).
 */
const facetWellColorReplacements = {
  "github-light": {
    "#6a737d": "#59616b",
    "#d73a49": "#b62a3a",
    "#22863a": "#1b6f30",
    "#e36209": "#9e420b",
    "#0366d6": "#025cc2",
  },
  "github-dark": {
    "#6a737d": "#7d8590",
  },
};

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
 * Only the whole file is sent: the well cuts the parts the fold rules
 * (`lib/facet-code-fold.ts`) set apart from it where it renders
 * (`sliceFacetCode`), so a part reads its lines in the file's context and
 * the page carries each file once rather than once for every part it is
 * folded into. The lines go as one HTML string and the `pre` as its
 * attributes, plain data the well can cut in the browser.
 */
export async function highlightFacetWell(
  source: string,
  lang: "css" | "tsx",
): Promise<FacetWellCode> {
  const code = source.trimEnd();
  const indents = code
    .split("\n")
    .map((line) => /^ */.exec(line)?.[0].length ?? 0);

  const root = await highlightHast(code, {
    lang,
    ...facetCodeColors,
    transformers: [
      {
        line(node, line) {
          const indent = indents[line - 1] ?? 0;
          if (indent > 0) {
            node.properties.style = `--code-indent:${indent}ch`;
          }
          node.children = groupCodeRuns(node.children);
        },
      },
    ],
  });

  const pre = root.children.find(
    (node): node is CodeElement => node.type === "element",
  );
  const codeElement = pre?.children.find(
    (node): node is CodeElement => node.type === "element",
  );
  if (pre?.tagName !== "pre" || codeElement?.tagName !== "code") {
    throw new Error("Shiki set a well's code outside a pre > code.");
  }

  // Shiki names the attributes as HTML does, not as hast's properties.
  const { class: className, style, tabindex } = pre.properties;

  return {
    pre: {
      className: cn(
        Array.isArray(className)
          ? className.join(" ")
          : String(className ?? ""),
        "w-max min-w-full py-3.5",
        facetCodeType,
      ),
      style: parseStyle(String(style ?? "")),
      tabIndex: Number(tabindex ?? 0),
    },
    // toHtml escapes source text, including HTML-looking code samples.
    html: toHtml(codeElement.children),
  };
}

/** A `style` attribute's declarations, as React takes them. */
function parseStyle(style: string): CSSProperties {
  const declarations: Record<string, string> = {};

  for (const declaration of style.split(";")) {
    const colon = declaration.indexOf(":");
    if (colon < 1) continue;
    declarations[declaration.slice(0, colon).trim()] = declaration
      .slice(colon + 1)
      .trim();
  }

  return declarations;
}

type CodeTransformer = NonNullable<HighlightOptions["transformers"]>[number];
type CodeLine = Parameters<NonNullable<CodeTransformer["line"]>>[0];
type CodeLineContent = CodeLine["children"][number];
/** A hast element; a tokenized line is one. */
type CodeElement = CodeLine;

/**
 * A tokenized line's tokens with every run between its spaces grouped in
 * one `[data-code-run]` span, a token that holds a space split at it, each
 * piece keeping its token's color. Wrapped (`FacetCodeEdges`), a run is set
 * as one unit, so `text-[0.78125rem]` or `aria-invalid:border-destructive`
 * is never broken after its hyphen; only a run wider than the well breaks
 * inside itself. Unwrapped, the groups are plain inline spans.
 *
 * A run of one token takes the marker on its own span rather than a second
 * span around it, and the spaces between runs drop their token's color,
 * which draws nothing on a space. A well's markup is most of an item page's
 * payload, and these cut it by about a third. A space keeps a span of its
 * own: set straight in a wrapped line, between the runs' inline blocks,
 * Chrome breaks the line a word earlier than it does around a span.
 */
export function groupCodeRuns(tokens: CodeLineContent[]): CodeLineContent[] {
  const grouped: CodeLineContent[] = [];
  let run: CodeLineContent[] = [];
  const closeRun = () => {
    if (run.length === 0) return;
    const [only] = run;
    // Named as the attribute, not as hast's `dataCodeRun`: Fumadocs sets a
    // `code` whose spans carry only class, style and `data-*` names as one
    // HTML string, where a camelCased name has it build every space and run
    // of the file as its own element in the RSC payload.
    grouped.push(
      run.length === 1 && only?.type === "element"
        ? { ...only, properties: { ...only.properties, "data-code-run": "" } }
        : {
            type: "element",
            tagName: "span",
            properties: { "data-code-run": "" },
            children: run,
          },
    );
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
      if (/^\s/.test(piece)) {
        closeRun();
        grouped.push({
          type: "element",
          tagName: "span",
          properties: {},
          children: [{ type: "text", value: piece }],
        });
      } else {
        run.push({
          ...token,
          properties: { ...token.properties },
          children: [{ type: "text", value: piece }],
        });
      }
    }
  }
  closeRun();

  return grouped;
}
