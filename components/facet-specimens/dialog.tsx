"use client";

import type { ReactNode } from "react";
import { XIcon } from "lucide-react";

import { cn } from "@/lib/utils";
import {
  Specimen,
  SpecimenRow,
  SpecimenSheet,
} from "@/components/facet-specimens/specimen";
import { Button } from "@/registry/facet/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/registry/facet/ui/dialog";
import { Input } from "@/registry/facet/ui/input";

/**
 * Facet Dialog's popup recipe, frozen in place at a reduced width: the
 * classes of `DialogContent` without its fixed centering and enter/exit
 * motion.
 */
const surface =
  "bevel-panel relative not-dark:[--bevel-panel-face:var(--popover)] grid [&:has(>[data-corner])_[data-slot=dialog-title]]:pe-8 w-80 [--bevel:var(--bevel-md)] gap-4 rounded-none bg-popover p-5 text-sm text-popover-foreground shadow-xl dark:shadow-2xl outline-none";

function Surface({
  closeButton = true,
  className,
  children,
}: {
  closeButton?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div data-slot="dialog-content" className={cn(surface, className)}>
      {children}
      {closeButton ? (
        <Button
          data-corner=""
          variant="ghost"
          size="icon-sm"
          className="absolute top-3 right-3"
        >
          <XIcon aria-hidden="true" />
          <span className="sr-only">Close</span>
        </Button>
      ) : null}
    </div>
  );
}

/**
 * `DialogHeader`, with the title and description its parts would render;
 * `description={false}` sets the title alone, for a plate whose specimens
 * differ only in their close affordance.
 */
function Header({ description = true }: { description?: boolean }) {
  return (
    <DialogHeader>
      <div
        data-slot="dialog-title"
        className="text-base leading-none font-semibold"
      >
        Rename take
      </div>
      {description ? (
        <div
          data-slot="dialog-description"
          className="text-sm leading-normal text-pretty text-muted-foreground font-stretch-[92%]"
        >
          The new name shows everywhere this take is used.
        </div>
      ) : null}
    </DialogHeader>
  );
}

function NameField() {
  return (
    <label className="grid gap-1.5 text-sm font-medium">
      Name
      <Input defaultValue="Night drive" />
    </label>
  );
}

export default function DialogSpecimens() {
  return (
    <SpecimenSheet>
      <SpecimenRow
        title="States"
        description="A raised tile over a scrim; the footer is a tray below a groove."
        className="[&>figure:last-child]:max-w-none [&>figure:last-child]:flex-[1_1_auto]"
      >
        {/* Each part starts under its caption, as on every plate and as
            Popover's States plate sets its closed trigger: the closed
            trigger 12px under its caption at the top of its column, not
            centred down the open tile's height, where it sat on the plate's
            floor far from the caption naming it. */}
        <Specimen
          captionTop
          label="closed"
          className="self-start [&>figcaption]:leading-5"
        >
          <Dialog>
            <DialogTrigger render={<Button variant="outline" />}>
              Rename take
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Rename take</DialogTitle>
                <DialogDescription>
                  The new name shows everywhere this take is used.
                </DialogDescription>
              </DialogHeader>
              <NameField />
              <DialogFooter>
                <DialogClose render={<Button variant="ghost" />}>
                  Cancel
                </DialogClose>
                <DialogClose render={<Button />}>Save</DialogClose>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </Specimen>
        {/* The open specimen takes the rest of the plate, and its scrim runs
            out through the plate's padding to its top, end and bottom edges,
            and half the gap back toward the closed one: the dimmed part of
            the plate is the viewport the dialog opened over, edge to edge
            as a real scrim covers it, never inset from it. The tile is
            centred on the scrim both ways: the space under it matches the
            caption's 20px line and 12px gap over it, and its start margin
            is the difference between the scrim's end and start overhangs,
            which shifts it by half that. On a phone it always wraps under
            the closed one and narrows to the plate rather than run off it;
            its scrim then runs to the plate's start edge too and up to half
            the gap under the closed one, 16px over the caption, so the
            space under the tile drops to 24px to match. The tile takes the
            live DialogContent's 448px (sm:max-w-md), so its description
            breaks where the real dialog's does. */}
        <Specimen
          captionTop
          label="open"
          forced
          className="relative isolate pb-6 max-sm:basis-full sm:pb-8 [&>figcaption]:leading-5"
        >
          <div
            aria-hidden="true"
            className={cn(
              scrimClassName,
              "absolute -start-6 -end-6 -top-4 -bottom-6 -z-10 sm:-inset-y-8 sm:-start-3 sm:-end-8",
            )}
          />
          <div className="w-full max-w-md self-center *:data-[slot=dialog-content]:w-full sm:ms-5">
            <OpenDialog />
          </div>
        </Specimen>
      </SpecimenRow>
      <SpecimenRow
        title="Close button"
        description="showCloseButton sets a ghost button in the corner; on the footer, a Close in the tray."
        // One shared 320px tile for all three, so they differ only in their
        // close affordance; two up where the plate holds two, the third
        // wrapping under the first, and on a phone one column, the three
        // then as wide as the plate allows. The sm max width is the row's
        // per-column cap, lifted so a tile is never cut to a third.
        className="grid grid-cols-[repeat(auto-fit,minmax(min(20rem,100%),1fr))] [&>figure]:max-w-none [&>figure]:min-w-0 sm:[&>figure]:max-w-none"
      >
        <Specimen label="corner" forced>
          <Surface className="w-80 max-w-full">
            <Header description={false} />
            <DialogFooter>
              <Button>Save</Button>
            </DialogFooter>
          </Surface>
        </Specimen>
        <Specimen label="footer" forced>
          <Surface closeButton={false} className="w-80 max-w-full">
            <Header description={false} />
            <DialogFooter>
              <Button variant="outline">Close</Button>
              <Button>Save</Button>
            </DialogFooter>
          </Surface>
        </Specimen>
        <Specimen label="none" forced>
          <Surface closeButton={false} className="w-80 max-w-full">
            <Header description={false} />
            <DialogFooter>
              <Button>Save</Button>
            </DialogFooter>
          </Surface>
        </Specimen>
      </SpecimenRow>
    </SpecimenSheet>
  );
}

/**
 * The scrim a frozen dialog lays, `DialogOverlay`'s own `--bevel-scrim`
 * (the ink's hue at 15% in light, black at 60% in dark), so the frozen one
 * dims its stage as the real one dims the page. Translucent, so the stage's grid shows
 * through it the way a page shows through the real one.
 */
const scrimClassName = "bg-(--bevel-scrim)";

/**
 * The demo's dialog, frozen open. With `fill` the scrim covers the nearest
 * positioned box (an index cell's stage) edge to edge, as the real one
 * covers the viewport, and the tile sits centred on it both ways. That
 * scrim is drawn at two thirds of `--bevel-scrim`'s alpha, in both modes,
 * so the index's Dialog cell reads as a dimmed stage without outweighing
 * the cell beside it; a component page's plates keep the full scrim. Filled,
 * the tile takes the index cell's 352px measure, the width every other cell
 * of the row pairs, rather than its own 320px.
 * Otherwise it is the tile alone, for a specimen that lays its own
 * scrim over its plate cell (see `DialogSpecimens`).
 * A hard-edged dim, never a feathered one: a soft shape was the one
 * out-of-focus thing in a system of hard edges and read as a smudge.
 */
export function OpenDialog({ fill = false }: { fill?: boolean }) {
  const tile = (
    <Surface className={fill ? "w-full max-w-[22rem]" : undefined}>
      <Header />
      <NameField />
      <DialogFooter>
        <Button variant="ghost">Cancel</Button>
        <Button>Save</Button>
      </DialogFooter>
    </Surface>
  );

  return fill ? (
    <div className="absolute inset-0 isolate flex items-center justify-center p-10">
      <div
        aria-hidden="true"
        className={cn(
          scrimClassName,
          "absolute inset-0 -z-10 opacity-[calc(2/3)]",
        )}
      />
      {tile}
    </div>
  ) : (
    tile
  );
}
