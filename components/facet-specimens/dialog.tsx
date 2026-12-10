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
  "bevel-panel relative grid w-80 [--bevel:var(--bevel-md)] gap-4 rounded-none bg-popover p-5 text-sm text-popover-foreground shadow-xl dark:shadow-2xl outline-none";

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
      <div className="text-base leading-none font-semibold">Rename take</div>
      <div className="text-sm leading-normal text-muted-foreground">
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
        <Specimen captionTop label="open" forced>
          <OpenDialog />
        </Specimen>
      </SpecimenRow>
      <SpecimenRow
        title="Close button"
        description="showCloseButton sets a ghost button in the corner; on the footer, a Close in the tray."
        className="grid grid-cols-[repeat(auto-fit,minmax(15rem,1fr))]"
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
 * The demo's dialog, frozen open over its scrim (the scrim recipe of
 * `DialogOverlay`, dimmed a cool graphite rather than warm grey in the
 * light, to match the dark mode's dim). The scrim is a hard-edged
 * rectangle, a miniature of the viewport the real one covers, with the tile
 * centred on it: a feathered dim was the one soft, out-of-focus shape in a
 * system of hard edges and read as a smudge. With `fill` it is inset 24px
 * from the nearest positioned box; otherwise it frames the tile 40px out.
 */
export function OpenDialog({ fill = false }: { fill?: boolean }) {
  return (
    <div
      className={
        fill
          ? "absolute inset-0 isolate flex items-center justify-center p-10"
          : "relative isolate p-10"
      }
    >
      <div
        aria-hidden="true"
        className={cn(
          "absolute -z-10 bg-[oklch(0.2_0.01_268/0.22)] dark:bg-black/55",
          fill ? "inset-6" : "inset-0",
        )}
      />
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
