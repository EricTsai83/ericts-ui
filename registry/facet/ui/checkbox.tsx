"use client";

/**
 * The shadcn Checkbox on Facet: unchecked, a small well sunk into the page
 * with a 1px `--input` edge; checked, a crimson tile raised out of it on the
 * narrowest facets (`--bevel-xs`; `bevel` picks another width). The tile changes at once, like a key, and only the check
 * pops in.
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
        "peer relative flex size-4 shrink-0 items-center justify-center rounded-none bevel-field bg-muted outline-none [--bevel:var(--bevel-xs)] after:absolute after:-inset-x-3 after:-inset-y-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring focus-visible:outline-solid aria-invalid:border-destructive aria-invalid:focus-visible:outline-destructive data-checked:bevel data-checked:border-primary data-checked:bg-primary data-checked:text-primary-foreground data-checked:shadow-none data-checked:aria-invalid:border-destructive data-checked:aria-invalid:outline-1 data-checked:aria-invalid:outline-offset-1 data-checked:aria-invalid:outline-destructive data-checked:aria-invalid:outline-solid data-checked:aria-invalid:focus-visible:outline-2 data-checked:aria-invalid:focus-visible:outline-offset-2 data-disabled:cursor-not-allowed data-disabled:opacity-50 data-indeterminate:bevel data-indeterminate:border-primary data-indeterminate:bg-primary data-indeterminate:text-primary-foreground data-indeterminate:shadow-none data-indeterminate:aria-invalid:border-destructive data-indeterminate:aria-invalid:outline-1 data-indeterminate:aria-invalid:outline-offset-1 data-indeterminate:aria-invalid:outline-destructive data-indeterminate:aria-invalid:outline-solid data-indeterminate:aria-invalid:focus-visible:outline-2 data-indeterminate:aria-invalid:focus-visible:outline-offset-2",
        bevel && bevelWidths[bevel],
        className,
      )}
      {...props}
    >
      <CheckboxPrimitive.Indicator
        data-slot="checkbox-indicator"
        className="grid place-content-center text-current transition-[opacity,scale] duration-150 ease-out data-starting-style:scale-50 data-starting-style:opacity-0 motion-reduce:transition-none [&>svg]:size-3.5"
      >
        <CheckIcon aria-hidden="true" strokeWidth={3} />
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  );
}

export { Checkbox };
