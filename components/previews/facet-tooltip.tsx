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
      {/* The readout is a panel and the keys stand beside it on the stage,
          so a tooltip 6px over its key opens on clear stage rather than
          across the panel's lit top facet. Every tooltip is centred on its
          key, the default; the 64px between panel and keys lets the widest,
          Back to start's, reach half its overhang back and still clear the
          panel by 10px. */}
      <div className="flex items-center gap-16">
        <div className="bevel-panel relative grid gap-0.5 bg-card p-3 text-sm [--bevel:var(--bevel-sm)] not-dark:[--bevel-panel-face:var(--card)]">
          <span className="font-mono text-base tabular-nums">00:00.0</span>
          <span className="font-mono text-xs text-muted-foreground tabular-nums">
            Take 8 · armed
          </span>
        </div>
        <div className="flex items-center gap-2">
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
