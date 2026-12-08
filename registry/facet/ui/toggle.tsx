"use client";

/**
 * The shadcn Toggle on Facet: pressed sinks it into the page as a well and
 * brings its label from the muted tone up to full foreground, so the state
 * reads by more than the facets. The outline variant stands up as a
 * card-faced tile on a ledge while it is off; pressing drops it onto the
 * ledge and turns its facets inside out. Its label is set like a Button's,
 * in caps with a little tracking.
 *
 * It latches the way a Button presses: the pointer going down sinks it at
 * once, and letting go on it commits in the same frame, so a toggle being
 * turned on never rises before it settles. Letting go elsewhere cancels and
 * it eases back up.
 *
 * The flat variant keeps clear facets at rest, so a toggle turned off fades
 * its facets out with its floor. Without them the facets would vanish in a
 * frame while the floor faded, a dark tile with no edge for 100ms.
 */
import { Toggle as TogglePrimitive } from "@base-ui/react/toggle";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const toggleVariants = cva(
  "group/toggle relative inline-flex items-center justify-center gap-1 rounded-none text-[0.78125rem] font-semibold tracking-[0.06em] whitespace-nowrap text-muted-foreground uppercase transition duration-100 ease-out outline-none hover:text-foreground focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring focus-visible:outline-solid active:bevel-inset active:bg-muted active:text-foreground active:duration-0 disabled:pointer-events-none disabled:opacity-50 aria-invalid:outline-1 aria-invalid:outline-offset-0 aria-invalid:outline-destructive aria-invalid:outline-solid aria-invalid:focus-visible:outline-2 aria-invalid:focus-visible:outline-offset-2 data-pressed:bevel-inset data-pressed:bg-muted data-pressed:text-foreground data-pressed:hover:bg-muted motion-reduce:transition-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default:
          "bg-transparent before:pointer-events-none before:absolute before:inset-0 before:border-[length:var(--bevel,0px)] before:border-transparent before:content-[''] before:[transition:inherit] hover:bg-accent/50",
        outline:
          "bevel bg-card hover:bg-(--card-hover) active:translate-y-(--bevel-depth) data-pressed:translate-y-(--bevel-depth)",
      },
      size: {
        default:
          "h-8 min-w-8 px-2.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2",
        sm: "h-7 min-w-7 px-2.5 text-[0.71875rem] [--bevel:var(--bevel-sm)] has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3.5",
        lg: "h-9 min-w-9 px-2.5 text-[0.8125rem] has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

function Toggle({
  className,
  variant = "default",
  size = "default",
  ...props
}: TogglePrimitive.Props & VariantProps<typeof toggleVariants>) {
  return (
    <TogglePrimitive
      data-slot="toggle"
      className={cn(toggleVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Toggle, toggleVariants };
