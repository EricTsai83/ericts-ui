import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

/**
 * Facet Tooltip's popup recipe, frozen in place: the classes of
 * `TooltipContent` without its positioning and enter/exit motion.
 */
const surface =
  "bevel-popup relative w-fit rounded-none bg-(--bevel-tooltip-face) px-2 py-1 text-xs text-background outline-hidden [--bevel:var(--bevel-xs)] [--bevel-bottom:var(--bevel-tooltip-bottom)] [--bevel-side:var(--bevel-tooltip-side)] [--bevel-panel-face:initial] [--bevel-popup-bottom:initial] [--bevel-top:var(--bevel-tooltip-top)]";

/**
 * A tooltip tile frozen open, shared by the Tooltip and Kbd sheets. Its
 * `data-slot` is what a Kbd inside keys its inverted face on. Kept out of
 * the client Tooltip sheet so the server-rendered Kbd sheet can use it.
 */
export function TooltipSurface({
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
