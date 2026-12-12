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
  "bevel-popup relative w-fit rounded-none bg-(--bevel-tooltip-face) px-2 py-1 text-xs text-background outline-hidden [--bevel:var(--bevel-xs)] [--bevel-bottom:var(--bevel-tooltip-bottom)] [--bevel-left:var(--bevel-tooltip-left)] [--bevel-panel-face:initial] [--bevel-popup-bottom:initial] [--bevel-popup-right:initial] [--bevel-right:var(--bevel-tooltip-right)] [--bevel-top:var(--bevel-tooltip-top)]";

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

const sides = ["top", "right", "bottom", "left"] as const;

/**
 * A frozen tooltip on one side of its trigger, 6px off it (`sideOffset`).
 * The part's box is the trigger and its tooltip together, in the flow, so
 * it starts on the column line its caption sits on: above and below, the
 * tooltip opens at `align="start"`, its left edge on the trigger's on the
 * line; to the right, the trigger stands on the line with the tooltip
 * after it; to the left, the tooltip stands on the line with the trigger
 * after it. Three rows, the room for a tooltip over and under the
 * trigger's, fill a 112px box, so the four triggers stand on one floor.
 */
function SideSpecimen({ side }: { side: (typeof sides)[number] }) {
  const tooltip = <Surface className="whitespace-nowrap">Save take</Surface>;

  return (
    <div className="grid h-28 w-fit grid-rows-[1fr_auto_1fr] justify-items-start">
      <div className="flex items-end pb-1.5">
        {side === "top" ? tooltip : null}
      </div>
      <div className="flex items-center gap-1.5">
        {side === "left" ? tooltip : null}
        <HoveredTrigger />
        {side === "right" ? tooltip : null}
      </div>
      <div className="flex items-start pt-1.5">
        {side === "bottom" ? tooltip : null}
      </div>
    </div>
  );
}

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
        {/* Every part sits on the row's floor, its box's bottom on the
            trigger's, captions on one line. The labels never wrap: a
            narrow column on a phone broke "Save take" over two lines and
            stood the tooltip a line taller than the trigger beside it. */}
        <Specimen label="label" forced>
          <Surface className="whitespace-nowrap">Save take</Surface>
        </Specimen>
        <Specimen label="with kbd" forced>
          <Surface className="flex items-center gap-2 whitespace-nowrap">
            Save take
            <Kbd>S</Kbd>
          </Surface>
        </Specimen>
      </SpecimenRow>
      <SpecimenRow
        title="Sides"
        description="It opens on top by default and eases in from the side it opens on."
        // Two columns up to the widest plate. Each part holds its tooltip,
        // so nothing overhangs a column's line or the plate's edge.
        className="grid grid-cols-2 xl:grid-cols-4 [&>figure]:max-w-none"
      >
        {sides.map((side) => (
          <Specimen key={side} label={side} forced>
            <SideSpecimen side={side} />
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
 * The tooltip page's transport panel with Play's tooltip frozen open over
 * it, for a stage wide enough to show a tooltip at work among the controls
 * it labels rather than over one lone trigger. Same 448px panel, readout,
 * keys, offset and keycap as the live demo: the readout at the panel's
 * start, the keys 8px apart at its end, the tooltip 6px over Play and
 * centred on it. The panel's 44px top holds the tooltip and its 6px offset
 * with 14px to spare, the panel's own side inset, so the tooltip never lies across the
 * panel's bevel and a stage centering the panel centers the tooltip with
 * it.
 */
export function OpenTooltipBar() {
  return (
    <div className="flex w-full justify-center">
      <div className="bevel-panel relative flex w-full max-w-md flex-wrap items-center gap-x-4 gap-y-3 bg-card px-3.5 pt-11 pb-3 text-sm [--bevel:var(--bevel-sm)] not-dark:[--bevel-panel-face:var(--card)]">
        <div className="grid gap-0.5 font-mono tabular-nums">
          <span className="text-base">00:00.0</span>
          <span className="text-xs text-muted-foreground">Take 8 · armed</span>
        </div>
        <div className="ms-auto flex items-center gap-2">
          <Button variant="outline" size="icon">
            <SkipBackIcon aria-hidden="true" />
          </Button>
          <div className="relative">
            <Button size="icon">
              <PlayIcon aria-hidden="true" />
            </Button>
            <Surface className="absolute bottom-[calc(100%+6px)] left-1/2 z-10 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap">
              Play
              <Kbd>Space</Kbd>
            </Surface>
          </div>
          <Button variant="outline" size="icon">
            <CircleIcon className="size-3 fill-current" aria-hidden="true" />
          </Button>
        </div>
      </div>
    </div>
  );
}
