"use client";

import { useState, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";

import { cn } from "@/lib/utils";

/**
 * Facet's one control that reveals more of what is already on the page: an
 * inline note on the part it extends, set as the theme's notes are, Kode
 * Mono at 13px in lowercase, muted at rest and in full ink under the
 * pointer and on keyboard focus (with the ring), a trailing chevron that
 * flips while it is open, on a 28px hit area whose 8px side pads are taken
 * back so the words start on the column line. It stands 12px under the
 * panel or block it extends, and what it opens comes 12px under it.
 *
 * The page's disclosures (`FacetDisclosure`) and a code well's own rows
 * (the import row, a fold's foot) all take this class and chevron, so
 * `install by hand instead ⌄` and `show all 52 lines ⌄` are one control.
 */
export const facetDisclosureClassName =
  "-mx-2 inline-flex min-h-7 w-fit cursor-pointer list-none items-center gap-1.5 px-2 font-mono text-[0.8125rem] text-muted-foreground transition-colors outline-none select-none hover:text-foreground focus-visible:text-foreground focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-solid motion-reduce:transition-none [&::-webkit-details-marker]:hidden";

/**
 * The trailing chevron, pointing down while closed and up while open:
 * `open` for a button that holds its own state, `group-open` (the parent
 * `<details>` carries `group`) for a summary.
 */
export function FacetDisclosureChevron({ open }: { open?: boolean }) {
  return (
    <ChevronDown
      aria-hidden="true"
      className={cn(
        "size-3.5 shrink-0 transition-transform duration-150 ease-out motion-reduce:transition-none",
        open === undefined ? "group-open:rotate-180" : open && "rotate-180",
      )}
    />
  );
}

/**
 * A disclosure on the page: the summary 12px under the block it extends,
 * and what it opens 12px under the summary. `label` is lowercase.
 *
 * What it opens is rendered the first time it opens and kept from then on,
 * as an inactive Tabs panel is left out until chosen. A closed `<details>`
 * only hides its content: the content stays in the DOM, and every style
 * pass over the page walks it. "install by hand instead" holds the item's
 * source and the whole theme stylesheet, about nine nodes in ten of a
 * component page, so left in place it made every post-hydration style pass
 * there several times dearer. The cost is that find-in-page does not reach
 * the content until it has been opened once.
 */
export function FacetDisclosure({
  label,
  className,
  children,
}: {
  label: string;
  className?: string;
  children: ReactNode;
}) {
  const [opened, setOpened] = useState(false);

  return (
    <details
      className={cn("group mt-3 min-w-0", className)}
      onToggle={(event) => {
        if (event.currentTarget.open) setOpened(true);
      }}
    >
      <summary className={facetDisclosureClassName}>
        {label}
        <FacetDisclosureChevron />
      </summary>
      <div className="mt-3 min-w-0">{opened ? children : null}</div>
    </details>
  );
}
