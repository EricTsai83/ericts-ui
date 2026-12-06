"use client";

import { BookmarkIcon, Share2Icon, TrashIcon } from "lucide-react";

import { FacetButton } from "@/registry/facet/ui/facet-button";
import { FacetKbd } from "@/registry/facet/ui/facet-kbd";
import {
  FacetTooltip,
  FacetTooltipContent,
  FacetTooltipProvider,
  FacetTooltipTrigger,
} from "@/registry/facet/ui/facet-tooltip";

const actions = [
  { label: "Save take", shortcut: "S", icon: BookmarkIcon },
  { label: "Share", shortcut: "⇧S", icon: Share2Icon },
  { label: "Delete", shortcut: "⌫", icon: TrashIcon },
];

export default function Preview() {
  return (
    <FacetTooltipProvider>
      <div className="flex items-center gap-2">
        {actions.map(({ label, shortcut, icon: Icon }) => (
          <FacetTooltip key={label}>
            <FacetTooltipTrigger
              render={
                <FacetButton variant="outline" size="icon" aria-label={label} />
              }
            >
              <Icon aria-hidden="true" />
            </FacetTooltipTrigger>
            <FacetTooltipContent className="flex items-center gap-2">
              {label}
              <FacetKbd className="h-4 min-w-4 bg-background/15 px-1 text-[0.65rem] text-background">
                {shortcut}
              </FacetKbd>
            </FacetTooltipContent>
          </FacetTooltip>
        ))}
      </div>
    </FacetTooltipProvider>
  );
}
