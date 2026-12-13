import type { ReactNode } from "react";

import type { FacetWellCode } from "@/components/facet-code-panel";

/**
 * Lines `start` to `end` of a well's tokenized code (`highlightFacetWell`),
 * set in the well's `pre` and `code`. Kept apart from the highlighter so a
 * client component can cut lines without bundling Shiki.
 *
 * The tokens come as one HTML string with a newline between each two lines
 * and none inside a line (Shiki's `.line` spans), so a part of the file is
 * cut at its newlines. They come as a string, not as elements, because
 * React's server payload may stream a large element as a lazy reference the
 * browser resolves later, which cannot be cut where it renders; a string
 * always arrives whole.
 */
export function sliceFacetCode(
  code: FacetWellCode,
  start = 0,
  end?: number,
): ReactNode {
  const html =
    start === 0 && end === undefined
      ? code.html
      : code.html.split("\n").slice(start, end).join("\n");

  return (
    <pre {...code.pre}>
      <code dangerouslySetInnerHTML={{ __html: html }} />
    </pre>
  );
}
