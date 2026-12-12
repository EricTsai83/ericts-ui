import { Fragment, type CSSProperties, type ReactNode } from "react";
import { FileCode } from "lucide-react";

import { cn } from "@/lib/utils";
import {
  FacetCappedCode,
  type FacetCappedDisclosure,
} from "@/components/facet-capped-code";
import { FacetCodeEdges } from "@/components/facet-code-edges";
import { CopyButton } from "@/registry/base/ui/copy-button";

/**
 * The one code well Facet's section draws, wherever code sits on a page: the
 * install command, a usage snippet, a file to copy. One sunk well, a label on
 * its top lip beside Copy, the code at 13.5px in the mono. A well this long
 * takes the narrow facets so its cast stays a lip, not a slab. It takes no
 * input, so its edge is the border's rather than a field's 3:1 edge: in dark
 * the brighter field edge drew a pale outline round the well and read as a
 * bordered box, where the shaded walls inside the border's edge read as
 * sunk. In the light its shaded walls are paler still: at full strength they
 * ran the length of an 860px block as a grey bracket, the darkest edge on
 * the page; at 0.16 with a cast they still outweighed the demo stage the
 * code documents, so they sit at about half that with no cast, as near the
 * page as the dark well's are. The parts are exported for a
 * well whose top lip holds controls of its own.
 */
/** The code's own type in a well: 13.5px in the mono. */
export const facetCodeType = "font-mono text-[0.84375rem]/[1.6]";

export const facetCodeWell = {
  root: "group/well relative max-w-full min-w-0 bevel-field bg-(--bevel-code-floor) [--bevel:var(--bevel-xs)] not-dark:[--bevel-bottom:oklch(0.2_0.02_268/0.09)] not-dark:[--bevel-cast:transparent] not-dark:[--bevel-right:oklch(0.2_0.02_268/0.07)] [--input:var(--border)]",
  /** 44px, so the 28px Copy sits 8px from its top and bottom. */
  header:
    "flex h-11 items-center gap-2 border-b ps-4 pe-12 font-mono text-xs text-muted-foreground group-has-[[data-wrap-toggle]]/well:pe-24",
  body: `px-4 py-3.5 ${facetCodeType}`,
  copy: "absolute top-2 right-3 z-10 size-7",
} as const;

/**
 * A labelled well of code with a Copy button. `highlighted` is the source
 * already tokenized on the server, set without padding of its own; without
 * it the source is set as plain text. Lines keep their indentation and
 * scroll: a 20px fade on an edge while code is hidden past it says a line
 * runs on, since a phone hides the scrollbar until a drag, and a Wrap
 * toggle beside Copy, shown only then, breaks the lines at the well's width
 * with their continuations hanging under their indent. A well capped by
 * `fold` that clips its code fades at its foot above a grooved footer tray
 * whose button shows every line; one whose excerpt fits opens what the
 * fold left out from its note line instead. Copy is the one icon key at the lip's far end,
 * the same on every well, Wrap immediately before it; `copyLabel` is its
 * accessible name and says what it copies ("Copy components/ui/button.tsx").
 * A path too long for the lip breaks after a slash onto a second line
 * rather than being cut, since a path cut to its first letters names no
 * file. `lineNumbers` sets each line's number in a gutter
 * before it (hidden while wrapped, where a number would break the hanging
 * indent). A well given a `fold` is capped at that kind's height
 * (`facetFoldLines`), and given a `preview` too it shows that part of the
 * file until it is expanded, under its `note` on what the fold left out
 * and numbered from its `startLine`; expanded, it shows the file in order.
 * Copy always copies the whole source.
 */
/**
 * How many lines a folded well shows, one height per kind of well: a Usage
 * file folds to 28 lines, enough for the component's markup once its
 * imports are collapsed to one line; a manual-install source file and a
 * stylesheet fold to 12, a glimpse of the file under its install step, so
 * a page of several of them stays a list rather than a wall. A note line
 * over a folded view counts as one of the lines.
 */
export const facetFoldLines = { usage: 28, source: 12, css: 12 } as const;

export type FacetFoldKind = keyof typeof facetFoldLines;

/** How many lines a fold may grow or shrink by to end on a statement. */
const foldSlack = 3;

/**
 * How many lines a fold of this kind shows of these lines (the note line
 * first, where there is one). Where a top-level statement closes within
 * `foldSlack` lines of the kind's height, the window ends on the blank
 * line after it, so the 24px fade lies on that blank line and the closing
 * line (a component's `}`) stands whole above it; nearest first, the
 * longer window on a tie. Elsewhere it is the kind's height. `statement`
 * says the window ends on a statement, and so has no bottom padding: the
 * blank line is the foot, and no sliver of the next statement shows.
 */
function getFoldLines(kind: FacetFoldKind, viewLines: readonly string[]) {
  const cap = facetFoldLines[kind];
  let best: number = cap;
  let statement = false;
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
 * A fold's height: its lines of 21.6px between the 14px top and bottom
 * padding, so an excerpt of exactly that many lines fits whole, padding
 * and all, and draws no fade; one that ends on a statement drops the
 * bottom padding (see `getFoldLines`).
 */
function getFoldHeight({
  lines,
  statement,
}: {
  lines: number;
  statement: boolean;
}) {
  return `${(statement ? 1 : 2) * 0.875 + lines * 1.35}rem`;
}

/** The note over a folded view: one line in the code's own type. */
const foldNoteClassName = cn(facetCodeType, "px-4 pt-3.5 text-pretty");

/**
 * A folded well's excerpt, set under the note line (see `FacetCappedCode`),
 * so it drops its own top padding to sit on the note's grid.
 */
function FoldedView({
  lineNumbers,
  startLine,
  children,
}: {
  lineNumbers: boolean;
  startLine: number;
  children: ReactNode;
}) {
  return (
    <div className="[&_pre]:pt-0">
      <Numbered enabled={lineNumbers} startLine={startLine}>
        {children}
      </Numbered>
    </div>
  );
}

const lineNumberClassName =
  "[counter-reset:line_var(--line-start,0)] [&_.line]:[counter-increment:line] [&_.line]:before:me-[2ch] [&_.line]:before:inline-block [&_.line]:before:w-[3ch] [&_.line]:before:text-end [&_.line]:before:text-muted-foreground/60 [&_.line]:before:content-[counter(line)] in-data-wrapped:[&_.line]:before:hidden";

function Numbered({
  enabled,
  startLine = 1,
  children,
}: {
  enabled: boolean;
  startLine?: number;
  children: ReactNode;
}) {
  if (!enabled) return children;
  return (
    <div
      className={lineNumberClassName}
      style={{ "--line-start": startLine - 1 } as CSSProperties}
    >
      {children}
    </div>
  );
}

/**
 * A folded well's excerpt, where it starts, how many lines it runs, and
 * what it left out.
 */
export type FacetFoldPreview = {
  highlighted: ReactNode;
  startLine: number;
  lineCount: number;
  note: ReactNode;
  /**
   * What the note line says when it is itself the disclosure (the excerpt
   * fits, and only the left-out lines are hidden): what it left out and
   * how many lines, read as "import … · show 10 lines".
   */
  disclosure?: FacetCappedDisclosure;
};

export function FacetCodePanel({
  label,
  icon,
  source,
  highlighted,
  copyLabel,
  copyTitle = "Copy code",
  fold,
  preview,
  lineNumbers = false,
  className,
}: {
  label: ReactNode;
  /** Before the label; a file icon unless given. */
  icon?: ReactNode;
  source: string;
  highlighted?: ReactNode;
  copyLabel: string;
  copyTitle?: string;
  /** Caps the well at this kind's fold height, with a key to show all. */
  fold?: FacetFoldKind;
  /**
   * What a folded well shows until expanded: an excerpt, its first line's
   * number in the file, and a note on what the fold left out above it.
   */
  preview?: FacetFoldPreview;
  /** Numbers the lines in a gutter. */
  lineNumbers?: boolean;
  className?: string;
}) {
  const sourceLines = source.trimEnd().split("\n");
  const lineCount = sourceLines.length;
  // What the fold shows before it is expanded: the note and the excerpt,
  // or the file from its top.
  const viewLines = preview
    ? ["// note", ...sourceLines.slice(preview.startLine - 1)]
    : sourceLines;
  const foldWindow = fold
    ? getFoldLines(fold, viewLines)
    : { lines: 0, statement: false };

  return (
    <div className={cn(facetCodeWell.root, className)}>
      <p
        className={cn(
          facetCodeWell.header,
          // Grows to a second line for a long path; one line is 44px tall.
          "h-auto min-h-11 items-start py-3.5",
        )}
      >
        {icon ?? (
          <FileCode
            className="size-3.5 shrink-0 translate-y-px"
            aria-hidden="true"
          />
        )}
        <span className="min-w-0">
          {typeof label === "string" ? breakAfterSlashes(label) : label}
        </span>
      </p>
      <FacetCodeEdges wrappable>
        {fold ? (
          <FacetCappedCode
            lineCount={lineCount}
            maxHeight={getFoldHeight(foldWindow)}
            clipped={
              (preview ? preview.lineCount + 1 : lineCount) > foldWindow.lines
            }
            note={
              preview
                ? {
                    label: preview.note,
                    disclosure: preview.disclosure,
                    className: foldNoteClassName,
                  }
                : undefined
            }
            folded={
              preview ? (
                <FoldedView
                  lineNumbers={lineNumbers}
                  startLine={preview.startLine}
                >
                  {preview.highlighted}
                </FoldedView>
              ) : undefined
            }
          >
            <Numbered enabled={lineNumbers}>
              {highlighted ?? (
                <pre className={facetCodeWell.body}>
                  <code>{source}</code>
                </pre>
              )}
            </Numbered>
          </FacetCappedCode>
        ) : highlighted ? (
          <div
            data-code-scroll=""
            className="[scrollbar-width:thin] overflow-auto"
          >
            {highlighted}
          </div>
        ) : (
          <pre
            data-code-scroll=""
            className={cn(
              "[scrollbar-width:thin] overflow-auto",
              facetCodeWell.body,
            )}
          >
            <code>{source}</code>
          </pre>
        )}
      </FacetCodeEdges>
      <CopyButton
        value={source}
        variant="ghost"
        className={facetCodeWell.copy}
        aria-label={copyLabel}
        title={copyTitle}
      />
    </div>
  );
}

/** A path that may break only after a slash, never inside a name. */
function breakAfterSlashes(path: string) {
  const parts = path.split("/");

  return parts.map((part, index) => (
    <Fragment key={index}>
      <span className="whitespace-nowrap">
        {part}
        {index < parts.length - 1 ? "/" : null}
      </span>
      {index < parts.length - 1 ? <wbr /> : null}
    </Fragment>
  ));
}
