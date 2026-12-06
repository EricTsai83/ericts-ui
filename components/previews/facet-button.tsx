"use client";

import { Download, Plus, Trash2 } from "lucide-react";

import { FacetButton } from "@/registry/facet/ui/facet-button";

export default function Preview() {
  return (
    <div className="mx-auto flex w-full max-w-lg flex-col items-center gap-6 px-5 py-8">
      <div className="flex flex-wrap items-center justify-center gap-3">
        <FacetButton size="lg">
          <Download data-icon="inline-start" aria-hidden="true" />
          Download
        </FacetButton>
        <FacetButton variant="secondary" size="lg">
          Settings
        </FacetButton>
        <FacetButton variant="outline" size="lg">
          Share
        </FacetButton>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <FacetButton variant="ghost">Cancel</FacetButton>
        <FacetButton variant="destructive">
          <Trash2 data-icon="inline-start" aria-hidden="true" />
          Delete
        </FacetButton>
        <FacetButton variant="link">Learn more</FacetButton>
        <FacetButton size="icon" aria-label="Add">
          <Plus aria-hidden="true" />
        </FacetButton>
        <FacetButton variant="secondary" disabled>
          Disabled
        </FacetButton>
      </div>
    </div>
  );
}
