"use client";

/**
 * The shadcn Tooltip on Facet: a small inverted tile on the narrowest facets
 * (`--bevel-xs`; `bevel` picks another width),
 * square like every Facet surface, its facets the theme's
 * `--bevel-tooltip-*`, face and facets. In light its face is the ink's hue
 * a step off the ink, lit by its own color turned around, the top and left
 * facets lighter than the face and the shaded ones a little darker, so it
 * reads as a small key and not a flat black label. In dark its face is the
 * foreground a step toward the page and its shaded facets are softer, so
 * it is not the brightest thing on screen. It eases in from the side it opens on and
 * fades out, and drops the motion when reduced motion is asked for.
 */
import { Tooltip as TooltipPrimitive } from "@base-ui/react/tooltip";

import { cn } from "@/lib/utils";

function TooltipProvider({
  delay = 300,
  closeDelay = 0,
  ...props
}: TooltipPrimitive.Provider.Props) {
  return (
    <TooltipPrimitive.Provider
      delay={delay}
      closeDelay={closeDelay}
      {...props}
    />
  );
}

function Tooltip({ ...props }: TooltipPrimitive.Root.Props) {
  return <TooltipPrimitive.Root data-slot="tooltip" {...props} />;
}

function TooltipTrigger({ ...props }: TooltipPrimitive.Trigger.Props) {
  return <TooltipPrimitive.Trigger data-slot="tooltip-trigger" {...props} />;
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

type TooltipContentProps = TooltipPrimitive.Popup.Props &
  Pick<
    TooltipPrimitive.Positioner.Props,
    | "align"
    | "alignOffset"
    | "collisionAvoidance"
    | "collisionPadding"
    | "positionMethod"
    | "side"
    | "sideOffset"
    | "sticky"
  > & {
    positionerClassName?: string;
    /** Facet width from the theme's scale, in place of the component's own. */
    bevel?: keyof typeof bevelWidths;
  };

function TooltipContent({
  className,
  align = "center",
  alignOffset = 0,
  collisionAvoidance,
  collisionPadding = 8,
  positionerClassName,
  positionMethod,
  side = "top",
  sideOffset = 6,
  sticky,
  bevel,
  ...props
}: TooltipContentProps) {
  return (
    <TooltipPrimitive.Portal>
      <TooltipPrimitive.Positioner
        align={align}
        alignOffset={alignOffset}
        collisionAvoidance={collisionAvoidance}
        collisionPadding={collisionPadding}
        positionMethod={positionMethod}
        side={side}
        sideOffset={sideOffset}
        sticky={sticky}
        className={cn("isolate z-50", positionerClassName)}
      >
        <TooltipPrimitive.Popup
          data-slot="tooltip-content"
          className={cn(
            "bevel-popup relative z-50 w-fit origin-(--transform-origin) rounded-none bg-(--bevel-tooltip-face) px-2 py-1 text-xs text-background outline-hidden duration-100 ease-out [--bevel-bottom:var(--bevel-tooltip-bottom)] [--bevel-left:var(--bevel-tooltip-left)] [--bevel-panel-face:initial] [--bevel-popup-bottom:initial] [--bevel-popup-right:initial] [--bevel-right:var(--bevel-tooltip-right)] [--bevel-top:var(--bevel-tooltip-top)] [--bevel:var(--bevel-xs)] data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-[side=bottom]:slide-in-from-top-1 data-[side=left]:slide-in-from-right-1 data-[side=right]:slide-in-from-left-1 data-[side=top]:slide-in-from-bottom-1 motion-reduce:animate-none",
            bevel && bevelWidths[bevel],
            className,
          )}
          {...props}
        />
      </TooltipPrimitive.Positioner>
    </TooltipPrimitive.Portal>
  );
}

export { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger };
