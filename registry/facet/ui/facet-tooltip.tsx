"use client";

/**
 * The default Tooltip on Facet: a small inverted tile on the narrow facets,
 * square like every Facet surface. It eases in from the side it opens on and
 * fades out, and drops the motion when reduced motion is asked for.
 */
import { Tooltip as TooltipPrimitive } from "@base-ui/react/tooltip";

import { cn } from "@/lib/utils";

function FacetTooltipProvider({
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

function FacetTooltip({ ...props }: TooltipPrimitive.Root.Props) {
  return <TooltipPrimitive.Root data-slot="tooltip" {...props} />;
}

function FacetTooltipTrigger({ ...props }: TooltipPrimitive.Trigger.Props) {
  return <TooltipPrimitive.Trigger data-slot="tooltip-trigger" {...props} />;
}

type FacetTooltipContentProps = TooltipPrimitive.Popup.Props &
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
  };

function FacetTooltipContent({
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
  ...props
}: FacetTooltipContentProps) {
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
            "bevel relative z-50 w-fit origin-(--transform-origin) rounded-none bg-foreground px-2 py-1 text-xs text-background outline-hidden duration-100 ease-out [--bevel:var(--bevel-sm)] data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-[side=bottom]:slide-in-from-top-1 data-[side=left]:slide-in-from-right-1 data-[side=right]:slide-in-from-left-1 data-[side=top]:slide-in-from-bottom-1 motion-reduce:animate-none",
            className,
          )}
          {...props}
        />
      </TooltipPrimitive.Positioner>
    </TooltipPrimitive.Portal>
  );
}

export {
  FacetTooltip,
  FacetTooltipContent,
  FacetTooltipProvider,
  FacetTooltipTrigger,
};
