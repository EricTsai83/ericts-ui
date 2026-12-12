import { ArrowDown } from "lucide-react";

import { cn } from "@/lib/utils";
import {
  framedJumpListClassName,
  framedPageLinkClassName,
} from "@/components/framed-page";

type JumpLink = { href: string; label: string };

/**
 * A row of in-page jumps in the header's mono lowercase, each on a 32px
 * row behind a down arrow. The page header holds one for the page's
 * sections and the specimen sheet one for its rows, so both read the same.
 */
export function FacetJumpLinks({
  label,
  links,
  className,
}: {
  /** The nav's accessible name. */
  label: string;
  links: JumpLink[];
  className?: string;
}) {
  return (
    <nav aria-label={label} className={className}>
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

/**
 * Jump links under a component page's header: its sections in page order,
 * Usage, Specimens, API, then Installation. The specimen rows are listed
 * under the Specimens heading rather than here, so the header names the
 * page's four parts and the sheet reads as one of them.
 */
export function FacetPageLinks({
  docs = false,
  className,
}: {
  /** The page has the Usage and API sections. */
  docs?: boolean;
  className?: string;
}) {
  const links = [
    ...(docs ? [{ href: "#usage", label: "Usage" }] : []),
    { href: "#specimens", label: "Specimens" },
    ...(docs ? [{ href: "#api", label: "API" }] : []),
    { href: "#installation", label: "Installation" },
  ];

  return (
    <FacetJumpLinks label="On this page" links={links} className={className} />
  );
}
