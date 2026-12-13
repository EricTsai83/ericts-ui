import { Fragment, type CSSProperties, type ReactNode } from "react";
import { FileCode } from "lucide-react";

import {
  facetFoldWrapped,
  foldsAt,
  getFacetSourceParts,
  getFacetView,
  getFoldHeightRem,
  getFoldWindow,
  type FacetFoldKind,
} from "@/lib/facet-code-fold";
import { sliceFacetCode } from "@/lib/facet-code-slice";
import { cn } from "@/lib/utils";
import { FacetCappedCode } from "@/components/facet-capped-code";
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
  root: "group/well relative max-w-full min-w-0 bevel-field bg-(--bevel-code-floor) [--bevel:var(--bevel-xs)] not-dark:[--bevel-bottom:oklch(0.2_0.02_268/0.09)] not-dark:[--bevel-cast:transparent] not-dark:[--bevel-well-side:oklch(0.2_0.02_268/0.07)] [--input:var(--border)]",
  /** 44px, so the 28px Copy sits 8px from its top and bottom. */
  header:
    "flex h-11 items-center gap-2 border-b ps-4 pe-12 font-mono text-xs text-muted-foreground group-has-[[data-wrap-toggle]]/well:pe-24",
  body: `px-4 py-3.5 ${facetCodeType}`,
  copy: "absolute top-2 right-3 z-10 size-7",
} as const;

/**
 * A source tokenized for a well (`highlightFacetWell`): the whole file, its
 * lines as one HTML string and its `pre` as attributes. The parts the fold
 * rules set apart (its leading import block and the body after it, or, for
 * a file that opens on notes but keeps its imports, the file from its first
 * import) are cut from it here (`sliceFacetCode`).
 */
export type FacetWellCode = {
  pre: { className: string; style: CSSProperties; tabIndex: number };
  /** One line per newline, with no newline inside a line. */
  html: string;
};

/**
 * A labelled well of code with a Copy button. `code` is the source already
 * tokenized on the server (`highlightFacetWell`); without it the source is
 * set as plain text. Lines keep their indentation and scroll: a Wrap toggle
 * beside Copy, shown only while a line runs past the well's edge, breaks
 * the lines at the well's width with their continuations hanging under
 * their indent. Copy is the one icon key at the lip's far end, the same on
 * every well, Wrap immediately before it; `copyLabel` is its accessible
 * name and says what it copies ("Copy components/ui/button.tsx"). A path
 * too long for the lip breaks after a slash onto a second line rather than
 * being cut, since a path cut to its first letters names no file.
 *
 * Every well folds by the one set of rules in `lib/facet-code-fold.ts`,
 * worked out here from the source: a leading import block of 4 lines or
 * more stands as one `import … · show N lines` row, and a well given a
 * `fold` kind that runs past its height is cut there, drops the notes the
 * file opens on (a band says which lines), and ends on a `show all N
 * lines` row (see `FacetCappedCode`). A source file's well opens wrapped
 * (`facetFoldWrapped`), so its excerpt holds whole lines; Wrap unwraps it.
 * Copy always copies the whole source.
 */
export function FacetCodePanel({
  label,
  icon,
  source,
  code,
  copyLabel,
  copyTitle = "Copy code",
  fold,
  className,
}: {
  label: ReactNode;
  /** Before the label; a file icon unless given. */
  icon?: ReactNode;
  source: string;
  code?: FacetWellCode;
  copyLabel: string;
  copyTitle?: string;
  /** Caps the well at this kind's fold height when it runs past it. */
  fold?: FacetFoldKind;
  className?: string;
}) {
  const parts = getFacetSourceParts(source);
  let view = getFacetView(parts, fold !== undefined);
  const folds = fold !== undefined && foldsAt(fold, view.lines.length);
  // A well that shows whole keeps its notes.
  if (!folds && view.skipsNotes) view = getFacetView(parts, false);
  const foldWindow = folds ? getFoldWindow(fold, view.lines) : undefined;

  const lines = (start: number, end?: number) =>
    code
      ? sliceFacetCode(code, start, end)
      : plainCode(parts.lines.slice(start, end));
  const full = lines(0);
  let body: ReactNode = full;
  if (view.collapsed) {
    body = lines(parts.bodyStart);
  } else if (view.skipsNotes) {
    body = lines(parts.notes);
  }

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
      <FacetCodeEdges
        wrappable
        defaultWrapped={fold !== undefined && facetFoldWrapped[fold]}
      >
        <FacetCappedCode
          // A well that sets out the whole file already holds it as its
          // body. Passing that one element as `full` too sends it to the
          // client twice, and RSC dedupes the second into a reference to the
          // first that server rendering resolves to nothing: the well's
          // server HTML comes out empty and hydration fails.
          full={body === full ? undefined : full}
          imports={
            view.collapsed
              ? {
                  code: lines(parts.notes, parts.notes + parts.imports),
                  lines: parts.imports,
                }
              : undefined
          }
          skipped={
            view.skipsNotes
              ? { lines: parts.notes, total: parts.lines.length }
              : undefined
          }
          fold={
            foldWindow
              ? {
                  heightRem: getFoldHeightRem(foldWindow),
                  clipped: view.lines.length > foldWindow.lines,
                  lineCount: parts.lines.length,
                }
              : undefined
          }
        >
          {body}
        </FacetCappedCode>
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

/** Lines set as plain text, for a well given no tokenized code. */
function plainCode(lines: readonly string[]) {
  return (
    <pre className={cn("w-max min-w-full", facetCodeWell.body)}>
      <code>{lines.join("\n")}</code>
    </pre>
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
