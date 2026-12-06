"use client";

import { BookmarkIcon, Share2Icon, TrashIcon } from "lucide-react";

import { Button } from "@/registry/facet/ui/button";
import { Kbd } from "@/registry/facet/ui/kbd";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/registry/facet/ui/tooltip";

const actions = [
  { label: "Save take", shortcut: "S", icon: BookmarkIcon },
  { label: "Share", shortcut: "⇧S", icon: Share2Icon },
  { label: "Delete", shortcut: "⌫", icon: TrashIcon },
];

export default function Preview() {
  return (
    <TooltipProvider>
      <div className="flex items-center gap-2">
        {actions.map(({ label, shortcut, icon: Icon }) => (
          <Tooltip key={label}>
            <TooltipTrigger
              render={
                <Button variant="outline" size="icon" aria-label={label} />
              }
            >
              <Icon aria-hidden="true" />
            </TooltipTrigger>
            <TooltipContent className="flex items-center gap-2">
              {label}
              <Kbd className="h-4 min-w-4 bg-background/15 px-1 text-[0.65rem] text-background">
                {shortcut}
              </Kbd>
            </TooltipContent>
          </Tooltip>
        ))}
      </div>
    </TooltipProvider>
  );
}
