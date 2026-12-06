"use client";

/**
 * The default Separator on Facet: a groove cut into the surface, its shaded
 * wall on the side away from the light and its lit wall facing it, drawn from
 * the theme's bevel tokens. Without them it is a plain 1px `--border` line.
 */
import { Separator as SeparatorPrimitive } from "@base-ui/react/separator";

import { cn } from "@/lib/utils";

function FacetSeparator({
  className,
  orientation = "horizontal",
  ...props
}: SeparatorPrimitive.Props) {
  return (
    <SeparatorPrimitive
      data-slot="separator"
      orientation={orientation}
      className={cn(
        "shrink-0 data-[orientation=horizontal]:h-0.5 data-[orientation=horizontal]:w-full data-[orientation=horizontal]:shadow-[inset_0_1px_0_var(--bevel-bottom,var(--border)),inset_0_-1px_0_var(--bevel-top,transparent)] data-[orientation=vertical]:w-0.5 data-[orientation=vertical]:self-stretch data-[orientation=vertical]:shadow-[inset_1px_0_0_var(--bevel-bottom,var(--border)),inset_-1px_0_0_var(--bevel-left,transparent)]",
        className,
      )}
      {...props}
    />
  );
}

export { FacetSeparator };
