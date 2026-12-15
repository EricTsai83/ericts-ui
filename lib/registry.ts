import type { CssRules } from "@/lib/css-rules";
import {
  getRegistryKindFromCategory,
  getRegistryKindSegment,
} from "@/lib/registry-kind";
import {
  defaultRegistryStyle,
  getRegistryStyle,
  getRegistryStylePathPrefix,
  type RegistryStyle,
} from "@/lib/registry-style";
import { normalizeSearchText, uniqueStrings } from "@/lib/text";
import registry from "@/registry.json";

type RegistryFile = {
  path: string;
  type: string;
  target?: string;
};

type RegistryItemMeta = {
  tags?: string[];
  effects?: string[];
  cssOnly?: boolean;
  references?: Array<{
    label: string;
    href: string;
  }>;
};

/** Theme variables `shadcn add` writes into the project's global stylesheet. */
export type RegistryCssVars = Partial<
  Record<"theme" | "light" | "dark", Record<string, string>>
>;

type RegistrySourceItem = {
  name: string;
  type: string;
  title?: string;
  description?: string;
  categories?: string[];
  meta?: RegistryItemMeta;
  cssVars?: RegistryCssVars;
  /** Rules `shadcn add` writes into the project's global stylesheet. */
  css?: CssRules;
  registryDependencies?: string[];
  dependencies?: string[];
  files?: RegistryFile[];
};

export type RegistryItem = RegistrySourceItem & {
  category: string;
  style: RegistryStyle;
  href: string;
  registryUrl: string;
  searchTerms: string[];
};

function getCategory(item: RegistrySourceItem) {
  const files = item.files ?? [];

  if (
    item.type === "registry:block" ||
    files.some((file) => file.path.includes("/blocks/"))
  ) {
    return "blocks";
  }

  if (
    files.some(
      (file) => file.path.includes("/ui/") || file.type === "registry:ui",
    )
  ) {
    return "ui";
  }

  if (
    files.some(
      (file) => file.path.includes("/hooks/") || file.type === "registry:hook",
    )
  ) {
    return "hooks";
  }

  return item.type.replace("registry:", "");
}

const registrySourceItems = registry.items as RegistrySourceItem[];

function getSearchTerms(item: RegistrySourceItem, category: string) {
  return uniqueStrings([
    item.name,
    item.title,
    category,
    ...(item.categories ?? []),
    ...(item.meta?.tags ?? []),
    ...(item.meta?.effects ?? []),
    ...(item.meta?.cssOnly
      ? ["css-only alternative", "css alternative", "css-only", "css version"]
      : []),
  ]);
}

function getHref(
  item: RegistrySourceItem,
  category: string,
  style: RegistryStyle,
) {
  const kind = getRegistryKindFromCategory(category);
  const segment = kind ? getRegistryKindSegment(kind) : "components";

  return `${getRegistryStylePathPrefix(style)}/${segment}/${item.name}`;
}

export const registryItems: RegistryItem[] = registrySourceItems.map((item) => {
  const category = getCategory(item);
  const style = getRegistryStyle(item);

  return {
    ...item,
    category,
    style,
    href: getHref(item, category, style),
    registryUrl: `/r/${item.name}.json`,
    searchTerms: getSearchTerms(item, category),
  };
});

const registryItemByName = new Map(
  registryItems.map((item) => [item.name, item]),
);

export function getRegistryItem(name: string) {
  return registryItemByName.get(name);
}

export function getRegistryItemsByCategory(
  category: string,
  style: RegistryStyle = defaultRegistryStyle,
) {
  return registryItems.filter(
    (item) => item.category === category && item.style === style,
  );
}

/** The item name behind a registry dependency URL on this registry. */
function getLocalRegistryDependencyName(dependency: string) {
  return dependency.match(/\/r\/([a-z0-9-]+)\.json$/)?.[1];
}

/**
 * The items on this registry `item` lists as registry dependencies, in the
 * order it lists them; dependencies on other registries are left out.
 */
export function getLocalRegistryDependencies(item: RegistryItem) {
  return (item.registryDependencies ?? []).flatMap((dependency) => {
    const name = getLocalRegistryDependencyName(dependency);
    const dependencyItem = name ? getRegistryItem(name) : undefined;

    return dependencyItem ? [dependencyItem] : [];
  });
}

/**
 * The themes on this registry an item depends on, by name. `shadcn add`
 * writes a theme's values over a project's existing ones only when the theme
 * is named in the command; pulled in as a dependency, it adds the variables
 * the project lacks and keeps the rest, so a project made by `shadcn init`
 * would keep its own colors, radius and fonts. An install command names these
 * before the item.
 */
export function getRegistryThemeDependencies(item: RegistryItem) {
  return getLocalRegistryDependencies(item).flatMap((dependency) =>
    dependency.type === "registry:theme" ? [dependency.name] : [],
  );
}

export function getRegistryItemBadges(item: RegistryItem, limit = 5) {
  const badges = uniqueStrings([
    item.categories?.[0],
    item.meta?.effects?.[0],
    item.meta?.cssOnly ? "CSS-only alternative" : undefined,
  ]);

  return {
    visible: badges.slice(0, limit),
    hiddenCount: Math.max(0, badges.length - limit),
  };
}

/**
 * What a list of items (`RegistryItemsBrowser`) needs of one item, worked out
 * here on the server so the browser receives two strings rather than the
 * item's metadata and the rules for reading it.
 */
export type RegistryListItem = {
  name: string;
  title?: string;
  href: string;
  viewHref?: string;
  /** The item's group label, shown on a card outside its group. */
  categoryLabel?: string;
  /** Short facts shown after the category: framework, effect, CSS-only. */
  traits: string[];
  /** Everything a search may match, already normalized. */
  searchText: string;
};

type RegistryListSource = Pick<
  RegistryItem,
  "name" | "title" | "href" | "categories" | "meta"
> &
  Partial<Pick<RegistryItem, "searchTerms">>;

export function toRegistryListItem(
  item: RegistryListSource,
  placement: { groupLabel?: string; viewHref?: string } = {},
): RegistryListItem {
  return {
    name: item.name,
    title: item.title,
    href: item.href,
    viewHref: placement.viewHref,
    // `groupLabel` is the taxonomy the group headings use; the raw slug is
    // only a fallback for an item with no display config.
    categoryLabel: placement.groupLabel ?? item.categories?.[0],
    traits: uniqueStrings([
      item.meta?.tags?.includes("nextjs-only") ? "Next.js only" : undefined,
      item.meta?.effects?.[0],
      item.meta?.cssOnly ? "CSS-only alternative" : undefined,
    ]),
    searchText: normalizeSearchText(
      uniqueStrings([item.title, item.name, ...(item.searchTerms ?? [])]).join(
        " ",
      ),
    ),
  };
}
