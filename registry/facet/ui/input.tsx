/**
 * The shadcn Input on Facet: a well with a 1px `--input` edge that holds 3:1
 * against every surface and the shaded facets as an inner shadow, as wide
 * as a 28px control's (`--bevel-sm`; `bevel` picks another width). Its face is
 * the pale card face in light, where a grey well read as disabled beside the
 * near-white tiles, and the `--muted` well in dark. Disabled, it powers off
 * as a disabled key does (`bevel-field-disabled`): edge and walls at about
 * half their light, no cast, the floor `--bevel-off` and the text at 40% of
 * the ink, so it never passes for an empty field. Focus is the same square ring as
 * every Facet control, laid over the field's edge rather than set off from
 * it: a ring floating clear of a sunk edge stacked into a third frame. An
 * invalid field repaints its edge in destructive; focused, the same ring
 * lays over that edge in destructive too, as on Checkbox, Radio and Switch,
 * so the field keeps one frame that thickens rather than a ring stacked
 * against a red edge.
 */
import * as React from "react";
import { Input as InputPrimitive } from "@base-ui/react/input";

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

function Input({
  className,
  type,
  bevel,
  ...props
}: React.ComponentProps<"input"> & {
  /** Facet width from the theme's scale, in place of the component's own. */
  bevel?: keyof typeof bevelWidths;
}) {
  return (
    <InputPrimitive
      type={type}
      data-slot="input"
      className={cn(
        "h-8 w-full min-w-0 rounded-none bevel-field bg-card px-2.5 py-1 text-base transition-colors outline-none [--bevel:var(--bevel-sm)] file:inline-flex file:h-6 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-ring focus-visible:outline-solid disabled:pointer-events-none disabled:cursor-not-allowed disabled:bevel-field-disabled aria-invalid:border-destructive aria-invalid:focus-visible:outline-destructive md:text-sm dark:not-disabled:bg-muted",
        bevel && bevelWidths[bevel],
        className,
      )}
      {...props}
    />
  );
}

export { Input };
