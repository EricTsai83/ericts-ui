"use client";

import type { ReactNode } from "react";
import { BookmarkIcon, CircleIcon, PlayIcon, SkipBackIcon } from "lucide-react";

import { cn } from "@/lib/utils";
import {
  Specimen,
  SpecimenRow,
  SpecimenSheet,
} from "@/components/facet-specimens/specimen";
import { Button } from "@/registry/facet/ui/button";
import { Kbd } from "@/registry/facet/ui/kbd";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/registry/facet/ui/tooltip";

/**
 * Facet Tooltip's popup recipe, frozen in place: the classes of
 * `TooltipContent` without its positioning and enter/exit motion. Its
 * `data-slot` lets a Kbd inside take its inverted face.
 */
const surface =
  "bevel-popup relative w-fit rounded-none bg-foreground px-2 py-1 text-xs text-background outline-hidden [--bevel:var(--bevel-xs)] dark:bg-[color-mix(in_oklab,var(--foreground)_89%,var(--background))] dark:[--bevel-bottom:var(--bevel-near)] dark:[--bevel-right:var(--bevel-near)]";

function Surface({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <div data-slot="tooltip-content" className={cn(surface, className)}>
      {children}
    </div>
  );
}

/** The trigger under the pointer, as it is while open: a raised tile has no hover face. */
function HoveredTrigger() {
  return (
    <Button variant="outline" size="icon">
      <BookmarkIcon aria-hidden="true" />
    </Button>
  );
}

/**
 * A frozen tooltip on one side of its trigger, 6px off it (`sideOffset`).
 * Each pair sits at its column's start, over its caption like every other
 * part, the trigger on the middle row of the same 112px-tall box so the four
 * triggers share a line and only the tooltip moves: above or below, the two
 * are centered on each other; beside, the tooltip takes its room in the
 * column rather than hanging into the column before it.
 */
const sides = ["top", "right", "bottom", "left"] as const;

export default function TooltipSpecimens() {
  return (
    <SpecimenSheet>
      <SpecimenRow
        title="Content"
        description="A small inverted tile on the narrowest facets; a keycap inside inverts with it."
      >
        <Specimen label="trigger">
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger
                render={
                  <Button
                    variant="outline"
                    size="icon"
                    aria-label="Save take"
                  />
                }
              >
                <BookmarkIcon aria-hidden="true" />
              </TooltipTrigger>
              <TooltipContent>Save take</TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </Specimen>
        <Specimen label="label" forced>
          <Surface>Save take</Surface>
        </Specimen>
        <Specimen label="with kbd" forced>
          <Surface className="flex items-center gap-2">
            Save take
            <Kbd>S</Kbd>
          </Surface>
        </Specimen>
      </SpecimenRow>
      <SpecimenRow
        title="Sides"
        description="It opens on top by default and eases in from the side it opens on."
        className="grid grid-cols-2 xl:grid-cols-4 [&>figure]:max-w-none"
      >
        {sides.map((side) => (
          <Specimen key={side} label={side} forced>
            <div className="grid h-28 w-fit grid-rows-[1fr_auto_1fr] justify-items-center">
              {side === "top" ? (
                <Surface className="mb-1.5 self-end whitespace-nowrap">
                  Save take
                </Surface>
              ) : (
                <span />
              )}
              <div
                className={cn(
                  "flex items-center gap-1.5",
                  side === "left" && "flex-row-reverse",
                )}
              >
                <HoveredTrigger />
                {side === "right" || side === "left" ? (
                  <Surface className="whitespace-nowrap">Save take</Surface>
                ) : null}
              </div>
              {side === "bottom" ? (
                <Surface className="mt-1.5 self-start whitespace-nowrap">
                  Save take
                </Surface>
              ) : null}
            </div>
          </Specimen>
        ))}
      </SpecimenRow>
    </SpecimenSheet>
  );
}

/** The tooltip, frozen open above its hovered trigger, with its keycap. */
export function OpenTooltip() {
  return (
    <div className="flex flex-col items-center gap-1.5">
      <Surface className="flex items-center gap-2">
        Save take
        <Kbd>S</Kbd>
      </Surface>
      <HoveredTrigger />
    </div>
  );
}

/**
 * The tooltip page's transport with Play's tooltip frozen open over it, for
 * a stage wide enough to show a tooltip at work among the controls it labels
 * rather than over one lone trigger. Same readout panel, keys, offsets and
 * keycaps as the live demo: the keys stand beside the panel, so the tooltip
 * 6px over its key opens on clear stage, off the panel's lit facet. The top
 * margin is how far the tooltip rises over the panel, so a stage centering
 * the transport centers it and its tooltip together.
 */
export function OpenTooltipBar() {
  return (
    <div className="mt-5 flex items-center gap-3">
      <div className="bevel-panel relative grid gap-0.5 bg-card p-3 text-sm [--bevel:var(--bevel-sm)] not-dark:[--bevel-panel-face:var(--card)]">
        <span className="font-mono text-base tabular-nums">00:00.0</span>
        <span className="font-mono text-xs text-muted-foreground tabular-nums">
          Take 8 · armed
        </span>
      </div>
      <div className="flex items-center gap-2">
        <Button variant="outline" size="icon">
          <SkipBackIcon aria-hidden="true" />
        </Button>
        <div className="relative">
          <Button size="icon">
            <PlayIcon aria-hidden="true" />
          </Button>
          <Surface className="absolute bottom-[calc(100%+6px)] left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap">
            Play
            <Kbd>Space</Kbd>
          </Surface>
        </div>
        <Button variant="outline" size="icon">
          <CircleIcon
            className="fill-current text-destructive"
            aria-hidden="true"
          />
        </Button>
      </div>
    </div>
  );
}
