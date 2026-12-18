"use client";

/**
 * The shadcn Checkbox on Facet: unchecked, a small well sunk into the page
 * with a 1px `--input` edge, its top and side walls shade falling off
 * into the floor alike and its lower lip lit, so a 16px box reads as a
 * hole rather than a frame with a bar along its top; checked, a crimson tile raised out of it on the
 * narrowest facets (`--bevel-xs`; `bevel` picks another width). The tile and
 * its check change at once, like a key, so the check never trails the colour.
 * Its `::after` is the box's wider touch target, so checked it takes that
 * layer back from the tile's grain (`bevel` draws the grain there): the
 * target keeps its size and its clicks, and a 16px tile shows no grain.
 */
import { Checkbox as CheckboxPrimitive } from "@base-ui/react/checkbox";
import { CheckIcon } from "lucide-react";

import { cn } from "@/lib/utils";

// The facet widths a `bevel` prop picks, from the theme's scale. It is
// applied after the component's own width, so it wins.
const bevelWidths = {
  none: "[--bevel:0px]",
  xs: "[--bevel:var(--bevel-xs)]",
  sm: "[--bevel:var(--bevel-sm)]",
  md: "[--bevel:var(--bevel-md)]",
  lg: "[--bevel:var(--bevel-lg)]",
} as const;

function Checkbox({
  className,
  bevel,
  ...props
}: CheckboxPrimitive.Root.Props & {
  /** Facet width from the theme's scale, in place of the component's own. */
  bevel?: keyof typeof bevelWidths;
}) {
  return (
    <CheckboxPrimitive.Root
      data-slot="checkbox"
      className={cn(
        "peer relative flex size-4 shrink-0 cursor-pointer items-center justify-center rounded-none bevel-field bg-muted outline-none [--bevel:var(--bevel-xs)] not-data-checked:not-data-indeterminate:shadow-[inset_0_var(--bevel)_calc(var(--bevel)*2)_color-mix(in_oklab,var(--bevel-bottom)_var(--bevel-well-shade),transparent),inset_var(--bevel)_0_calc(var(--bevel)*2)_color-mix(in_oklab,var(--bevel-well-side)_var(--bevel-well-shade),transparent),inset_calc(var(--bevel)*-1)_0_calc(var(--bevel)*2)_color-mix(in_oklab,var(--bevel-well-side)_var(--bevel-well-shade),transparent),inset_0_-1px_0_var(--bevel-top),inset_0_var(--bevel)_var(--bevel)_color-mix(in_oklab,var(--bevel-cast,transparent)_20%,transparent)]! after:absolute after:-inset-x-3 after:-inset-y-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring focus-visible:outline-solid aria-invalid:border-destructive aria-invalid:focus-visible:outline-destructive data-checked:bevel data-checked:border-primary data-checked:bg-primary data-checked:text-primary-foreground data-checked:shadow-none data-checked:bevel-tile data-checked:[--bevel-face:var(--primary)] data-checked:after:pointer-events-auto data-checked:after:-inset-x-3 data-checked:after:-inset-y-2 data-checked:after:bg-none data-checked:aria-invalid:border-destructive data-checked:aria-invalid:outline-1 data-checked:aria-invalid:outline-offset-1 data-checked:aria-invalid:outline-destructive data-checked:aria-invalid:outline-solid data-checked:aria-invalid:focus-visible:outline-2 data-checked:aria-invalid:focus-visible:outline-offset-2 data-disabled:cursor-not-allowed data-disabled:opacity-50 data-indeterminate:bevel data-indeterminate:border-primary data-indeterminate:bg-primary data-indeterminate:text-primary-foreground data-indeterminate:shadow-none data-indeterminate:bevel-tile data-indeterminate:[--bevel-face:var(--primary)] data-indeterminate:after:pointer-events-auto data-indeterminate:after:-inset-x-3 data-indeterminate:after:-inset-y-2 data-indeterminate:after:bg-none data-indeterminate:aria-invalid:border-destructive data-indeterminate:aria-invalid:outline-1 data-indeterminate:aria-invalid:outline-offset-1 data-indeterminate:aria-invalid:outline-destructive data-indeterminate:aria-invalid:outline-solid data-indeterminate:aria-invalid:focus-visible:outline-2 data-indeterminate:aria-invalid:focus-visible:outline-offset-2 data-readonly:cursor-default",
        bevel && bevelWidths[bevel],
        className,
      )}
      {...props}
    >
      <CheckboxPrimitive.Indicator
        data-slot="checkbox-indicator"
        className="grid place-content-center text-current [&>svg]:size-3.5"
      >
        <CheckIcon aria-hidden="true" strokeWidth={3} />
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  );
}

export { Checkbox };
