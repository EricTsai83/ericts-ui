"use client";

import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  Bold,
  Italic,
  Underline,
} from "lucide-react";

import {
  FacetToggleGroup,
  FacetToggleGroupItem,
} from "@/registry/facet/ui/facet-toggle-group";

export default function Preview() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-4">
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
      <FacetToggleGroup
        variant="outline"
        spacing={0}
        defaultValue={["left"]}
        aria-label="Alignment"
      >
        <FacetToggleGroupItem value="left" aria-label="Align left">
          <AlignLeft aria-hidden="true" />
        </FacetToggleGroupItem>
        <FacetToggleGroupItem value="center" aria-label="Align centre">
          <AlignCenter aria-hidden="true" />
        </FacetToggleGroupItem>
        <FacetToggleGroupItem value="right" aria-label="Align right">
          <AlignRight aria-hidden="true" />
        </FacetToggleGroupItem>
      </FacetToggleGroup>
    </div>
  );
}
