import {
  Children,
  Fragment,
  isValidElement,
  type CSSProperties,
  type ReactNode,
} from "react";

import { facetType } from "@/lib/facet-type";
import { registryStyleSurfaces } from "@/lib/registry-style-surfaces";
import { cn } from "@/lib/utils";
import {
  FacetJumpLinks,
  facetJumpTargetClassName,
} from "@/components/facet-page-links";

/**
 * The specimen sheet under a Facet component's demo: the component laid out
 * by what changes it, one row per axis (variants, sizes, states), each part
 * captioned in mono with the prop or state that produced it. The demo above
 * shows the component in use; the sheet lets a reader compare. It is a
 * section of the page like Usage and API, under the same 24px heading, so its
 * rows read as parts of it rather than of the Usage above. Rows are set
 * apart by space, not rules: the facets already draw every edge on the page.
 *
 * A row is a heading over a plate: the same faint grid the demo's stage is
 * drawn on, so every part has a surface for its facets and cast to land on.
 * Specimens sit on one floor, each captioned just under its own box, so
 * every caption in a row shares a baseline and a short part still sits
 * right above its name; a pair whose footprints differ by a whole popup
 * captions over the part instead and hangs from the top line. Rows sit 32px
 * apart, closer than the 48px between the page's sections, so they read as
 * parts of one section. The heading lists them as jump links.
 *
 * Each plate of three or more splits into as many equal columns as it has
 * specimens, so no plate is left with an empty column at its end; `columns`
 * caps that count for a sheet whose parts are too wide to stand more to a
 * line. A pair or a lone part packs at the start in columns up to 240px, so
 * the two sit close enough to compare.
 */
export function SpecimenSheet({
  columns,
  children,
}: {
  /** The most columns any plate splits into; by default its own count. */
  columns?: number;
  children: ReactNode;
}) {
  const style =
    columns === undefined
      ? undefined
      : ({ "--specimen-max-columns": columns } as CSSProperties);
  const rows = Children.toArray(children).flatMap((child) =>
    isValidElement<SpecimenRowProps>(child) && child.type === SpecimenRow
      ? [
          {
            href: `#${specimenRowId(child.props.title)}`,
            label: child.props.title,
          },
        ]
      : [],
  );

  return (
    <section
      id="specimens"
      aria-labelledby="specimens-heading"
      className={cn(
        "flex flex-col",
        // A heading alone sits 20px over its content, as every docs section
        // does; under its jump links the first row takes the 32px the rows
        // keep between themselves, so navigation parts from content.
        rows.length > 1 ? "gap-8" : "gap-5",
        facetJumpTargetClassName,
      )}
      data-slot="specimen-sheet"
      style={style}
    >
      <div className="flex max-w-3xl flex-col gap-2 px-4 sm:px-8 lg:px-12">
        <h2
          id="specimens-heading"
          className="text-2xl font-semibold tracking-tight"
        >
          Specimens
        </h2>
        {rows.length > 1 ? (
          <FacetJumpLinks label="Specimen rows" links={rows} />
        ) : null}
      </div>
      <div className="flex flex-col gap-8">{children}</div>
    </section>
  );
}

/** The anchor a row's heading is linked by from the page header. */
function specimenRowId(title: string) {
  return `specimen-${title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")}`;
}

/**
 * One axis of the sheet: a heading and a line on what the row shows, set
 * across the row above its plate of specimens. Every page uses this one
 * plate: the specimens share its width in equal columns, one per specimen
 * up to the sheet's `columns` cap. A
 * column never shrinks below its part or its caption, which stays on one
 * line, so a wide part (a 208px input, a dialog) or a long caption takes
 * the room it needs and the rest wrap to the next line rather than sliding
 * under a neighbour; the 24px gap (`--specimen-gap`) leaves room for a
 * focus ring.
 *
 * A plate of one or two parts sets each in a column at most 240px wide,
 * packed at its start, so a pair (two sizes, closed and open) sits side by
 * side to compare rather than 400px apart across the row. A part wider than
 * that keeps its own width, as in every plate.
 *
 * A `compact` plate holds one diagram (a list's annotated rows): it spans
 * the column like every plate, so the right edges line up down the page,
 * and the diagram sits at its start rather than spread across it.
 *
 * Below sm every plate but a `compact` one sets its parts on the same two
 * columns, half the plate each, 24px apart whatever gap the plate takes
 * from sm, so down a phone's page every part and its caption starts on one
 * of two column lines: two small keys sit as a pair, six as three pairs. A
 * part wider than a column keeps its own width from the first line, and
 * the next part wraps under it.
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
  const count = Children.toArray(children).length;
  const style = {
    "--specimen-columns": `min(${Math.max(count, 1)}, var(--specimen-max-columns, ${Math.max(count, 1)}))`,
  } as CSSProperties;

  return (
    <div
      id={specimenRowId(title)}
      className={cn("px-4 sm:px-8 lg:px-12", facetJumpTargetClassName)}
      style={style}
    >
      <div className="mb-5 flex flex-col gap-1">
        <h3
          data-specimen-title=""
          className="text-lg font-semibold tracking-tight"
        >
          {title}
        </h3>
        {/* A note runs to 76ch (~705px): every current note up to about 110
            characters sets on one line at desktop; a longer one balances
            into two. */}
        {description ? (
          <p
            className={cn(
              facetType.body,
              "max-w-[76ch] text-balance text-foreground/75",
            )}
          >
            {description}
          </p>
        ) : null}
      </div>
      <div
        className={cn(
          "flex flex-wrap items-stretch gap-x-(--specimen-gap) gap-y-8 border p-6 [--specimen-gap:1.5rem] [&>figure]:min-w-min",
          "sm:p-8",
          compact
            ? "[&>figure]:max-w-[calc((100%-(var(--specimen-columns,1)-1)*var(--specimen-gap))/var(--specimen-columns,1))] [&>figure]:flex-[1_1_0]"
            : cn(
                "max-sm:[--specimen-gap:1.5rem] max-sm:[&>figure]:flex-[0_0_calc((100%-var(--specimen-gap))/2)]",
                "sm:[&>figure]:max-w-[calc((100%-(var(--specimen-columns,1)-1)*var(--specimen-gap))/var(--specimen-columns,1))] sm:[&>figure]:flex-[1_1_0]",
                count <= 2 &&
                  "sm:[&>figure]:max-w-60 sm:[&>figure]:flex-[0_1_15rem]",
              ),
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
 * The square focus ring a raised control draws on `:focus-visible`, 2px off
 * its edge, set by hand on a `forced` part to show focus at rest.
 */
export const forcedFocusRing =
  "outline-2 outline-offset-2 outline-ring outline-solid";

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
 * A faint dashed box drawn exactly on a frameless part's own box (a ghost
 * or link button, a toggle at rest), where its hit area is, so the part has
 * an edge its caption aligns to. The 1px dashes sit on the box's outermost
 * pixels, never outside them, so the mark is the key's footprint: as tall
 * as a raised key beside it, on the same floor, and starting on the column
 * line like a raised tile's facets.
 */
export function HitArea({ children }: { children: ReactNode }) {
  return (
    <span className="relative inline-flex">
      {children}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 outline-1 -outline-offset-1 outline-foreground/35 outline-dashed"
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
      className="grid max-w-full grid-cols-[auto_minmax(0,max-content)] items-center p-1"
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
          className="flex min-w-0 items-center gap-2 ps-2 max-sm:gap-1.5 max-sm:ps-1.5"
          style={{ gridColumn: 2, gridRow: index + 1 }}
        >
          {/* Half the caption's ink, its own neutral rather than the
              border's, so the leader reads over the stage's grid. */}
          <span
            aria-hidden="true"
            className="h-px w-6 shrink-0 bg-muted-foreground/50 max-sm:w-3"
          />
          {/* Where the plate is too narrow for a label, it breaks after a
              `·`, never inside a term, its two lines on a 14px leading so
              they stay inside their 28px row. */}
          <span className="min-w-0 font-mono text-[0.8125rem]/[0.875rem] tracking-[0.01em] text-muted-foreground lowercase">
            {row.label.split(" · ").map((term, termIndex) => (
              <Fragment key={term}>
                {termIndex > 0 ? "\u00a0· " : null}
                <span className="whitespace-nowrap">{term}</span>
              </Fragment>
            ))}
          </span>
        </div>
      ))}
    </div>
  );
}
