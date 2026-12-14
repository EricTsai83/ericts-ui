import "server-only";

import { getStaticRegistryBrowseModel } from "@/lib/registry-browse.server";
import { getRegistryDisplayItem } from "@/lib/registry-display";
import { getStyleLocalTitle } from "@/lib/registry-style";

export type FacetNavLink = {
  href: string;
  label: string;
};

export type FacetNavGroup = {
  label: string;
  items: FacetNavLink[];
};

export type FacetComponentEntry = {
  name: string;
  href: string;
  /** Without the "Facet " prefix: inside the section the style is implied. */
  title: string;
  category: string;
};

/**
 * The section's pages that are not a single component, in reading order.
 * The sidebar opens with them and the pager walks them before the components.
 */
const facetIntroLinks = [
  { href: "/facet", label: "Introduction" },
  { href: "/facet/components", label: "Components" },
] as const satisfies readonly FacetNavLink[];

/** Every Facet component in browse order, with the category it is shown under. */
export function getFacetComponentEntries(): FacetComponentEntry[] {
  return getStaticRegistryBrowseModel("component", "facet").groups.flatMap(
    (group) =>
      group.items.flatMap((item) => {
        const href = getRegistryDisplayItem(item.name)?.href;

        return href
          ? [
              {
                name: item.name,
                href,
                title: getStyleLocalTitle(item.title, "facet"),
                category: group.label,
              },
            ]
          : [];
      }),
  );
}

/**
 * The Facet sidebar: the introduction pages, then one group per category in
 * browse order, so the sidebar, the grid and the pager agree on the sequence.
 */
export function getFacetNavGroups(): FacetNavGroup[] {
  const groups: FacetNavGroup[] = [
    { label: "Getting started", items: [...facetIntroLinks] },
  ];

  for (const entry of getFacetComponentEntries()) {
    const link = { href: entry.href, label: entry.title };
    const group = groups.at(-1);

    if (group && group.label === entry.category) {
      group.items.push(link);
    } else {
      groups.push({ label: entry.category, items: [link] });
    }
  }

  return groups;
}
