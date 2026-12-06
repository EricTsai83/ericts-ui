import { ArrowRight, Download, Plus, Trash2 } from "lucide-react";

import { FacetButton } from "@/registry/facet/ui/facet-button";

export default function Preview() {
  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex flex-wrap items-center justify-center gap-2">
        <FacetButton>
          <Download data-icon="inline-start" aria-hidden="true" />
          Export
        </FacetButton>
        <FacetButton variant="secondary">Settings</FacetButton>
        <FacetButton variant="outline">Share</FacetButton>
        <FacetButton variant="ghost">Cancel</FacetButton>
        <FacetButton variant="destructive">
          <Trash2 data-icon="inline-start" aria-hidden="true" />
          Delete
        </FacetButton>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-2">
        <FacetButton size="xs" variant="outline">
          Extra small
        </FacetButton>
        <FacetButton size="sm" variant="outline">
          Small
        </FacetButton>
        <FacetButton size="lg">
          Continue
          <ArrowRight data-icon="inline-end" aria-hidden="true" />
        </FacetButton>
        <FacetButton size="icon" variant="outline" aria-label="Add">
          <Plus aria-hidden="true" />
        </FacetButton>
        <FacetButton disabled>Disabled</FacetButton>
      </div>
    </div>
  );
}
