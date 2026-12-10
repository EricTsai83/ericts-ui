import type { ReactNode } from "react";

import { facetType } from "@/lib/facet-type";
import { registryStyleSurfaces } from "@/lib/registry-style-surfaces";
import { cn } from "@/lib/utils";

/**
 * The specimen sheet under a Facet component's demo: the component laid out
 * by what changes it, one row per axis (variants, sizes, states), each part
 * captioned in mono with the prop or state that produced it. The demo above
 * shows the component in use; the sheet lets a reader compare. Rows are set
 * apart by space, not rules: the facets already draw every edge on the page.
 *
 * A row is a heading over a plate: the same faint grid the demo's stage is
 * drawn on, so every part has a surface for its facets and cast to land on.
 * Specimens hang from the plate's top line, each captioned just under its
 * own box, so a short part never sits a tall neighbour's height above its
 * name; a sizes row seats its parts on one floor instead, so the step reads
 * as height. Rows sit 48px apart, the gap between every section of the page.
 */
export function SpecimenSheet({ children }: { children: ReactNode }) {
  return (
    <section
      id="specimens"
      aria-labelledby="specimens-heading"
      className="scroll-mt-14"
      data-slot="specimen-sheet"
    >
      <h2 id="specimens-heading" className="sr-only">
        Specimens
      </h2>
      <div className="flex flex-col gap-12">{children}</div>
    </section>
  );
}

/** The anchor a row's heading is linked by from the page header. */
export function specimenRowId(title: string) {
  return `specimen-${title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")}`;
}

/**
 * One axis of the sheet: a heading and a line on what the row shows, set
 * across the row above its plate of specimens, which sit on a shared column
 * rhythm (every specimen at least 7rem wide) so captions line up from row to
 * row. A specimen never shrinks below its own content, so a wide part (a
 * 208px input, a dialog) wraps to the next line rather than sliding under
 * its neighbour, and the 24px gap leaves room for a focus ring.
 */
export function SpecimenRow({
  title,
  description,
  align = "start",
  className,
  children,
}: {
  title: string;
  description?: ReactNode;
  /**
   * `start` hangs every specimen from the row's top line; `end` seats them on
   * one floor with their captions on one baseline, for a sizes row.
   */
  align?: "start" | "end";
  /** Classes for the stage, e.g. to stack specimens or change the gap. */
  className?: string;
  children: ReactNode;
}) {
  return (
    <div
      id={specimenRowId(title)}
      className="scroll-mt-14 px-4 sm:px-8 lg:px-12"
    >
      <div className="mb-5 flex flex-col gap-1">
        <h3
          data-specimen-title=""
          className="text-xl font-semibold tracking-tight"
        >
          {title}
        </h3>
        {description ? (
          <p className={cn(facetType.body, "max-w-[62ch] text-foreground/75")}>
            {description}
          </p>
        ) : null}
      </div>
      <div
        className={cn(
          "flex flex-wrap items-stretch gap-x-6 gap-y-8 border p-6 sm:p-8 [&>figure]:min-w-min [&>figure]:flex-[1_1_7rem]",
          registryStyleSurfaces.facet.stage,
          align === "end" && "[&>figure]:justify-end",
          className,
        )}
      >
        {children}
      </div>
    </div>
  );
}

/**
 * One part hung from the row's top line, captioned 12px under its own box (in
 * a sizes row the part and its caption sit down on the row's floor). `forced` marks a state set by hand
 * (a pressed or focused look shown at rest): the part is taken out of the
 * tab order and the accessibility tree, since it only looks like the state,
 * and the caption says which state it is.
 */
export function Specimen({
  label,
  forced = false,
  captionTop = false,
  className,
  children,
}: {
  label: ReactNode;
  forced?: boolean;
  /**
   * Caption over the part, for a pair whose footprints differ by a whole
   * popup (closed and open): a caption at the foot of the taller one would
   * hang a popup's height below the trigger it names.
   */
  captionTop?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <figure
      className={cn(
        "flex min-w-0 flex-col items-start justify-start gap-3",
        className,
      )}
    >
      {forced ? (
        <div inert aria-hidden="true" className="contents">
          {children}
        </div>
      ) : (
        children
      )}
      <figcaption
        className={cn(
          captionTop && "order-first",
          "font-mono text-[0.8125rem] tracking-[0.01em] text-muted-foreground lowercase",
        )}
      >
        {label}
      </figcaption>
    </figure>
  );
}

/**
 * A dashed box over a frameless part (a ghost or link button, a toggle at
 * rest), drawn where its hit area is, so the part has an edge its caption
 * aligns to; the same mark the select sheet uses for a covered trigger.
 */
export function HitArea({ children }: { children: ReactNode }) {
  return (
    <span className="relative inline-flex">
      {children}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 outline-1 -outline-offset-1 outline-muted-foreground/60 outline-dashed"
      />
    </span>
  );
}

/**
 * One popup tile holding a row per state, each row labelled to its right on
 * a leader line, the way the intro's anatomy diagram names parts. A menu row
 * is not a tile of its own, so the states of a list's rows are shown inside
 * one list rather than as a stack of one-row popups. The tile is drawn as a
 * backdrop spanning every row, 4px proud of them as a list's padding is.
 */
export function AnnotatedRows({
  tileClassName,
  rowsClassName,
  rows,
}: {
  /** The popup recipe the rows sit in, e.g. the list's surface classes. */
  tileClassName: string;
  /** Width and other classes for the rows' column. */
  rowsClassName?: string;
  rows: readonly { label: string; node: ReactNode }[];
}) {
  return (
    <div
      inert
      aria-hidden="true"
      className="grid grid-cols-[auto_auto] items-center p-1"
    >
      <div
        className={cn(
          tileClassName,
          "pointer-events-none -m-1 self-stretch p-0",
        )}
        style={{ gridColumn: 1, gridRow: `1 / span ${rows.length}` }}
      />
      {rows.map((row, index) => (
        <div
          key={row.label}
          className={cn("relative", rowsClassName)}
          style={{ gridColumn: 1, gridRow: index + 1 }}
        >
          {row.node}
        </div>
      ))}
      {rows.map((row, index) => (
        <div
          key={row.label}
          className="flex items-center gap-2 ps-2"
          style={{ gridColumn: 2, gridRow: index + 1 }}
        >
          <span aria-hidden="true" className="h-px w-6 bg-border" />
          <span className="font-mono text-[0.8125rem] tracking-[0.01em] whitespace-nowrap text-muted-foreground lowercase">
            {row.label}
          </span>
        </div>
      ))}
    </div>
  );
}
