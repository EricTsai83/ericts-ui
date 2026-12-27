import type { CSSProperties, ReactNode } from "react";

/**
 * The shapes code takes on its way from the server, where it is read and
 * tokenized (`lib/registry-code.tsx`, `lib/facet-code.tsx`), to the client
 * components that render it. Kept apart from both so neither side imports
 * the other.
 */

/** The code's own type in a Facet well: 13.5px in the mono. */
export const facetCodeType = "font-mono text-[0.84375rem]/[1.6]";

/**
 * A source tokenized for a well (`highlightFacetWell`): the whole file, its
 * lines as one HTML string and its `pre` as attributes. The parts the fold
 * rules set apart (its leading import block and the body after it, or, for
 * a file that opens on notes but keeps its imports, the file from its first
 * import) are cut from it by `sliceFacetCode`.
 */
export type FacetWellCode = {
  pre: { className: string; style: CSSProperties; tabIndex: number };
  /** One line per newline, with no newline inside a line. */
  html: string;
};

export type ComponentCodeLanguage = "css" | "ts" | "tsx";

/** Keep the same source viewport when a file is highlighted inline or on demand. */
export const previewCodeBlockProps = {
  allowCopy: false,
  className: "my-0 rounded-none border-0 bg-transparent shadow-none",
  "data-line-numbers": true,
  viewportProps: { className: "max-h-72 py-4" },
} as const;

/** The visible lines and the integrity-pinned asset for a folded source file. */
export type PreviewHighlight = {
  preview: string;
  url: string;
  integrity: string;
};

export type ComponentCodeFile = {
  name: string;
  language: ComponentCodeLanguage;
  source: string;
  highlighted?: ReactNode;
  previewHighlight?: PreviewHighlight;
  /**
   * Tokenized for a Facet code well, on a Facet page, with the parts the
   * well folds by (`highlightFacetWell`).
   */
  facetCode?: FacetWellCode;
};

export type ComponentCodeVariant = {
  value: string;
  label: string;
  files: ComponentCodeFile[];
};
