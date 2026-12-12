"use client";

import { useEffect, useState } from "react";

import { cn } from "@/lib/utils";
import { FacetJumpLinks, type JumpLink } from "@/components/facet-page-links";
import { framedGutterClassName } from "@/components/framed-page";

/**
 * Where the strip ends: the 56px site header, the strip's 40px and its rule. The
 * sections' `scroll-mt-26` lands a jump 8px under it, so a section counts as
 * being read once its top is within 16px of this line.
 */
const stripBottom = 97;
const readingLine = stripBottom + 16;

/**
 * Jump links under a component page's header: its sections in page order,
 * Usage, Specimens, API, then Installation. The specimen rows are listed
 * under the Specimens heading rather than here, so the header names the
 * page's four parts and the sheet reads as one of them.
 *
 * The row is the foot of the header band, and it sticks under the site
 * header as a 40px strip once the page scrolls to it, always one line so
 * the sections' scroll margins clear it: 16px apart on a phone, where the
 * four fit at 390px, and scrolling sideways if a narrower screen cannot, so the way to the
 * other sections stays in view down a long page. The band's rule runs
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

  useEffect(() => {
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
      rootMargin: `-${stripBottom}px 0px 0px 0px`,
      threshold: [0, 1],
    });

    // A heading is short, so it crosses the line whole and always fires; a
    // tall section's share in view can pass the line between thresholds.
    for (const section of sections) {
      observer.observe(section.querySelector("h2") ?? section);
    }
    update();

    return () => observer.disconnect();
  }, [idsKey]);

  return (
    <FacetJumpLinks
      label="On this page"
      links={links}
      current={current}
      listClassName="no-scrollbar flex-nowrap gap-x-4 overflow-x-auto whitespace-nowrap sm:gap-x-6"
      className={cn(
        "sticky top-14 z-30 flex min-h-10 items-center border-b bg-background py-1",
        framedGutterClassName,
        className,
      )}
    />
  );
}
