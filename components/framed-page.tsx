import type { ReactNode } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { facetType } from "@/lib/facet-type";
import { cn } from "@/lib/utils";

/**
 * The building blocks of a framed page: a content column ruled into bands by
 * full-width hairlines, with grids of cells that share their borders. Every
 * band uses the same gutter so text in the header, the sections and the pager
 * starts on one vertical line.
 */
export const framedGutterClassName = "px-4 sm:px-8 lg:px-12";

/**
 * The cells' own inset, for the pager of a page that is mostly a cell grid,
 * so its links start on the line the cell names do. The header keeps the
 * framed gutter, so the masthead holds still from page to page.
 */
export const framedCellGutterClassName = "px-4 sm:px-8";

const focusRingClassName =
  "outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring focus-visible:outline-solid";

/** A header's jump link, to a section further down the page. */
export const framedPageLinkClassName =
  "inline-flex items-center gap-1.5 text-foreground decoration-border underline-offset-4 outline-none hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring focus-visible:outline-solid";

/**
 * A header's row of in-page jumps: mono lowercase, 13px, on 32px rows. Lower
 * case sets them apart from the mono caps of eyebrows and category labels,
 * which name things rather than go to them.
 */
export const framedJumpListClassName =
  "flex flex-wrap gap-x-6 font-mono text-[0.8125rem] text-muted-foreground lowercase";

export const framedEyebrowClassName =
  "font-mono text-xs tracking-[0.08em] text-muted-foreground uppercase";

export function FramedPageHeader({
  eyebrow,
  title,
  description,
  className,
  gutterClassName = framedGutterClassName,
  children,
}: {
  eyebrow?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  /** Classes for the band, e.g. a tighter foot over a demo. */
  className?: string;
  /** The band's side padding; a cell-grid page passes the cells' inset. */
  gutterClassName?: string;
  children?: ReactNode;
}) {
  return (
    <header
      className={cn(
        "flex flex-col gap-4 border-b py-8 sm:py-10",
        gutterClassName,
        className,
      )}
    >
      {eyebrow ? <p className={framedEyebrowClassName}>{eyebrow}</p> : null}
      <h1 className="text-4xl font-semibold tracking-[-0.04em] text-balance sm:text-5xl">
        {title}
      </h1>
      {description ? (
        <p className={cn(facetType.lede, "max-w-2xl text-muted-foreground")}>
          {description}
        </p>
      ) : null}
      {children}
    </header>
  );
}

/**
 * A titled band. The heading links to its own anchor. `flush` hands the body
 * the full width of the column, for a cell grid that runs edge to edge.
 */
export function FramedSection({
  id,
  title,
  description,
  flush = false,
  children,
}: {
  id: string;
  title: string;
  description?: ReactNode;
  flush?: boolean;
  children: ReactNode;
}) {
  const headingId = `${id}-heading`;

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className="scroll-mt-14 border-b"
    >
      <div
        className={cn("pt-10 sm:pt-12", flush && "pb-8", framedGutterClassName)}
      >
        <h2
          id={headingId}
          className="text-2xl font-semibold tracking-[-0.03em]"
        >
          <a
            href={`#${id}`}
            className={cn(
              "decoration-border underline-offset-4 hover:underline",
              focusRingClassName,
            )}
          >
            {title}
          </a>
        </h2>
        {description ? (
          <p
            className={cn(
              facetType.body,
              "mt-2 max-w-2xl text-muted-foreground",
            )}
          >
            {description}
          </p>
        ) : null}
      </div>
      {flush ? (
        <div className="border-t">{children}</div>
      ) : (
        <div className={cn("pt-6 pb-10 sm:pb-12", framedGutterClassName)}>
          {children}
        </div>
      )}
    </section>
  );
}

/**
 * Cells share hairlines: each draws only its end and bottom borders, and the
 * list is pulled a pixel past the clipping wrapper so the outer column and
 * the last row lose theirs. Any column count and any short last row stay
 * ruled correctly without counting cells. Put the outer line, when one is
 * wanted, on the wrapper through `className`.
 */
export function CellGrid({
  className,
  listClassName,
  children,
}: {
  className?: string;
  listClassName?: string;
  children: ReactNode;
}) {
  return (
    <div className={cn("overflow-hidden", className)}>
      <ul className={cn("-me-px -mb-px grid", listClassName)}>{children}</ul>
    </div>
  );
}

export function Cell({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <li
      className={cn(
        "relative flex min-w-0 flex-col border-e border-b",
        className,
      )}
    >
      {children}
    </li>
  );
}

/** A cell's title and one line of description, set under its preview. */
export function CellCaption({
  title,
  description,
  className,
}: {
  title: ReactNode;
  description?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col gap-1", className)}>
      <h3 className="text-lg font-semibold tracking-tight">{title}</h3>
      {description ? (
        <p className={cn(facetType.caption, "text-muted-foreground")}>
          {description}
        </p>
      ) : null}
    </div>
  );
}

export type PagerLink = {
  href: string;
  label: string;
};

/**
 * Previous and next in the section's reading order, at the foot of a page:
 * two halves of one ruled band, each a whole cell to click, cut like the
 * index grid's cells so the page ends on the same material it lists items
 * in. Only the neighbour's name is set loud; the direction is a mono
 * eyebrow, and the arrow sits by it on the side the link goes. A link with
 * no neighbour takes the whole band rather than leaving a dead half.
 */
export function PagePager({
  label,
  previous,
  next,
  gutterClassName = framedGutterClassName,
}: {
  label: string;
  previous?: PagerLink;
  next?: PagerLink;
  /** The links' side padding; a cell-grid page passes the cells' inset. */
  gutterClassName?: string;
}) {
  if (!previous && !next) {
    return null;
  }

  const linkClassName = cn(
    "group flex min-h-22 min-w-0 flex-col justify-center gap-1.5 py-5 transition-colors duration-100 ease-out hover:bg-muted/60 hover:duration-0 motion-reduce:transition-none",
    gutterClassName,
    focusRingClassName,
    "focus-visible:-outline-offset-2",
  );
  const eyebrowClassName = cn(
    framedEyebrowClassName,
    "inline-flex items-center gap-1 group-hover:text-foreground",
  );
  const titleClassName =
    "max-w-full truncate text-xl font-semibold tracking-tight";

  return (
    <nav aria-label={label} className="grid grid-cols-2">
      {previous ? (
        <Link
          href={previous.href}
          rel="prev"
          className={cn(
            linkClassName,
            "items-start",
            // The last page has nothing after it, so Previous takes the band.
            next ? "border-e" : "col-span-2",
          )}
        >
          <span className={eyebrowClassName}>
            <ChevronLeft className="size-3.5 shrink-0" aria-hidden="true" />
            Previous
          </span>
          <span className={titleClassName}>{previous.label}</span>
        </Link>
      ) : null}
      {next ? (
        <Link
          href={next.href}
          rel="next"
          className={cn(
            linkClassName,
            "items-end text-end",
            !previous && "col-span-2",
          )}
        >
          <span className={eyebrowClassName}>
            Next
            <ChevronRight className="size-3.5 shrink-0" aria-hidden="true" />
          </span>
          <span className={titleClassName}>{next.label}</span>
        </Link>
      ) : null}
    </nav>
  );
}
