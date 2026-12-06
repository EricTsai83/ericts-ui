"use client";

import { Bookmark, Mic, Repeat } from "lucide-react";

import { FacetToggle } from "@/registry/facet/ui/facet-toggle";

export default function Preview() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <FacetToggle variant="outline" defaultPressed aria-label="Loop">
        <Repeat aria-hidden="true" />
      </FacetToggle>
      <FacetToggle variant="outline" aria-label="Monitor input">
        <Mic aria-hidden="true" />
      </FacetToggle>
      <FacetToggle>
        <Bookmark data-icon="inline-start" aria-hidden="true" />
        Saved
      </FacetToggle>
      <FacetToggle variant="outline" disabled>
        Disabled
      </FacetToggle>
    </div>
  );
}
