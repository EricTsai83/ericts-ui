import { cn } from "@/lib/utils";
import {
  framedJumpListClassName,
  framedPageLinkClassName,
} from "@/components/framed-page";

export type JumpLink = { href: string; label: string };

/**
 * The scroll margin of a section a Facet page links to in-page: the 56px
 * site header and 8px, so a jump lands the heading in view under it.
 */
export const facetJumpTargetClassName = "scroll-mt-16";

/**
 * A row of in-page jumps in the header's mono lowercase, each on a 32px
 * row. The specimen sheet holds one for its rows and a kind's index one for
 * its categories, so both read the same. The links carry no arrow each: a
 * row of down arrows repeats one fact once per link, and the row's place
 * under a heading and its hover underline already say these go down the
 * page.
 */
export function FacetJumpLinks({
  label,
  links,
}: {
  /** The nav's accessible name. */
  label: string;
  links: JumpLink[];
}) {
  return (
    <nav aria-label={label}>
      <ul className={framedJumpListClassName}>
        {links.map((link) => (
          <li key={link.href}>
            <a
              href={link.href}
              className={cn(framedPageLinkClassName, "min-h-8")}
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
