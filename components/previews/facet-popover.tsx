"use client";

import { Share2Icon } from "lucide-react";

import { FacetButton } from "@/registry/facet/ui/facet-button";
import { FacetInput } from "@/registry/facet/ui/facet-input";
import {
  FacetPopover,
  FacetPopoverContent,
  FacetPopoverDescription,
  FacetPopoverHeader,
  FacetPopoverTitle,
  FacetPopoverTrigger,
} from "@/registry/facet/ui/facet-popover";

export default function Preview() {
  return (
    <FacetPopover>
      <FacetPopoverTrigger render={<FacetButton variant="outline" />}>
        <Share2Icon data-icon="inline-start" aria-hidden="true" />
        Share take
      </FacetPopoverTrigger>
      <FacetPopoverContent>
        <FacetPopoverHeader>
          <FacetPopoverTitle>Share “Night drive”</FacetPopoverTitle>
          <FacetPopoverDescription>
            Anyone with the link can listen.
          </FacetPopoverDescription>
        </FacetPopoverHeader>
        <div className="flex gap-2">
          <FacetInput
            readOnly
            defaultValue="studio.fm/t/night-drive"
            aria-label="Share link"
          />
          <FacetButton>Copy</FacetButton>
        </div>
      </FacetPopoverContent>
    </FacetPopover>
  );
}
