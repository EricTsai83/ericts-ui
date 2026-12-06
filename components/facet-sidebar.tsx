import type { FacetNavGroup } from "@/lib/facet-site-nav.server";
import { NavLink } from "@/registry/base/ui/nav-link";

/**
 * The Facet section's sidebar: a group per category, every link matched
 * exactly so only the page being read is marked. The current page is not
 * sunk: a well needs a raised surface around it to sink into, and the rail
 * is flat page, so a bevelled row reads as a text field. It is lit instead,
 * with a square bar on its leading edge in the text colour.
 */
export function FacetSidebar({ groups }: { groups: FacetNavGroup[] }) {
  return (
    <nav aria-label="Facet" className="flex flex-col gap-6 px-4 py-6">
      {groups.map((group) => (
        <div key={group.label} className="flex flex-col gap-1">
          <p className="px-3 pb-1 text-sm font-medium">{group.label}</p>
          <ul className="flex flex-col gap-0.5">
            {group.items.map((item) => (
              <li key={item.href}>
                <NavLink
                  href={item.href}
                  className="relative flex h-8 items-center px-3 text-sm text-muted-foreground transition-colors duration-100 ease-out outline-none hover:bg-accent/60 hover:text-foreground focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring focus-visible:outline-solid data-active:bg-accent data-active:font-medium data-active:text-foreground data-active:shadow-[inset_2px_0_0_var(--foreground)] motion-reduce:transition-none"
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </nav>
  );
}
