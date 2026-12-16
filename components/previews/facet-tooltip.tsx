"use client";

import type { LucideIcon } from "lucide-react";
import { CircleIcon, PlayIcon, SkipBackIcon } from "lucide-react";

import { facetPanel } from "@/lib/facet-panel";
import { cn } from "@/lib/utils";
import { Button } from "@/registry/facet/ui/button";
import { Kbd } from "@/registry/facet/ui/kbd";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/registry/facet/ui/tooltip";

interface Control {
  label: string;
  shortcut: string;
  icon: LucideIcon;
  primary?: boolean;
  iconClassName?: string;
}

// Record is armed, not recording, so its dot is a small one in the key's ink: an
// ember dot at rest competed with Play, the one crimson key.
const controls: Control[] = [
  { label: "Back to start", shortcut: "Home", icon: SkipBackIcon },
  { label: "Play", shortcut: "Space", icon: PlayIcon, primary: true },
  {
    label: "Record",
    shortcut: "R",
    icon: CircleIcon,
    iconClassName: "size-3 fill-current",
  },
];

export default function Preview() {
  return (
    <TooltipProvider>
      {/* One 448px transport panel, a fragment of a recorder: the readout
          at its start and the keys 8px apart at its end, each tooltip
          centred 6px over its key. The panel's 44px top holds the 30px
          tooltip and offset with 14px over them, its side inset, so the tooltip
          never lies across the panel's bevel. Below the panel's measure the
          keys wrap under the readout rather than crush it. */}
      <div
        className={cn(
          facetPanel,
          "flex w-full max-w-md flex-wrap items-center gap-x-4 gap-y-3 px-3.5 pt-11 pb-3",
        )}
      >
        <div className="grid gap-0.5 font-mono tabular-nums">
          <span className="text-base">00:00.0</span>
          <span className="text-xs text-muted-foreground">Take 8 · armed</span>
        </div>
        <div className="ms-auto flex items-center gap-2">
          {controls.map(
            ({ label, shortcut, icon: Icon, primary, iconClassName }) => (
              <Tooltip key={label}>
                <TooltipTrigger
                  render={
                    <Button
                      variant={primary ? "default" : "outline"}
                      size="icon"
                      aria-label={label}
                    />
                  }
                >
                  <Icon className={iconClassName} aria-hidden="true" />
                </TooltipTrigger>
                {/* At the default 6px, as in the specimens. */}
                <TooltipContent className="flex items-center gap-2">
                  {label}
                  <Kbd>{shortcut}</Kbd>
                </TooltipContent>
              </Tooltip>
            ),
          )}
        </div>
      </div>
    </TooltipProvider>
  );
}
