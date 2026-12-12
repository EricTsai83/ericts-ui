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

/** `DialogHeader`, with the title and description its parts would render. */
function Header() {
  return (
    <DialogHeader>
      <div
        data-slot="dialog-title"
        className="text-base leading-none font-semibold"
      >
        Rename take
      </div>
      <div
        data-slot="dialog-description"
        className="text-sm leading-normal text-pretty text-muted-foreground font-stretch-[92%]"
      >
        The new name shows everywhere this take is used.
      </div>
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
      >
        <Specimen captionTop label="closed">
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
        {/* The open dialog's scrim runs out through the plate's padding to
            16px short of its top, end and bottom edges, and half the gap
            back toward the closed one: the dimmed part of the plate is the
            viewport the dialog opened over, with the plate's grid still
            showing round it. */}
        <Specimen
          captionTop
          label="open"
          forced
          className="relative isolate ps-7"
        >
          <div
            aria-hidden="true"
            className={cn(
              scrimClassName,
              "-inset-y-2 -start-3 -end-2 sm:-inset-y-4 sm:-end-4",
            )}
          />
          <OpenDialog />
        </Specimen>
      </SpecimenRow>
      <SpecimenRow
        title="Close button"
        description="showCloseButton sets a ghost button in the corner; on the footer, a Close in the tray."
        className="grid grid-cols-[repeat(auto-fit,minmax(15rem,1fr))] [&>figure]:max-w-none"
      >
        <Specimen label="corner" forced>
          <Surface className="w-60">
            <Header />
            <DialogFooter>
              <Button>Save</Button>
            </DialogFooter>
          </Surface>
        </Specimen>
        <Specimen label="footer" forced>
          <Surface closeButton={false} className="w-60">
            <Header />
            <DialogFooter>
              <Button variant="outline">Close</Button>
              <Button>Save</Button>
            </DialogFooter>
          </Surface>
        </Specimen>
        <Specimen label="none" forced>
          <Surface closeButton={false} className="w-60">
            <Header />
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
 * The scrim the open specimen lays. Dark keeps `DialogOverlay`'s black at
 * 60%; light is ink at 11% rather than the overlay's 18%, since a page-sized
 * dim cut down to a plate was the heaviest thing on a cream page.
 * Translucent, so the stage's grid shows through it the way a page shows
 * through the real one.
 */
const scrimClassName = "absolute -z-10 bg-foreground/11 dark:bg-black/60";

/**
 * The scrim a filled stage lays: ink at 11% in light, black at 50% in dark,
 * so a dialog frozen open in a grid of other cells dims its own cell without
 * reading as the heaviest block on the page. It stops 16px short of the
 * stage's edges, so the stage's grid frames it.
 */
const stageScrimClassName = "absolute -z-10 bg-foreground/11 dark:bg-black/50";

/**
 * The demo's dialog, frozen open over its scrim. With `fill` a lighter
 * scrim covers the nearest positioned box to 16px short of its edges, as
 * the real one covers the viewport, and the tile sits centred on it; otherwise it is the tile
 * alone, for a specimen that lays its own scrim (see `DialogSpecimens`).
 * A hard-edged dim, never a feathered one: a soft shape was the one
 * out-of-focus thing in a system of hard edges and read as a smudge.
 */
export function OpenDialog({ fill = false }: { fill?: boolean }) {
  return (
    <div
      className={
        fill
          ? "absolute inset-0 isolate flex items-center justify-center p-10"
          : "relative"
      }
    >
      {fill ? (
        <div
          aria-hidden="true"
          className={cn(stageScrimClassName, "inset-4")}
        />
      ) : null}
      <Surface>
        <Header />
        <NameField />
        <DialogFooter>
          <Button variant="ghost">Cancel</Button>
          <Button>Save</Button>
        </DialogFooter>
      </Surface>
    </div>
  );
}
