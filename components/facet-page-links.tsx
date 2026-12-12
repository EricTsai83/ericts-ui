import type { Ref } from "react";
import { ArrowDown } from "lucide-react";

import { cn } from "@/lib/utils";
import {
  framedJumpListClassName,
  framedPageLinkClassName,
} from "@/components/framed-page";

export type JumpLink = { href: string; label: string };

/**
 * The scroll margin of a section a component page's sticky jump links lead
 * to: the 56px site header, the strip as tall as it stands (its 40px row
 * and rule, more where a phone wraps it; `FacetPageLinks` measures it into
 * `--facet-strip`), and 8px, so a jump lands the heading in view under it.
 */
export const facetJumpTargetClassName =
  "scroll-mt-[calc(3.5rem+var(--facet-strip,2.5625rem)+0.5rem)]";

/**
 * A row of in-page jumps in the header's mono lowercase, each on a 32px
 * row behind a down arrow. The page header holds one for the page's
 * sections and the specimen sheet one for its rows, so both read the same.
 * `current` marks the section being read: its link in the foreground over
 * a 2px crimson rule, the same mark the site header puts under Styles.
 */
export function FacetJumpLinks({
  ref,
  label,
  links,
  current,
  className,
  listClassName,
  linkClassName = "min-h-8",
}: {
  ref?: Ref<HTMLElement>;
  /** The nav's accessible name. */
  label: string;
  links: JumpLink[];
  /** The `href` of the link to mark as the section being read. */
  current?: string;
  className?: string;
  /** Classes for the list, e.g. to keep it on one line. */
  listClassName?: string;
  /** Classes for each link: its hit area's height, its arrow's gap. */
  linkClassName?: string;
}) {
  return (
    <nav ref={ref} aria-label={label} className={className}>
      <ul className={cn(framedJumpListClassName, listClassName)}>
        {links.map((link) => {
          const isCurrent = link.href === current;

          return (
            <li key={link.href}>
              <a
                href={link.href}
                aria-current={isCurrent ? "location" : undefined}
                className={cn(
                  framedPageLinkClassName,
                  linkClassName,
                  isCurrent &&
                    "text-foreground shadow-[inset_0_-2px_0_var(--primary)]",
                )}
              >
                <ArrowDown className="size-3.5" aria-hidden="true" />
                {link.label}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
