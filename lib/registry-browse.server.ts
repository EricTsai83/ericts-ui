import "server-only";

import { buildRegistryBrowseModel } from "@/lib/registry-browse-build";
import {
  getRegistryDisplayCategoryDetails,
  getRegistryDisplayItems,
  getRegistryDisplayItemsByCategory,
} from "@/lib/registry-display";
import type { RegistryKind } from "@/lib/registry-kind";
import { defaultRegistryStyle, type RegistryStyle } from "@/lib/registry-style";

function compileKind(kind: RegistryKind, style: RegistryStyle) {
  const groups = getRegistryDisplayCategoryDetails(kind).map((category) => ({
    category: category.slug,
    label: category.label,
    description: category.description,
    // Only the fields the client needs; `browsable` is set only where it hides
    // an item, so it never reaches the fullscreen payload.
    items: getRegistryDisplayItemsByCategory(kind, category.slug, style).map(
      ({ name, title, category, viewHref, browsable }) => ({
        name,
        title,
        category,
        viewHref,
        ...(browsable === false && { browsable }),
      }),
    ),
  }));
  return buildRegistryBrowseModel(
    groups,
    getRegistryDisplayItems(kind, style).map((item) => item.name),
  );
}

// One compilation per style and kind per build worker, shared by the homepage,
// the list page, and every fullscreen page of that kind.
const catalog = new Map<string, ReturnType<typeof compileKind>>();
export function getStaticRegistryBrowseModel(
  kind: RegistryKind,
  style: RegistryStyle = defaultRegistryStyle,
) {
  const key = `${style}:${kind}`;
  let model = catalog.get(key);
  if (!model) {
    model = compileKind(kind, style);
    catalog.set(key, model);
  }
  return model;
}
