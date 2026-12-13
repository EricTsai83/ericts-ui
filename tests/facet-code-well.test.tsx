import type { ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { highlightFacetWell } from "@/lib/facet-code";
import { sliceFacetCode } from "@/lib/facet-code-slice";

const notes = ["// A note on the file.", "// Another line.", ""];
const imports = [
  'import * as React from "react";',
  "import {",
  "  a,",
  '} from "b";',
  "",
  'import { cn } from "@/lib/utils";',
];
const body = ["", "export function A() {", "  return null;", "}"];

/** A well's markup, one string per code line. */
function markupLines(node: ReactNode) {
  const markup = renderToStaticMarkup(<>{node}</>);
  const code = /<code[^>]*>([\s\S]*)<\/code>/.exec(markup)?.[1];

  if (code === undefined) throw new Error("No code element rendered.");

  return code.split("\n");
}

/** A well's text, line by line, as the reader sees it. */
function text(node: ReactNode) {
  return renderToStaticMarkup(<>{node}</>)
    .replace(/<[^>]+>/g, "")
    .replaceAll("&quot;", '"')
    .split("\n");
}

describe("highlightFacetWell", () => {
  it("sends the file once, as plain data: one HTML string", async () => {
    const source = [...notes, ...imports, ...body].join("\n");
    const code = await highlightFacetWell(source, "tsx");

    // Plain data, never an element: the server payload may stream a large
    // element as a lazy reference the browser cannot cut lines from.
    expect(JSON.parse(JSON.stringify(code))).toEqual(code);
    expect(code.html.split("\n")).toHaveLength(13);
    expect(code.html).toContain("data-code-run");
    expect(code.pre.className).toContain("shiki");
    expect(code.pre.style).toHaveProperty("--shiki-light-bg");
    expect(code.pre.tabIndex).toBe(0);

    // Each token carries both modes' colors inline.
    expect(code.html).toMatch(
      /<span style="--shiki-light:#[0-9a-f]+;--shiki-dark:#[0-9a-f]+"/i,
    );
  });

  it("escapes source text that reads as HTML", async () => {
    const code = await highlightFacetWell(
      'const a = "<script>x</script>";',
      "tsx",
    );

    expect(code.html).not.toContain("<script");
    expect(code.html).toContain("&#x3C;script>x&#x3C;/script>");
  });
});

describe("sliceFacetCode", () => {
  it("cuts the import block and the body from the one tokenized file", async () => {
    const source = [...notes, ...imports, ...body].join("\n");
    const code = await highlightFacetWell(source, "tsx");
    const lines = markupLines(sliceFacetCode(code));
    const importBlock = sliceFacetCode(code, 3, 9);
    const rest = sliceFacetCode(code, 10);

    expect(lines).toHaveLength(13);
    expect(text(importBlock)).toEqual(imports);
    expect(text(rest)).toEqual(body.slice(1));
    // Each part is the whole file's own lines, tokenized in its context.
    expect(markupLines(importBlock)).toEqual(lines.slice(3, 9));
    expect(markupLines(rest)).toEqual(lines.slice(10));
  });

  it("sets the cut lines in the well's pre", async () => {
    const code = await highlightFacetWell("a\nb", "tsx");
    const markup = renderToStaticMarkup(<>{sliceFacetCode(code, 1)}</>);

    expect(markup).toMatch(
      /^<pre class="shiki [^"]*w-max[^"]*" style="--shiki-light:[^"]*" tabindex="0"><code>/,
    );
  });
});
