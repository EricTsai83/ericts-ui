import { getStaticRegistryBrowseModel } from "@/lib/registry-browse.server";
import { registryKindList } from "@/lib/registry-kind";
import { registryStyles } from "@/lib/registry-style";

// Compiling throws on duplicated, missing, or uncategorized items, so a broken
// taxonomy fails here rather than halfway through prerendering.
let total = 0;
for (const style of registryStyles) {
  for (const kind of registryKindList) {
    total += getStaticRegistryBrowseModel(kind, style).listPlan.sequences
      .alphabetical.length;
  }
}
console.log(
  `Registry browse validation passed (${registryStyles.length} styles, ${registryKindList.length} kinds, ${total} items).`,
);
