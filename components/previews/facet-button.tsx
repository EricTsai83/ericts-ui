import { Download } from "lucide-react";

import { FacetButton } from "@/registry/facet/ui/facet-button";

export default function Preview() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <FacetButton>
        <Download data-icon="inline-start" aria-hidden="true" />
        Download
      </FacetButton>
      <FacetButton variant="secondary">Settings</FacetButton>
      <FacetButton variant="outline">Share</FacetButton>
      <FacetButton variant="ghost">Cancel</FacetButton>
      <FacetButton variant="destructive">Delete</FacetButton>
    </div>
  );
}
