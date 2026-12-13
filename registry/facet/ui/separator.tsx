"use client";

/**
 * The shadcn Separator on Facet: a groove cut into the surface
 * (`bevel-groove`, or `bevel-groove-y` upright). Across, its shaded wall is
 * the upper one, away from the light, and its lit wall faces it; upright,
 * neither wall faces the light, so both take the same soft shade. Without
 * the theme's bevel tokens it is a plain 1px `--border` line.
 */
import { Separator as SeparatorPrimitive } from "@base-ui/react/separator";

import { cn } from "@/lib/utils";

function Separator({
  className,
  orientation = "horizontal",
  ...props
}: SeparatorPrimitive.Props) {
  return (
    <SeparatorPrimitive
      data-slot="separator"
      orientation={orientation}
      className={cn(
        "shrink-0 data-[orientation=horizontal]:h-0.5 data-[orientation=horizontal]:w-full data-[orientation=horizontal]:bevel-groove data-[orientation=vertical]:w-0.5 data-[orientation=vertical]:self-stretch data-[orientation=vertical]:bevel-groove-y",
        className,
      )}
      {...props}
    />
  );
}

export { Separator };
