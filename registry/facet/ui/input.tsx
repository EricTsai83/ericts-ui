/**
 * The shadcn Input on Facet: a well with a 1px `--input` edge that holds 3:1
 * against every surface and the shaded facets as an inner shadow. Its face is
 * the pale card face in light, where a grey well read as disabled beside the
 * near-white tiles, and the `--muted` well in dark; the muted fill marks a
 * disabled field in light. Focus is the same square ring as
 * every Facet control, laid over the field's edge rather than set off from
 * it: a ring floating clear of a sunk edge stacked into a third frame. An
 * invalid field repaints its edge in destructive.
 */
import * as React from "react";
import { Input as InputPrimitive } from "@base-ui/react/input";

import { cn } from "@/lib/utils";

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <InputPrimitive
      type={type}
      data-slot="input"
      className={cn(
        "h-8 w-full min-w-0 rounded-none bevel-field bg-card px-2.5 py-1 text-base transition-colors outline-none file:inline-flex file:h-6 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-ring focus-visible:outline-solid disabled:pointer-events-none disabled:cursor-not-allowed disabled:bg-muted disabled:opacity-50 aria-invalid:border-destructive aria-invalid:focus-visible:outline-destructive md:text-sm dark:bg-muted",
        className,
      )}
      {...props}
    />
  );
}

export { Input };
