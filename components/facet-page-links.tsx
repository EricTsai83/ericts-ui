"use client";

import { useSyncExternalStore } from "react";
import { ArrowDown } from "lucide-react";

import { cn } from "@/lib/utils";
import { specimenRowId } from "@/components/facet-specimens/specimen";
import {
  framedJumpListClassName,
  framedPageLinkClassName,
} from "@/components/framed-page";

// The sheet is server-rendered and never changes on the page, so its row
// titles are read once from the DOM; nothing needs a subscription.
const subscribe = () => () => {};
const readTitles = () =>
  Array.from(
    document.querySelectorAll("#specimens [data-specimen-title]"),
    (node) => node.textContent ?? "",
  ).join("\n");
const readNoTitles = () => "";

/**
 * Jump links under a component page's header, in the page's order: Usage,
 * one per row of its specimen sheet, API, then Installation, so every part
 * of the page is a click from the first screen. The sheet names its own
 * rows, so the links follow it; before hydration only the rows are missing.
 */
export function FacetPageLinks({
  docs = false,
  className,
}: {
  /** The page has the Usage and API sections. */
  docs?: boolean;
  className?: string;
}) {
  const titles = useSyncExternalStore(subscribe, readTitles, readNoTitles);
  const links = [
    ...(docs ? [{ href: "#usage", label: "Usage" }] : []),
    ...(titles ? titles.split("\n") : []).map((title) => ({
      href: `#${specimenRowId(title)}`,
      label: title,
    })),
    ...(docs ? [{ href: "#api", label: "API" }] : []),
    { href: "#installation", label: "Installation" },
  ];

  return (
    <nav aria-label="On this page" className={className}>
      <ul className={framedJumpListClassName}>
        {links.map((link) => (
          <li key={link.href}>
            <a
              href={link.href}
              className={cn(framedPageLinkClassName, "min-h-8")}
            >
              <ArrowDown className="size-3.5" aria-hidden="true" />
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
