"use client";

/**
 * The shadcn Toggle on Facet: pressed sinks it into the page as a well and
 * brings its label from the muted tone up to full foreground, so the state
 * reads by more than the facets. The outline variant stands up as a
 * card-faced tile on a ledge while it is off; pressing drops it onto the
 * ledge and turns its facets inside out.
 */
import { Toggle as TogglePrimitive } from "@base-ui/react/toggle";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const facetToggleVariants = cva(
  "group/toggle relative inline-flex items-center justify-center gap-1 rounded-none text-sm font-medium whitespace-nowrap text-muted-foreground transition duration-100 ease-out outline-none hover:text-foreground focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring focus-visible:outline-solid disabled:pointer-events-none disabled:opacity-50 aria-invalid:outline-1 aria-invalid:outline-offset-0 aria-invalid:outline-destructive aria-invalid:outline-solid aria-invalid:focus-visible:outline-2 aria-invalid:focus-visible:outline-offset-2 data-pressed:bevel-inset data-pressed:bg-muted data-pressed:text-foreground data-pressed:hover:bg-muted motion-reduce:transition-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: "bg-transparent hover:bg-accent/50",
        outline:
          "bevel bg-card hover:bg-(--card-hover) data-pressed:translate-y-(--bevel)",
      },
      size: {
        default:
          "h-8 min-w-8 px-2.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2",
        sm: "h-7 min-w-7 px-2.5 text-[0.8rem] [--bevel:var(--bevel-sm)] has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3.5",
        lg: "h-9 min-w-9 px-2.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

function FacetToggle({
  className,
  variant = "default",
  size = "default",
  ...props
}: TogglePrimitive.Props & VariantProps<typeof facetToggleVariants>) {
  return (
    <TogglePrimitive
      data-slot="toggle"
      className={cn(facetToggleVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { FacetToggle, facetToggleVariants };
