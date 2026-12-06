"use client";

import { useState, type MouseEvent } from "react";
import { usePathname } from "next/navigation";

import type { FacetNavGroup } from "@/lib/facet-site-nav.server";
import { NavLink } from "@/registry/base/ui/nav-link";

/**
 * The Facet section's sidebar: a group per category, every link matched
 * exactly so only the page being read is marked.
 *
 * Each row latches like a Facet Toggle. At rest it is flat. The pointer going
 * down sinks it at once, the way a Button drops onto its ledge, and the page
 * being read stays sunk, its label set down by a pixel as a pressed face is.
 * The rail is a card-faced surface, so a well is carved into something
 * lighter than itself and reads as depth, not as an outline.
 *
 * Hover lands at once and fades out over 100ms: a pointer sweeping down the
 * rail lights each row the moment it arrives instead of chasing it, and
 * leaves a short trail rather than a flicker.
 *
 * The page being read comes from the URL, which changes only once the next
 * page arrives. Waiting for it would let a pressed row rise on release and
 * sink again a moment later, so a click latches its row at once: the row
 * that was down rises as the new one goes down, like a radio's preset
 * buttons. The latch belongs to the pathname it was set on, so the next
 * navigation of any kind clears it.
 */
export function FacetSidebar({ groups }: { groups: FacetNavGroup[] }) {
  const pathname = usePathname();
  const [latch, setLatch] = useState<{ from: string; href: string } | null>(
    null,
  );
  const currentPathname = latch?.from === pathname ? latch.href : pathname;

  function latchOnClick(event: MouseEvent<HTMLAnchorElement>, href: string) {
    // A modified or non-primary click opens a tab or a menu, not this page.
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    setLatch(href === pathname ? null : { from: pathname, href });
  }

  return (
    <nav aria-label="Facet" className="flex flex-col gap-6 px-4 py-6">
      {groups.map((group) => (
        <div key={group.label} className="flex flex-col gap-1">
          <p className="px-3 pb-1 text-sm font-medium">{group.label}</p>
          <ul className="flex flex-col gap-1">
            {group.items.map((item) => (
              <li key={item.href}>
                <NavLink
                  href={item.href}
                  currentPathname={currentPathname}
                  onClick={(event) => latchOnClick(event, item.href)}
                  className="group/nav relative flex h-8 items-center px-3 text-sm text-muted-foreground transition duration-100 ease-out outline-none select-none hover:bg-accent/50 hover:text-foreground hover:duration-0 focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring focus-visible:outline-solid active:bevel-inset active:bg-muted active:text-foreground active:duration-0 data-active:bevel-inset data-active:bg-muted data-active:font-medium data-active:text-foreground data-active:hover:bg-muted motion-reduce:transition-none"
                >
                  <span className="transition-transform duration-100 ease-out group-active/nav:translate-y-px group-active/nav:duration-0 group-data-active/nav:translate-y-px motion-reduce:transition-none">
                    {item.label}
                  </span>
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </nav>
  );
}
