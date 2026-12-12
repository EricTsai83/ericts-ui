"use client";

import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";
import { FacetJumpLinks, type JumpLink } from "@/components/facet-page-links";
import { framedGutterClassName } from "@/components/framed-page";

/** The 56px site header the strip sticks under. */
const siteHeaderHeight = 56;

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
 * specimens / api, installation), each link a 44px tap target and the rows
 * 8px apart. Its measured height (`--facet-strip`) sets the sections'
 * scroll margins however it stands. The band's rule runs
 * under it, so stuck it still ends on the rule the band always had. The
 * section being read is marked: the last one whose top has passed the
 * strip, found with an IntersectionObserver rather than a scroll handler.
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

    // Recomputed from every section's position whenever a heading crosses
    // the line, so a jump that skips a section still lands on the right one.
    const update = () => {
      let reading: string | undefined;

      for (const section of sections) {
        if (section.getBoundingClientRect().top <= readingLine) {
          reading = section.id;
        }
      }

      setCurrent(reading ? `#${reading}` : undefined);
    };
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

    return () => observer.disconnect();
  }, [idsKey, stripHeight]);

  return (
    <FacetJumpLinks
      ref={stripRef}
      label="On this page"
      links={links}
      current={current}
      listClassName="max-sm:grid max-sm:w-full max-sm:grid-cols-2 max-sm:gap-x-5 max-sm:gap-y-2 sm:no-scrollbar sm:flex-nowrap sm:gap-x-6 sm:overflow-x-auto sm:whitespace-nowrap"
      linkClassName="min-h-10 max-sm:min-h-11 max-sm:gap-1"
      className={cn(
        "sticky top-14 z-30 flex min-h-10 items-center border-b bg-background",
        framedGutterClassName,
        className,
      )}
    />
  );
}
