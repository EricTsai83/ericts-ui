"use client";

import type { CSSProperties } from "react";

import type { FacetNavGroup } from "@/lib/facet-site-nav.server";
import { useNavigationLatch } from "@/lib/use-navigation-latch";
import { isPathActive, NavLink } from "@/registry/base/ui/nav-link";

/**
 * The Facet section's sidebar: a group per category, every link matched
 * exactly so only the page being read is marked.
 *
 * The list lies flat on the sidebar. In Facet, a sunk surface is something
 * you put a value into, a field or a track, so the navigation spends no
 * material on its groups, and none on the page being read either: its row
 * takes a flat highlight tint with a crimson notch on its leading edge, the
 * one place the sidebar says "here". Raised tiles stay for things that press.
 *
 * A group's label is lit in the foreground over rows left muted, so it reads
 * as the heading of its rows and not as one more link among them.
 *
 * Rows are a fixed height, so the tile is placed by its row's index alone,
 * in CSS, with nothing to measure: it renders with the page and slides to
 * another row of its group over 200ms. Moving to another group, the tile
 * leaves the old group and appears in the new one at once.
 *
 * Hover lands at once and fades out over 100ms. A press adds no shade of its
 * own: the tile sliding to the row, on release when the click fires, is the
 * answer, and a darker row under the finger showed the choice before the
 * tile arrived. The page being read comes from the URL, which changes only
 * once the next page arrives, so a click latches its row at once and the
 * tile does not wait on the network (see `useNavigationLatch`).
 *
 * Rows keep Next's default prefetch, in view, on purpose. Next queues those
 * requests at low priority after hydration, yields them to the page's own
 * fetches and skips them under data-saver, so first paint and hydration do
 * not move. On a slow link (150ms RTT, 200KB/s) a row clicked without a
 * hover arrives in about 205ms against 440ms when prefetched on intent, and
 * a click soon after load in 300ms against 670ms. The price is about 330KB
 * of background prefetch per desktop load; the sidebar is hidden on phones.
 * The category index adds nothing to it: its pages are the sidebar's.
 */
export function FacetSidebar({ groups }: { groups: FacetNavGroup[] }) {
  const { pathname, latchedHref, latchOnClick } = useNavigationLatch();
  const currentPathname = latchedHref ?? pathname;

  return (
    <nav aria-label="Facet" className="flex flex-col gap-7 px-4 py-7">
      {groups.map((group) => {
        const activeIndex = group.items.findIndex((item) =>
          isPathActive(currentPathname, item.href),
        );

        return (
          <div key={group.label} className="flex flex-col gap-2">
            <p className="px-3 font-mono text-xs font-medium tracking-[0.08em] text-foreground uppercase">
              {group.label}
            </p>
            <ul className="relative isolate flex flex-col gap-0.5">
              {activeIndex >= 0 && (
                <li
                  aria-hidden="true"
                  style={{ "--active-index": activeIndex } as CSSProperties}
                  className="absolute inset-x-0 top-0 -z-10 h-8 translate-y-[calc(var(--active-index)*2.125rem)] bg-accent/60 transition-[translate] duration-200 ease-out after:absolute after:inset-y-2 after:start-0 after:w-0.5 after:bg-primary after:content-[''] motion-reduce:transition-none"
                />
              )}
              {group.items.map((item) => (
                <li key={item.href}>
                  <NavLink
                    href={item.href}
                    currentPathname={currentPathname}
                    onClick={(event) => latchOnClick(event, item.href)}
                    className="relative flex h-8 items-center px-3 text-sm text-muted-foreground transition duration-100 ease-out outline-none select-none hover:text-foreground hover:duration-0 not-data-active:hover:bg-accent/50 focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring focus-visible:outline-solid data-active:font-medium data-active:text-foreground motion-reduce:transition-none"
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </nav>
  );
}
