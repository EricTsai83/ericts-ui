"use client";

/**
 * The shadcn Radio Group on Facet: each option is a round well sunk into the
 * page with a 1px `--input` edge and `--bevel-xs` of shade cast from
 * above, a crescent of wall above a lit lower lip, so it reads as a
 * hole (`bevel` on an item picks another width). Selected fills it with the action color
 * around a center dot. Radios stay round so they never read as checkboxes.
 * The well and its dot fill at once, like a key, so the dot never trails
 * the colour.
 */
import { Radio as RadioPrimitive } from "@base-ui/react/radio";
import { RadioGroup as RadioGroupPrimitive } from "@base-ui/react/radio-group";

import { cn } from "@/lib/utils";

function RadioGroup({ className, ...props }: RadioGroupPrimitive.Props) {
  return (
    <RadioGroupPrimitive
      data-slot="radio-group"
      className={cn("grid w-full gap-2", className)}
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

function RadioGroupItem({
  className,
  bevel,
  ...props
}: RadioPrimitive.Root.Props & {
  /** Facet width from the theme's scale, in place of the component's own. */
  bevel?: keyof typeof bevelWidths;
}) {
  return (
    <RadioPrimitive.Root
      data-slot="radio-group-item"
      className={cn(
        "group/radio-group-item peer relative flex aspect-square size-4 shrink-0 cursor-pointer rounded-full bevel-field bg-muted outline-none [--bevel:var(--bevel-xs)] not-data-checked:shadow-[inset_0_var(--bevel)_calc(var(--bevel)*2)_color-mix(in_oklab,var(--bevel-bottom)_var(--bevel-well-shade),transparent),inset_var(--bevel)_0_calc(var(--bevel)*2)_color-mix(in_oklab,var(--bevel-well-side)_var(--bevel-well-shade),transparent),inset_calc(var(--bevel)*-1)_0_calc(var(--bevel)*2)_color-mix(in_oklab,var(--bevel-well-side)_var(--bevel-well-shade),transparent),inset_0_-1px_0_var(--bevel-top),inset_0_var(--bevel)_var(--bevel)_color-mix(in_oklab,var(--bevel-cast,transparent)_20%,transparent)]! after:absolute after:-inset-x-3 after:-inset-y-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring focus-visible:outline-solid aria-invalid:border-destructive aria-invalid:focus-visible:outline-destructive data-checked:border-primary data-checked:bg-primary data-checked:shadow-none data-checked:aria-invalid:border-destructive data-checked:aria-invalid:outline-1 data-checked:aria-invalid:outline-offset-1 data-checked:aria-invalid:outline-destructive data-checked:aria-invalid:outline-solid data-checked:aria-invalid:focus-visible:outline-2 data-checked:aria-invalid:focus-visible:outline-offset-2 data-disabled:cursor-not-allowed data-disabled:opacity-50 data-readonly:cursor-default",
        bevel && bevelWidths[bevel],
        className,
      )}
      {...props}
    >
      <RadioPrimitive.Indicator
        data-slot="radio-group-indicator"
        className="flex size-full items-center justify-center"
      >
        <span className="size-1.5 rounded-full bg-primary-foreground" />
      </RadioPrimitive.Indicator>
    </RadioPrimitive.Root>
  );
}

export { RadioGroup, RadioGroupItem };
