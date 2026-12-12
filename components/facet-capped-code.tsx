"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";

import { facetCodeLineRem } from "@/lib/facet-code-fold";
import { cn } from "@/lib/utils";

/** What a folded well left out above its excerpt: the file's notes. */
export type FacetSkippedNotes = {
  /** How many lines of notes the file opens on. */
  lines: number;
  /** The file's length, which Copy takes whole. */
  total: number;
};

/**
 * One muted mono row in the code's type, the well's one kind of control
 * over its code (the import row, the fold's foot): a 28px hit area on a
 * 21.6px line, the 6.4px over it taken back above and below so the line
 * stays on the code's grid, a chevron after its words and the ring on
 * keyboard focus.
 */
function WellRow({
  open,
  controls,
  onToggle,
  children,
}: {
  open: boolean;
  controls: string;
  onToggle: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-expanded={open}
      aria-controls={controls}
      onClick={onToggle}
      className="-mx-2 -my-[0.2rem] inline-flex min-h-7 items-center gap-1.5 px-2 text-muted-foreground transition-colors outline-none hover:bg-accent/50 hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-solid"
    >
      {children}
      <ChevronDown
        aria-hidden="true"
        className={cn(
          "size-3.5 shrink-0 transition-transform duration-150 motion-reduce:transition-none",
          open && "rotate-180",
        )}
      />
    </button>
  );
}

/** The class that sets a row on the code's grid, in the code's type. */
const rowLineClassName = "px-4 font-mono text-[0.84375rem]/[1.6]";

/**
 * The body of a Facet code well, set by the rules in
 * `lib/facet-code-fold.ts`.
 *
 * `imports`, when given, is a leading import block the well stands one row
 * in for, `import … · show N lines`, one blank line over `children` (the
 * file's body); the row sets the block out in place and reads `hide N
 * lines` while it is open.
 *
 * `fold`, when given, caps the view at its height. While the cap clips the
 * code its foot fades over 24px, and a `show all N lines` row under it, in
 * the import row's style, sets the whole file out in order (`full`); it
 * reads `show less` while open. A capped view that skips the file's notes
 * says so in a band over the code, out of the code's type: `lines 1–52 ·
 * header notes · copy takes all 185`.
 *
 * Whether the cap clips starts from `fold.clipped`, worked out on the
 * server from the line counts, so a well that fits never flashes a fade on
 * load; it is measured again whenever the well or its code changes size (a
 * wrapped long line can make a view outgrow the cap). The well scrolls
 * sideways either way.
 */
export function FacetCappedCode({
  full,
  imports,
  skipped,
  fold,
  children,
}: {
  /** The whole file in order, set when the fold is opened. */
  full: ReactNode;
  imports?: { code: ReactNode; lines: number };
  skipped?: FacetSkippedNotes;
  fold?: {
    /** The cap, in rem, with the import row closed. */
    heightRem: number;
    /** Whether the view's lines outnumber the cap's. */
    clipped: boolean;
    /** The file's length, which the foot row offers to show. */
    lineCount: number;
  };
  children: ReactNode;
}) {
  const [expanded, setExpanded] = useState(false);
  const [importsOpen, setImportsOpen] = useState(false);
  const [clipped, setClipped] = useState(fold?.clipped ?? false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const id = useId();
  const capped = fold !== undefined && !expanded;

  useEffect(() => {
    const scroller = scrollRef.current;
    if (!capped || !scroller) return;

    const measure = () => {
      setClipped(scroller.scrollHeight - scroller.clientHeight > 1);
    };
    const observer = new ResizeObserver(measure);
    observer.observe(scroller);
    for (const child of scroller.children) observer.observe(child);
    measure();

    return () => observer.disconnect();
  }, [capped, importsOpen]);

  let view: ReactNode;
  if (expanded) {
    view = full;
  } else if (imports) {
    view = (
      <>
        <div className={cn(rowLineClassName, "pt-3.5")}>
          <WellRow
            open={importsOpen}
            controls={`${id}-imports`}
            onToggle={() => setImportsOpen((value) => !value)}
          >
            {`import … · ${importsOpen ? "hide" : "show"} ${imports.lines} lines`}
          </WellRow>
        </div>
        <div id={`${id}-imports`} className="[&_pre]:py-0">
          {importsOpen ? imports.code : null}
        </div>
        {/* One blank line between the row (or the block) and the body. */}
        <div className="[&_pre]:pt-[1.35rem]">{children}</div>
      </>
    );
  } else {
    view = children;
  }

  // An open import block adds its lines to the cap, so the body keeps the
  // lines it showed.
  const heightRem =
    fold && imports && importsOpen
      ? fold.heightRem + imports.lines * facetCodeLineRem
      : fold?.heightRem;

  return (
    <>
      {skipped && capped ? (
        <p className="bg-foreground/[0.035] px-4 py-1.5 font-mono text-xs text-muted-foreground">
          {`lines 1–${skipped.lines} · header notes · copy takes all ${skipped.total}`}
        </p>
      ) : null}
      <div className="relative">
        <div
          ref={scrollRef}
          id={id}
          data-code-scroll=""
          className="[scrollbar-width:thin] overflow-auto"
          style={capped ? { maxHeight: `${heightRem}rem` } : undefined}
        >
          {view}
        </div>
        {capped && clipped ? (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-6 bg-linear-to-t from-(--bevel-code-floor)"
          />
        ) : null}
      </div>
      {fold && (clipped || expanded) ? (
        <div className={cn(rowLineClassName, "pt-1 pb-2.5")}>
          <WellRow
            open={expanded}
            controls={id}
            onToggle={() => setExpanded((value) => !value)}
          >
            {expanded ? "show less" : `show all ${fold.lineCount} lines`}
          </WellRow>
        </div>
      ) : null}
    </>
  );
}
