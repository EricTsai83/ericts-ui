"use client";

import { HeaderActions } from "@/components/header-actions";
import { Kbd } from "@/registry/facet/ui/kbd";

/**
 * The site's header actions on a Facet page. The search opens a field, so
 * it is cut as one: sunk into the header as a well on xs facets, the
 * Input's floor (the card in light, the muted step in dark) with no
 * outline of its own, the shortcut on Facet Kbd keys. A client component,
 * so the keys can be handed to the shared header as a render prop; base
 * pages keep their own field.
 */
export function FacetHeaderActions() {
  return (
    <HeaderActions
      searchClassName="bevel-inset bg-card [--bevel:var(--bevel-xs)] text-muted-foreground hover:bg-card hover:text-foreground focus-visible:ring-0 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-ring focus-visible:outline-solid dark:bg-muted dark:hover:bg-muted"
      renderKey={(key) => <Kbd>{key}</Kbd>}
    />
  );
}
