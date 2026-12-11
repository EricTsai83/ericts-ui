"use client";

import { CircleIcon, PlayIcon, SkipBackIcon } from "lucide-react";

import { Button } from "@/registry/facet/ui/button";
import { Kbd } from "@/registry/facet/ui/kbd";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/registry/facet/ui/tooltip";

const controls = [
  { label: "Back to start", shortcut: "Home", icon: SkipBackIcon },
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
      <div className="bevel-panel relative flex w-full max-w-sm flex-wrap items-center gap-x-4 gap-y-3 bg-card p-3 text-sm [--bevel:var(--bevel-sm)] not-dark:[--bevel-panel-face:var(--card)]">
        <div className="grid gap-0.5">
          <span className="font-mono text-base tabular-nums">00:00.0</span>
          <span className="font-mono text-xs text-muted-foreground tabular-nums">
            Take 8 · armed
          </span>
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
                {/* Offset past the panel's 12px padding and facet, plus the
                    usual 8px, so the tooltip opens in clear space above the
                    panel rather than on its edge. */}
                <TooltipContent
                  sideOffset={22}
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
