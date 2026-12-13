/**
 * The shadcn Textarea on Facet: a well, like Facet Input, on its
 * `--bevel-sm` shaded facets; `bevel` picks another width.
 */
import * as React from "react";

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

function Textarea({
  className,
  bevel,
  ...props
}: React.ComponentProps<"textarea"> & {
  /** Facet width from the theme's scale, in place of the component's own. */
  bevel?: keyof typeof bevelWidths;
}) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "flex field-sizing-content min-h-16 w-full rounded-none bevel-field bg-card px-2.5 py-2 text-base transition-colors outline-none [--bevel:var(--bevel-sm)] placeholder:text-muted-foreground focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-ring focus-visible:outline-solid disabled:cursor-not-allowed disabled:bevel-field-disabled aria-invalid:border-destructive aria-invalid:focus-visible:outline-destructive md:text-sm dark:not-disabled:bg-muted",
        bevel && bevelWidths[bevel],
        className,
      )}
      {...props}
    />
  );
}

export { Textarea };
