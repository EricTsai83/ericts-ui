import {
  Children,
  isValidElement,
  type CSSProperties,
  type ReactNode,
} from "react";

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
 * Specimens sit on one floor, each captioned just under its own box, so
 * every caption in a row shares a baseline and a short part still sits
 * right above its name; a pair whose footprints differ by a whole popup
 * captions over the part instead and hangs from the top line. Rows sit 48px
 * apart, the gap between every section of the page.
 *
 * Every row of a sheet shares one set of column lines: as many equal
 * columns as its fullest row has specimens (or `columns`), so a part in a
 * shorter row stands under the part in the same column above it, and the
 * columns past a short row's end stay empty.
 */
export function SpecimenSheet({
  columns,
  children,
}: {
  /** Column count for every row; by default the fullest row's count. */
  columns?: number;
  children: ReactNode;
}) {
  const style = {
    "--specimen-columns": columns ?? fullestRow(children),
  } as CSSProperties;

  return (
    <section
      id="specimens"
      aria-labelledby="specimens-heading"
      className="scroll-mt-14"
      data-slot="specimen-sheet"
      style={style}
    >
      <h2 id="specimens-heading" className="sr-only">
        Specimens
      </h2>
      <div className="flex flex-col gap-12">{children}</div>
    </section>
  );
}

/**
 * The most specimens any row of the sheet lays out in its columns. A row
 * with its own grid, or a compact plate, keeps its own layout and is not
 * counted.
 */
function fullestRow(children: ReactNode) {
  let fullest = 1;

  Children.forEach(children, (child) => {
    if (!isValidElement<SpecimenRowProps>(child) || child.type !== SpecimenRow)
      return;
    const { className, compact, children: specimens } = child.props;
    if (compact || /\bgrid\b/.test(className ?? "")) return;
    fullest = Math.max(fullest, Children.toArray(specimens).length);
  });

  return fullest;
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
 * across the row above its plate of specimens. Every page uses this one
 * plate: the specimens stand in the sheet's equal columns, one per column
 * from the left, so a row lines up with the rows above and below it. A
 * column never shrinks below its part or its caption, which stays on one
 * line, so a wide part (a 208px input, a dialog) or a long caption takes
 * the room it needs and the rest wrap to the next line rather than sliding
 * under a neighbour; the 24px gap (`--specimen-gap`) leaves room for a
 * focus ring.
 *
 * A `compact` plate holds one diagram (a list's annotated rows): it spans
 * the column like every plate, so the right edges line up down the page,
 * and the diagram sits at its start rather than spread across it.
 *
 * Under 480px a plate of five or more parts sets them in two columns, so a
 * six-part row reads as three pairs instead of leaving one stranded.
 */
type SpecimenRowProps = {
  title: string;
  description?: ReactNode;
  /**
   * `end` seats every specimen on one floor with its caption on one
   * baseline. `start` hangs them from the row's top line, for parts
   * captioned over themselves.
   */
  align?: "start" | "end";
  /** One diagram, at the plate's start rather than spread across it. */
  compact?: boolean;
  /** Classes for the stage, e.g. to stack specimens or change the gap. */
  className?: string;
  children: ReactNode;
};

export function SpecimenRow({
  title,
  description,
  align = "end",
  compact = false,
  className,
  children,
}: SpecimenRowProps) {
  return (
    <div
      id={specimenRowId(title)}
      className="scroll-mt-14 px-4 sm:px-8 lg:px-12"
    >
      <div className="mb-5 flex flex-col gap-1">
        <h3
          data-specimen-title=""
          className="text-lg font-semibold tracking-tight"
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
          "flex flex-wrap items-stretch gap-x-(--specimen-gap) gap-y-8 border p-6 [--specimen-gap:1.5rem] [&>figure]:max-w-[calc((100%-(var(--specimen-columns,1)-1)*var(--specimen-gap))/var(--specimen-columns,1))] [&>figure]:min-w-min [&>figure]:flex-[1_1_0]",
          "sm:p-8",
          !compact &&
            Children.count(children) >= 5 &&
            "max-[30rem]:grid max-[30rem]:grid-cols-2 max-[30rem]:[&>figure]:max-w-none",
          registryStyleSurfaces.facet.stage,
          align === "end" && "[&>figure:not([data-caption-top])]:justify-end",
          className,
        )}
      >
        {children}
      </div>
    </div>
  );
}

/**
 * One part seated on the row's floor, captioned 12px under its own box on
 * one line (or hung from the top line with its caption over it). `forced` marks a state set by hand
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
      data-caption-top={captionTop ? "" : undefined}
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
          "font-mono text-[0.8125rem] tracking-[0.01em] whitespace-nowrap text-muted-foreground lowercase",
        )}
      >
        {label}
      </figcaption>
    </figure>
  );
}

/**
 * A faint dashed box 2px outside a frameless part (a ghost or link button, a toggle at
 * rest), drawn where its hit area is, so the part has an edge its caption
 * aligns to; the same mark the select sheet uses for a covered trigger.
 */
export function HitArea({ children }: { children: ReactNode }) {
  return (
    <span className="relative inline-flex">
      {children}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 outline-1 outline-offset-2 outline-muted-foreground/40 outline-dashed"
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
