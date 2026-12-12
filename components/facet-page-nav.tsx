"use client";

import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";
import { FacetJumpLinks, type JumpLink } from "@/components/facet-page-links";
import { framedGutterClassName } from "@/components/framed-page";

/** The 56px site header the strip sticks under. */
const siteHeaderHeight = 56;

/** Keys that scroll the page, which end a clicked link's hold. */
const scrollKeys = new Set([
  "ArrowUp",
  "ArrowDown",
  "PageUp",
  "PageDown",
  "Home",
  "End",
  " ",
]);

/**
 * Jump links under a component page's header: its sections in page order,
 * Usage, Specimens, API, then Installation. The specimen rows are listed
 * under the Specimens heading rather than here, so the header names the
 * page's four parts and the sheet reads as one of them.
 *
 * The row is the foot of the header band, and it sticks under the site
 * header once the page scrolls to it, so the way to the other sections
 * stays in view down a long page: from sm up one 40px line, scrolling
 * sideways if it must; below sm a 2×2 grid read in page order (usage,
 * specimens / api, installation), its rows on a 44px pitch, each link
 * exactly its 44px tap target with no gap between rows, and the current
 * one's mark under its own bottom. Its measured height (`--facet-strip`)
 * sets the sections' scroll margins however it stands. The band's rule runs
 * under it, so stuck it still ends on the rule the band always had. The
 * section being read is marked: the last one whose top has passed the
 * strip, found with an IntersectionObserver rather than a scroll handler.
 * The last section may be too short to scroll its heading under the strip,
 * so at the foot of the page (within 4px, checked when a scroll ends) the
 * last section is marked, and a link that was clicked stays marked until
 * the reader scrolls on their own (wheel, touch or a key).
 */
export function FacetPageLinks({
  docs = false,
  className,
}: {
  /** The page has the Usage and API sections. */
  docs?: boolean;
  className?: string;
}) {
  const links: JumpLink[] = [
    ...(docs ? [{ href: "#usage", label: "Usage" }] : []),
    { href: "#specimens", label: "Specimens" },
    ...(docs ? [{ href: "#api", label: "API" }] : []),
    { href: "#installation", label: "Installation" },
  ];
  const ids = links.map((link) => link.href.slice(1));
  const idsKey = ids.join(" ");
  const [current, setCurrent] = useState<string>();
  const [stripHeight, setStripHeight] = useState(41);
  const stripRef = useRef<HTMLElement>(null);

  // The strip's height, for the sections' scroll margins and the line a
  // section is read from.
  useEffect(() => {
    const strip = stripRef.current;
    if (!strip) return;
    const root = document.documentElement;
    const observer = new ResizeObserver(() => {
      const height = strip.getBoundingClientRect().height;
      root.style.setProperty("--facet-strip", `${height}px`);
      setStripHeight(height);
    });
    observer.observe(strip);

    return () => {
      observer.disconnect();
      root.style.removeProperty("--facet-strip");
    };
  }, []);

  useEffect(() => {
    const stripBottom = siteHeaderHeight + stripHeight;
    const readingLine = stripBottom + 16;
    const sections = idsKey
      .split(" ")
      .map((id) => document.getElementById(id))
      .filter((node): node is HTMLElement => node !== null);

    if (sections.length === 0) {
      return;
    }

    // A clicked link, held until the reader scrolls themselves.
    let pinned: string | undefined;

    // Recomputed from every section's position whenever a heading crosses
    // the line, so a jump that skips a section still lands on the right one.
    const update = () => {
      if (pinned) {
        setCurrent(pinned);
        return;
      }

      let reading: string | undefined;
      const root = document.documentElement;

      if (window.scrollY + window.innerHeight >= root.scrollHeight - 4) {
        reading = sections[sections.length - 1].id;
      } else {
        for (const section of sections) {
          if (section.getBoundingClientRect().top <= readingLine) {
            reading = section.id;
          }
        }
      }

      setCurrent(reading ? `#${reading}` : undefined);
    };
    const onClick = (event: MouseEvent) => {
      const link =
        event.target instanceof Element
          ? event.target.closest<HTMLAnchorElement>("a[href^='#']")
          : null;
      if (!link) return;
      pinned = link.getAttribute("href") ?? undefined;
      update();
    };
    const release = () => {
      if (!pinned) return;
      pinned = undefined;
      update();
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (scrollKeys.has(event.key)) release();
    };
    const strip = stripRef.current;
    strip?.addEventListener("click", onClick);
    window.addEventListener("wheel", release, { passive: true });
    window.addEventListener("touchmove", release, { passive: true });
    window.addEventListener("keydown", onKeyDown);
    // Once per scroll, not per frame: the foot of the page is never a
    // heading crossing the line.
    window.addEventListener("scrollend", update);
    const observer = new IntersectionObserver(update, {
      rootMargin: `-${Math.round(stripBottom)}px 0px 0px 0px`,
      threshold: [0, 1],
    });

    // A heading is short, so it crosses the line whole and always fires; a
    // tall section's share in view can pass the line between thresholds.
    for (const section of sections) {
      observer.observe(section.querySelector("h2") ?? section);
    }
    update();

    return () => {
      observer.disconnect();
      strip?.removeEventListener("click", onClick);
      window.removeEventListener("wheel", release);
      window.removeEventListener("touchmove", release);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("scrollend", update);
    };
  }, [idsKey, stripHeight]);

  return (
    <FacetJumpLinks
      ref={stripRef}
      label="On this page"
      links={links}
      current={current}
      listClassName="max-sm:grid max-sm:w-full max-sm:grid-cols-2 max-sm:gap-x-5 max-sm:gap-y-0 sm:no-scrollbar sm:flex-nowrap sm:gap-x-6 sm:overflow-x-auto sm:whitespace-nowrap"
      linkClassName="min-h-10 max-sm:h-11 max-sm:gap-1"
      className={cn(
        "sticky top-14 z-30 flex min-h-10 items-center border-b bg-background",
        framedGutterClassName,
        className,
      )}
    />
  );
}
