"use client";

/**
 * The shadcn Dialog on Facet: a popover tile raised on the theme's facets
 * (`--bevel-md`, as wide as a default control's; `bevel` picks another)
 * above a scrim, with a drop shadow to lift it off the page. The footer is a
 * tray below a groove, like Facet Card's, set inside the facets so its
 * groove and floor meet the side facets at their inner edges and stop on
 * the bottom one, its actions still level with the body's edge. The close
 * button is a ghost Facet Button. The scrim is the theme's `--bevel-scrim`: the ink's cool
 * hue at 15% in light mode and black at 60% in dark, since one black wash
 * turned a cream page to mud and barely touched a graphite one.
 * The description is set at 92% width, so a paragraph of Tektur reads easily.
 * The title keeps a gutter clear of the corner close only when that close
 * is drawn, and only on its own line: the description below it runs the
 * full width, so a dialog with a corner close sets its copy like one without.
 */
import * as React from "react";
import { Dialog as DialogPrimitive } from "@base-ui/react/dialog";
import { XIcon } from "lucide-react";

import { cn } from "@/lib/utils";

import { Button, useHeldPress } from "./button";

function Dialog({ ...props }: DialogPrimitive.Root.Props) {
  return <DialogPrimitive.Root data-slot="dialog" {...props} />;
}

// The trigger holds the press itself, so a Facet key it renders is held
// even when that key was made in a Server Component, where it has no state.
function DialogTrigger({
  onPointerDown,
  onClick,
  onDragStart,
  ...props
}: DialogPrimitive.Trigger.Props) {
  const press = useHeldPress({ onPointerDown, onClick, onDragStart });
  return (
    <DialogPrimitive.Trigger data-slot="dialog-trigger" {...props} {...press} />
  );
}

function DialogPortal({ ...props }: DialogPrimitive.Portal.Props) {
  return <DialogPrimitive.Portal data-slot="dialog-portal" {...props} />;
}

function DialogClose({ ...props }: DialogPrimitive.Close.Props) {
  return <DialogPrimitive.Close data-slot="dialog-close" {...props} />;
}

function DialogOverlay({
  className,
  ...props
}: DialogPrimitive.Backdrop.Props) {
  return (
    <DialogPrimitive.Backdrop
      data-slot="dialog-overlay"
      className={cn(
        "fixed inset-0 isolate z-50 bg-(--bevel-scrim) duration-150 data-closed:animate-out data-closed:fade-out-0 data-open:animate-in data-open:fade-in-0 motion-reduce:animate-none",
        className,
      )}
      {...props}
    />
  );
}

// The facet widths a `bevel` prop picks, from the theme's scale. It is
// applied after the component's own width, so it wins.
const bevelWidths = {
  none: "[--bevel:0px]",
  xs: "[--bevel:var(--bevel-xs)]",
  sm: "[--bevel:var(--bevel-sm)]",
  md: "[--bevel:var(--bevel-md)]",
  lg: "[--bevel:var(--bevel-lg)]",
} as const;

function DialogContent({
  className,
  children,
  showCloseButton = true,
  bevel,
  ...props
}: DialogPrimitive.Popup.Props & {
  showCloseButton?: boolean;
  /** Facet width from the theme's scale, in place of the component's own. */
  bevel?: keyof typeof bevelWidths;
}) {
  return (
    <DialogPortal>
      <DialogOverlay />
      <DialogPrimitive.Popup
        data-slot="dialog-content"
        className={cn(
          "bevel-panel fixed top-1/2 left-1/2 z-50 grid w-full max-w-[calc(100%-2rem)] -translate-x-1/2 -translate-y-1/2 gap-4 rounded-none bg-popover p-5 text-sm text-popover-foreground shadow-xl duration-150 outline-none [--bevel:var(--bevel-md)] not-dark:[--bevel-panel-face:var(--popover)] data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 motion-reduce:animate-none sm:max-w-md dark:shadow-2xl [&:has(>[data-corner])_[data-slot=dialog-title]]:pe-8",
          bevel && bevelWidths[bevel],
          className,
        )}
        {...props}
      >
        {children}
        {showCloseButton && (
          <DialogPrimitive.Close
            data-slot="dialog-close"
            data-corner=""
            render={
              <Button
                variant="ghost"
                size="icon-sm"
                className="absolute top-3 right-3"
              />
            }
          >
            <XIcon aria-hidden="true" />
            <span className="sr-only">Close</span>
          </DialogPrimitive.Close>
        )}
      </DialogPrimitive.Popup>
    </DialogPortal>
  );
}

function DialogHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="dialog-header"
      className={cn("flex flex-col gap-2", className)}
      {...props}
    />
  );
}

function DialogFooter({
  className,
  showCloseButton = false,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  showCloseButton?: boolean;
}) {
  return (
    <div
      data-slot="dialog-footer"
      className={cn(
        "-mx-[calc(1.25rem-var(--bevel))] -mb-[calc(1.25rem-var(--bevel))] flex flex-col-reverse gap-2 bg-muted/60 p-4 px-[calc(1.25rem-var(--bevel))] bevel-tray sm:flex-row sm:justify-end dark:bg-muted",
        className,
      )}
      {...props}
    >
      {children}
      {showCloseButton && (
        <DialogPrimitive.Close render={<Button variant="outline" />}>
          Close
        </DialogPrimitive.Close>
      )}
    </div>
  );
}

function DialogTitle({ className, ...props }: DialogPrimitive.Title.Props) {
  return (
    <DialogPrimitive.Title
      data-slot="dialog-title"
      className={cn("text-base leading-none font-semibold", className)}
      {...props}
    />
  );
}

function DialogDescription({
  className,
  ...props
}: DialogPrimitive.Description.Props) {
  return (
    <DialogPrimitive.Description
      data-slot="dialog-description"
      className={cn(
        "text-sm leading-normal text-pretty text-muted-foreground font-stretch-[92%] *:[a]:underline *:[a]:underline-offset-3 *:[a]:hover:text-foreground",
        className,
      )}
      {...props}
    />
  );
}

export {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
  DialogTrigger,
};
