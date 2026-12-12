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
  "bevel-popup relative w-fit rounded-none bg-foreground px-2 py-1 text-xs text-background outline-hidden [--bevel:var(--bevel-xs)] dark:bg-[color-mix(in_oklab,var(--foreground)_89%,var(--background))] [--bevel-bottom:var(--bevel-tooltip-bottom)] [--bevel-left:var(--bevel-tooltip-left)] [--bevel-panel-face:initial] [--bevel-right:var(--bevel-tooltip-right)] [--bevel-top:var(--bevel-tooltip-top)]";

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
 * Every side gets the same 112px-tall, three-by-three box with its trigger
 * in the middle cell, so the four triggers stand on one floor and at the
 * same x in their columns, and the tooltip grows out on whichever side it
 * opens: the left column always holds the tooltip's width, unseen unless
 * it opens there, so a trigger never shifts to make room. Above and below,
 * the tooltip is centred on its trigger, as it opens, overflowing its
 * zero-width cell rather than widening the trigger's column. The captions
 * stay on the column line under the box.
 */
function SideSpecimen({ side }: { side: (typeof sides)[number] }) {
  const tooltip = <Surface className="whitespace-nowrap">Save take</Surface>;
  const across = "col-start-2 flex w-0 justify-center justify-self-center";

  return (
    <div className="grid h-28 w-fit grid-cols-[auto_auto_auto] grid-rows-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-x-1.5">
      {side === "top" ? (
        <div className={cn(across, "row-start-1 self-end pb-1.5")}>
          {tooltip}
        </div>
      ) : null}
      <div
        className={cn(
          "col-start-1 row-start-2",
          side !== "left" && "invisible",
        )}
      >
        {tooltip}
      </div>
      <div className="col-start-2 row-start-2 flex">
        <HoveredTrigger />
      </div>
      {side === "right" ? (
        <div className="col-start-3 row-start-2">{tooltip}</div>
      ) : null}
      {side === "bottom" ? (
        <div className={cn(across, "row-start-3 self-start pt-1.5")}>
          {tooltip}
        </div>
      ) : null}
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
        className="grid sm:grid-cols-2 xl:grid-cols-4 [&>figure]:max-w-none"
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
 * The tooltip page's transport with Play's tooltip frozen open over it, for
 * a stage wide enough to show a tooltip at work among the controls it labels
 * rather than over one lone trigger. Same readout panel, keys, offsets and
 * keycaps as the live demo, every tooltip centred on its key: the keys stand
 * beside the panel, so the tooltip 6px over its key opens on clear stage, off
 * the panel's lit facet. Only Play's shows here, so the keys keep 12px from
 * the panel; the live demo sets them 64px off it, room for its widest
 * tooltip, Back to start's, to clear the panel centred. The top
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
          <CircleIcon className="size-3 fill-current" aria-hidden="true" />
        </Button>
      </div>
    </div>
  );
}
