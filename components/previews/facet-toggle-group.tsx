"use client";

import { Bold, Italic, Underline } from "lucide-react";

import {
  FacetToggleGroup,
  FacetToggleGroupItem,
} from "@/registry/facet/ui/facet-toggle-group";

export default function Preview() {
  return (
    <FacetToggleGroup
      variant="outline"
      multiple
      defaultValue={["bold"]}
      aria-label="Text formatting"
    >
      <FacetToggleGroupItem value="bold" aria-label="Bold">
        <Bold aria-hidden="true" />
      </FacetToggleGroupItem>
      <FacetToggleGroupItem value="italic" aria-label="Italic">
        <Italic aria-hidden="true" />
      </FacetToggleGroupItem>
      <FacetToggleGroupItem value="underline" aria-label="Underline">
        <Underline aria-hidden="true" />
      </FacetToggleGroupItem>
    </FacetToggleGroup>
  );
}
