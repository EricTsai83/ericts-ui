import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { getRegistryItem, getRegistryItemsByCategory } from "@/lib/registry";
import {
  getRegistryDisplayCategoryDetails,
  getRegistryDisplayItem,
} from "@/lib/registry-display";
import {
  getRegistryKindRegistryCategory,
  type RegistryKind,
} from "@/lib/registry-kind";
import { defaultRegistryStyle, type RegistryStyle } from "@/lib/registry-style";

/**
 * What every item page reads before it draws, whatever its style. The pages
 * themselves (`BaseItemPage`, `FacetItemPage`) load the code their own
 * showcase needs.
 */

/** The props a style's item page takes from its route. */
export type RegistryItemPageProps = {
  name: string;
  kind: RegistryKind;
};

type RegistryItemLookup = RegistryItemPageProps & {
  /** The style whose section the page is in; items of any other style 404. */
  style?: RegistryStyle;
};

export function generateRegistryItemStaticParams(
  kind: RegistryKind,
  style: RegistryStyle = defaultRegistryStyle,
) {
  return getRegistryItemsByCategory(
    getRegistryKindRegistryCategory(kind),
    style,
  ).map((item) => ({ name: item.name }));
}

export function getRegistryItemMetadata({
  name,
  kind,
  style = defaultRegistryStyle,
}: RegistryItemLookup): Metadata {
  const item = getRegistryItemForKind(name, kind, style);

  if (!item) {
    return {};
  }

  return {
    title: item.title,
    description: item.description,
  };
}

/**
 * The item a page shows, and what its header says about it; a name that is
 * not an item of this kind and style 404s.
 */
export function loadRegistryItemPage({
  name,
  kind,
  style = defaultRegistryStyle,
}: RegistryItemLookup) {
  const item = getRegistryItemForKind(name, kind, style);

  if (!item) {
    notFound();
  }

  const displayItem = getRegistryDisplayItem(item.name);
  const categoryLabel = displayItem
    ? getRegistryDisplayCategoryDetails(kind).find(
        (category) => category.slug === displayItem.category,
      )?.label
    : undefined;

  return {
    item,
    displayItem,
    categoryLabel,
    isNextJsOnly: item.meta?.tags?.includes("nextjs-only") ?? false,
  };
}

function getRegistryItemForKind(
  name: string,
  kind: RegistryKind,
  style: RegistryStyle,
) {
  const item = getRegistryItem(name);

  if (
    item?.category !== getRegistryKindRegistryCategory(kind) ||
    item.style !== style
  ) {
    return undefined;
  }

  return item;
}
