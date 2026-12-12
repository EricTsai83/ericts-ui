/**
 * The one set of rules every Facet code well folds by (Usage, a manual
 * install's source file, a stylesheet), worked out from the source alone so
 * the server that tokenizes the parts and the well that sets them agree
 * line for line.
 *
 * A file is read as three parts: the notes it opens on (comment lines
 * before its first import), its leading import block, and the rest, its
 * body. A well shows the body under one muted line standing in for the
 * imports, `import … · show N lines`, when the block runs to
 * `importCollapseMinLines` or more; a shorter block stays as code, since a
 * line that hides two lines saves nothing. One blank line always parts
 * that row from the body. A well capped by a fold kind drops the notes
 * from its excerpt and says so in a band over it; a well longer than its
 * kind's height by more than a quarter is cut at that height and
 * ends on a `show all N lines` row.
 */

/**
 * How many lines a folded well shows, one height per kind of well: a Usage
 * file folds to 28 lines, enough for the component's markup once its
 * imports are collapsed to one line; a manual-install source file and a
 * stylesheet fold to 12, a glimpse of the file under its install step, so
 * a page of several of them stays a list rather than a wall.
 */
export const facetFoldLines = { usage: 28, source: 12, css: 12 } as const;

export type FacetFoldKind = keyof typeof facetFoldLines;

/**
 * Which kinds of well open with Wrap on: a source file, whose cva class
 * strings ran past the well's edge, so its folded excerpt holds whole
 * lines. Its fold counts rows, not source lines, since a broken line
 * takes several (see `getFoldWindow`). Usage and stylesheets open
 * unwrapped.
 */
export const facetFoldWrapped = {
  usage: false,
  source: true,
  css: false,
} as const satisfies Record<FacetFoldKind, boolean>;

/** The shortest import block a well collapses to its one-line row. */
export const importCollapseMinLines = 4;

/** How many lines a fold may grow or shrink by to end on a statement. */
export const foldSlack = 3;

/**
 * How far past its kind's height a view may run and still show whole, as a
 * share of that height: a Usage file of up to 35 lines, a source file or a
 * stylesheet of up to 15. Cutting a file a few lines short of its end hides
 * almost nothing.
 */
export const foldOverrun = 0.25;

/** A code line's height in a well: 13.5px type on a 1.6 line. */
export const facetCodeLineRem = 1.35;

/** A well's top and bottom padding around its code: 14px. */
export const facetCodePadRem = 0.875;

export type FacetSourceParts = {
  /** The file's lines, trailing blank lines trimmed. */
  lines: string[];
  /** Lines of notes the file opens on before its first import; 0 if none. */
  notes: number;
  /**
   * The leading import block's lines, from `notes`, through its last
   * import statement (blank lines between imports included, and a
   * `"use client";` directive over them); 0 if the file opens on anything
   * else.
   */
  imports: number;
  /** Where the body starts: the first line after the imports that is not blank. */
  bodyStart: number;
};

/**
 * Splits a source into its notes, its leading import block and its body.
 * Notes are only comment lines (and blank lines among them) followed by an
 * import, so a stylesheet or a component that opens on its code has none.
 */
export function getFacetSourceParts(source: string): FacetSourceParts {
  const lines = source.trimEnd().split("\n");
  let index = 0;

  while (
    index < lines.length &&
    (lines[index].trim() === "" || /^\s*(\/\/|\/\*|\*)/.test(lines[index]))
  ) {
    index += 1;
  }
  const notes = index > 0 && /^import\s/.test(lines[index] ?? "") ? index : 0;

  index = notes;
  let end = notes;
  while (index < lines.length) {
    if (lines[index].trim() === "") {
      index += 1;
      continue;
    }
    // A file's directive (`"use client";`) heads its import block.
    const directive =
      end === notes && /^["']use [a-z]+["'];?\s*$/.test(lines[index]);
    if (!directive && !/^import\s/.test(lines[index])) break;
    // A statement runs on until the line that ends it.
    while (index < lines.length && !/;\s*$/.test(lines[index])) index += 1;
    index += 1;
    end = index;
  }

  let bodyStart = end;
  while (bodyStart < lines.length && lines[bodyStart].trim() === "") {
    bodyStart += 1;
  }

  return { lines, notes, imports: end - notes, bodyStart };
}

/** Whether a well collapses this many import lines to its one-line row. */
export function collapsesImports(parts: FacetSourceParts) {
  return (
    parts.imports >= importCollapseMinLines &&
    parts.bodyStart < parts.lines.length
  );
}

/**
 * The lines a well shows before anything is opened, as text: the import
 * row and the blank line under it standing in for a collapsed block, then
 * the body; or the file from its imports (a folded well) or its top.
 * `skipsNotes` says the view leaves out the notes, which only a folded
 * well does.
 */
export function getFacetView(
  parts: FacetSourceParts,
  folded: boolean,
): { lines: string[]; skipsNotes: boolean; collapsed: boolean } {
  const skipsNotes = folded && parts.notes > 0;
  const from = skipsNotes ? parts.notes : 0;
  // A block under notes the view keeps is not the file's head.
  const collapsed = collapsesImports(parts) && from === parts.notes;

  if (collapsed) {
    return {
      lines: ["import …", "", ...parts.lines.slice(parts.bodyStart)],
      skipsNotes,
      collapsed,
    };
  }

  return { lines: parts.lines.slice(from), skipsNotes, collapsed };
}

/** Whether a view of this many lines is cut at this kind's height. */
export function foldsAt(kind: FacetFoldKind, viewLines: number) {
  return viewLines > Math.round(facetFoldLines[kind] * (1 + foldOverrun));
}

/**
 * How many lines a fold of this kind shows of these lines. Where a
 * top-level statement closes within `foldSlack` lines of the kind's height,
 * the window ends on the blank line after it, so the 24px fade lies on that
 * blank line and the closing line (a component's `}`) stands whole above
 * it; nearest first, the longer window on a tie. Elsewhere it is the kind's
 * height. `statement` says the window ends on a statement, and so has no
 * bottom padding: the blank line is the foot, and no sliver of the next
 * statement shows. A kind that opens wrapped (`facetFoldWrapped`) folds at
 * its height in rows: where a statement closes depends on how its lines
 * break at the well's width, so there is no source line to end on.
 */
export function getFoldWindow(
  kind: FacetFoldKind,
  viewLines: readonly string[],
) {
  const cap = facetFoldLines[kind];
  let best: number = cap;
  let statement = false;
  if (facetFoldWrapped[kind]) return { lines: best, statement };
  let bestDistance = Number.POSITIVE_INFINITY;

  for (let lines = cap - foldSlack; lines <= cap + foldSlack; lines += 1) {
    if (lines < 2 || lines >= viewLines.length) continue;
    const blank = viewLines[lines - 1];
    const closer = viewLines[lines - 2];
    if (blank.trim() !== "" || closer.trim() === "" || /^\s/.test(closer)) {
      continue;
    }
    const distance = Math.abs(lines - cap);
    if (
      distance < bestDistance ||
      (distance === bestDistance && lines > best)
    ) {
      best = lines;
      bestDistance = distance;
      statement = true;
    }
  }

  return { lines: best, statement };
}

/**
 * A fold's height in rem: its lines between the top and bottom padding, so
 * an excerpt of exactly that many lines fits whole, padding and all; one
 * that ends on a statement drops the bottom padding (see `getFoldWindow`).
 */
export function getFoldHeightRem({
  lines,
  statement,
}: {
  lines: number;
  statement: boolean;
}) {
  return (statement ? 1 : 2) * facetCodePadRem + lines * facetCodeLineRem;
}
