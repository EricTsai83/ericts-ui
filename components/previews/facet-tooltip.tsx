"use client";

import type { LucideIcon } from "lucide-react";
import { CircleIcon, PlayIcon, SkipBackIcon } from "lucide-react";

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
  /** Where the tooltip lines up with its key; centred unless set. */
  align?: "start" | "center";
}

// The first key's tooltip, the widest, starts at the key's own edge and runs
// right over the keys, so it stays clear of the readout panel (by the 12px
// gap between them) instead of reaching back over it when centred.
const controls: Control[] = [
  {
    label: "Back to start",
    shortcut: "Home",
    icon: SkipBackIcon,
    align: "start",
  },
  { label: "Play", shortcut: "Space", icon: PlayIcon, primary: true },
  {
    label: "Record",
    shortcut: "R",
    icon: CircleIcon,
    iconClassName: "fill-current text-destructive",
  },
];

export default function Preview() {
  return (
    <TooltipProvider>
      {/* The readout is a panel and the keys stand beside it on the stage,
          so a tooltip 6px over its key opens on clear stage rather than
          across the panel's lit top facet. */}
      <div className="flex items-center gap-3">
        <div className="bevel-panel relative grid gap-0.5 bg-card p-3 text-sm [--bevel:var(--bevel-sm)] not-dark:[--bevel-panel-face:var(--card)]">
          <span className="font-mono text-base tabular-nums">00:00.0</span>
          <span className="font-mono text-xs text-muted-foreground tabular-nums">
            Take 8 · armed
          </span>
        </div>
        <div className="flex items-center gap-2">
          {controls.map(
            ({
              label,
              shortcut,
              icon: Icon,
              primary,
              iconClassName,
              align,
            }) => (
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
                <TooltipContent
                  align={align}
                  className="flex items-center gap-2"
                >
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
