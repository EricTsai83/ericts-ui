"use client";

import { useState, type MouseEvent } from "react";
import { usePathname } from "next/navigation";

/**
 * Holds a pressed control down from the click that starts a navigation until
 * the route changes.
 *
 * A Facet control sinks while the pointer is down. When its click navigates,
 * the result arrives only with the next page, so letting it rise on release
 * reads as done too early: it pops up, sits there, and the page changes a
 * moment later. Latching on click keeps it down until the page it asked for
 * arrives. The click is a discrete event, so the latch renders in the same
 * frame the pointer lets go and the control never rises in between.
 *
 * The latch belongs to the pathname it was set on, so the next navigation of
 * any kind clears it. Modified and non-primary clicks open a tab or a menu
 * instead of this page, and a link to the page already showing, or to a hash
 * on it, never changes the pathname, so none of those latch.
 */
export function useNavigationLatch() {
  const pathname = usePathname();
  const [latch, setLatch] = useState<{ from: string; href: string } | null>(
    null,
  );
  const latchedHref = latch?.from === pathname ? latch.href : null;

  function latchOnClick(event: MouseEvent<HTMLAnchorElement>, href: string) {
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

    const target = routePathname(href);

    setLatch(
      target === undefined || target === pathname
        ? null
        : { from: pathname, href },
    );
  }

  return { pathname, latchedHref, latchOnClick };
}

/** The pathname a root-relative href leads to; undefined for anything else. */
function routePathname(href: string) {
  if (!href.startsWith("/") || href.startsWith("//")) {
    return undefined;
  }

  const path = href.split(/[?#]/, 1)[0] || "/";

  return path === "/" ? path : path.replace(/\/+$/, "") || "/";
}
