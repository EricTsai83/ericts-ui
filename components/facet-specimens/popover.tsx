"use client";

import type { ReactNode } from "react";
import { Share2Icon } from "lucide-react";

import { cn } from "@/lib/utils";
import {
  Specimen,
  SpecimenRow,
  SpecimenSheet,
} from "@/components/facet-specimens/specimen";
import { Button } from "@/registry/facet/ui/button";
import { Input } from "@/registry/facet/ui/input";
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/registry/facet/ui/popover";

/**
 * Facet Popover's popup recipe, frozen in place: the classes of
 * `PopoverContent` without its positioning and enter/exit motion.
 */
const surface =
  "bevel-popup relative not-dark:[--bevel-panel-face:var(--popover)] flex w-72 [--bevel:var(--bevel-sm)] flex-col gap-2.5 rounded-none bg-popover p-3 text-sm text-popover-foreground shadow-md dark:shadow-lg outline-hidden";

function Surface({ children }: { children: ReactNode }) {
  return (
    <div data-slot="popover-content" className={surface}>
      {children}
    </div>
  );
}

/** `PopoverHeader`, with the title and description its parts would render. */
function Header() {
  return (
    <PopoverHeader>
      <div className="font-medium">Share “Night drive”</div>
      <div className="leading-normal text-pretty text-muted-foreground font-stretch-[92%]">
        Anyone with the link can listen.
      </div>
    </PopoverHeader>
  );
}

function LinkField() {
  return (
    <div className="flex gap-2">
      <Input
        readOnly
        defaultValue="studio.fm/t/night-drive"
        aria-label="Share link"
      />
      <Button>Copy</Button>
    </div>
  );
}

function TriggerLabel() {
  return (
    <>
      <Share2Icon data-icon="inline-start" aria-hidden="true" />
      Share take
    </>
  );
}

export default function PopoverSpecimens() {
  return (
    <SpecimenSheet>
      <SpecimenRow
        title="States"
        description="Open, the trigger stays pressed and the tile grows from it, 6px below."
      >
        {/* Each part starts under its caption, as on every plate: the
            closed trigger at its column's start, the open popup's start
            under its caption with the pressed trigger at the popup's end. */}
        <Specimen captionTop label="closed">
          <Popover>
            <PopoverTrigger render={<Button variant="outline" />}>
              <TriggerLabel />
            </PopoverTrigger>
            <PopoverContent align="start">
              <PopoverHeader>
                <PopoverTitle>Share “Night drive”</PopoverTitle>
                <PopoverDescription>
                  Anyone with the link can listen.
                </PopoverDescription>
              </PopoverHeader>
              <LinkField />
            </PopoverContent>
          </Popover>
        </Specimen>
        <Specimen captionTop label="open" forced>
          <OpenPopover />
        </Specimen>
      </SpecimenRow>
      <SpecimenRow
        title="Content"
        description="A raised tile with a drop shadow; parts stack 10px apart."
      >
        <Specimen label="popover-header" forced>
          <Surface>
            <Header />
          </Surface>
        </Specimen>
        <Specimen label="header · field" forced>
          <Surface>
            <Header />
            <LinkField />
          </Surface>
        </Specimen>
      </SpecimenRow>
    </SpecimenSheet>
  );
}

/**
 * The demo's popover, frozen open under its pressed trigger. It ends at the
 * trigger's end, as the demo's does, on the sheet and in the index cell
 * alike, so the frozen one and the live one read as one arrangement; a
 * stage centres the whole footprint, popup and trigger together.
 */
export function OpenPopover({
  align = "end",
}: {
  align?: "center" | "start" | "end";
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-1.5",
        align === "start" && "items-start",
        align === "center" && "items-center",
        align === "end" && "items-end",
      )}
    >
      {/* Pressed, the trigger draws in from its edges; a live popup lines up
          with the edge it draws, so the frozen trigger steps out by that
          inset to meet its popup's start or end. */}
      <Button
        variant="outline"
        aria-expanded="true"
        className={cn(
          align === "start" &&
            "-translate-x-[calc((1-var(--bevel-press-scale,1))*50%)]",
          align === "end" &&
            "translate-x-[calc((1-var(--bevel-press-scale,1))*50%)]",
        )}
      >
        <TriggerLabel />
      </Button>
      <Surface>
        <Header />
        <LinkField />
      </Surface>
    </div>
  );
}
