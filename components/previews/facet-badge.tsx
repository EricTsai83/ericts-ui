import { CircleCheck } from "lucide-react";

import { FacetBadge } from "@/registry/facet/ui/facet-badge";

export default function Preview() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <FacetBadge>
        <CircleCheck data-icon="inline-start" aria-hidden="true" />
        Live
      </FacetBadge>
      <FacetBadge variant="secondary">Draft</FacetBadge>
      <FacetBadge variant="outline">v2.1</FacetBadge>
      <FacetBadge variant="destructive">Failed</FacetBadge>
    </div>
  );
}
