"use client";

import { Bookmark } from "lucide-react";

import { FacetToggle } from "@/registry/facet/ui/facet-toggle";

export default function Preview() {
  return (
    <div className="flex items-center gap-2">
      <FacetToggle variant="outline" aria-label="Bookmark">
        <Bookmark aria-hidden="true" />
      </FacetToggle>
      <FacetToggle variant="outline" defaultPressed>
        <Bookmark data-icon="inline-start" aria-hidden="true" />
        Saved
      </FacetToggle>
    </div>
  );
}
