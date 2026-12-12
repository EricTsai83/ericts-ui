"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button as FacetButton } from "@/registry/facet/ui/button";

/** The note line as a disclosure: what it opens, and how many lines. */
export type FacetCappedDisclosure = {
  /** What the left-out lines are: "import …". */
  label: string;
  lines: number;
};

/** What a capped well shows above its excerpt: the lines the fold left out. */
export type FacetCappedNote = {
  /** One muted line in the code's type: "import … · 3 lines". */
  label: ReactNode;
  /**
   * Its wording as the disclosure, which says what it does: "import … ·
   * show 3 lines", "hide 3 lines" once open. Without it the label stands.
   */
  disclosure?: FacetCappedDisclosure;
  /** The class that sets it on the code's grid. */
  className: string;
};

/**
 * The scrolling body of a code well capped at `maxHeight`. `folded`, when
 * given, is what the capped well shows in place of `children` (the file
 * from its first import, say), under `note`, a line saying what it left
 * out above.
 *
 * While the cap clips the excerpt, its foot fades over 24px, about the
 * bottom padding and one line, and a grooved footer
 * tray under the code, cut like a card's footer, holds a "Show all N
 * lines" button, so the cut reads as more to come rather than a clipped
 * file and the button never sits on the code it hides. Expanded, the cap
 * and the fade go and the button's label turns over.
 *
 * When the excerpt fits and the only lines out of view are the ones the
 * note counts, there is no tray and no fade: the note line is itself the
 * disclosure, a ghost row with a chevron that sets the left-out lines out
 * in place above the excerpt and folds them away again. The excerpt ends
 * on its closing lines at full contrast.
 *
 * Whether the cap clips starts from `clipped`, worked out on the server
 * from the line counts, so a well that fits never flashes a fade on load;
 * it is measured again whenever the well or its code changes size (a
 * wrapped long line can make an excerpt outgrow the cap). The well scrolls
 * sideways either way.
 */
export function FacetCappedCode({
  lineCount,
  maxHeight,
  clipped: clippedByLines,
  folded,
  note,
  children,
}: {
  lineCount: number;
  /** A CSS length; the fold heights live in `facetFoldLines`. */
  maxHeight: string;
  /** Whether the capped view's lines outnumber the cap's. */
  clipped: boolean;
  folded?: ReactNode;
  note?: FacetCappedNote;
  children: ReactNode;
}) {
  const [expanded, setExpanded] = useState(false);
  const [clipped, setClipped] = useState(clippedByLines);
  const scrollRef = useRef<HTMLDivElement>(null);
  const id = useId();

  useEffect(() => {
    const scroller = scrollRef.current;
    if (expanded || !scroller) return;

    const measure = () => {
      setClipped(scroller.scrollHeight - scroller.clientHeight > 1);
    };
    const observer = new ResizeObserver(measure);
    observer.observe(scroller);
    for (const child of scroller.children) observer.observe(child);
    measure();

    return () => observer.disconnect();
  }, [expanded]);

  // The note opens the left-out lines in place when nothing else is hidden.
  const disclosure = note !== undefined && folded !== undefined && !clipped;
  const capped = !expanded;
  let body: ReactNode;

  if (disclosure) {
    body = (
      <>
        <div className={note.className}>
          <button
            type="button"
            aria-expanded={expanded}
            aria-controls={id}
            onClick={() => setExpanded((value) => !value)}
            // A 28px row on the note's 21.6px line, the 6.4px over it taken
            // back above and below, so the hit area grows and the line
            // stays on the code's grid.
            className="-mx-2 -my-[0.2rem] inline-flex min-h-7 items-center gap-1.5 px-2 text-muted-foreground transition-colors outline-none hover:bg-accent/50 hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-solid"
          >
            {note.disclosure
              ? `${note.disclosure.label} · ${expanded ? "hide" : "show"} ${note.disclosure.lines} lines`
              : note.label}
            <ChevronDown
              aria-hidden="true"
              className={cn(
                "size-3.5 shrink-0 transition-transform duration-150 motion-reduce:transition-none",
                expanded && "rotate-180",
              )}
            />
          </button>
        </div>
        {expanded ? <div className="[&_pre]:pt-0">{children}</div> : folded}
      </>
    );
  } else if (expanded) {
    body = children;
  } else if (note && folded !== undefined) {
    body = (
      <>
        <p className={cn(note.className, "text-muted-foreground")}>
          {note.label}
        </p>
        {folded}
      </>
    );
  } else {
    body = folded ?? children;
  }

  return (
    <>
      <div className="relative">
        <div
          ref={scrollRef}
          id={id}
          data-code-scroll=""
          className="[scrollbar-width:thin] overflow-auto"
          style={capped ? { maxHeight } : undefined}
        >
          {body}
        </div>
        {capped && clipped ? (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-6 bg-linear-to-t from-(--bevel-code-floor)"
          />
        ) : null}
      </div>
      {clipped ? (
        <div className="flex h-10 items-center justify-center bevel-groove">
          <FacetButton
            variant="outline"
            size="xs"
            aria-expanded={expanded}
            aria-controls={id}
            className="bg-card"
            onClick={() => setExpanded((value) => !value)}
          >
            {expanded ? "Show less" : `Show all ${lineCount} lines`}
            <ChevronDown
              data-icon="inline-end"
              aria-hidden="true"
              className={cn(expanded && "rotate-180")}
            />
          </FacetButton>
        </div>
      ) : null}
    </>
  );
}
