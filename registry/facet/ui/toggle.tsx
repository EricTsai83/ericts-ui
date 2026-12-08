"use client";

/**
 * The shadcn Toggle on Facet: pressed sinks it into the page as a well. The
 * outline variant stands up as a card-faced tile on a ledge while it is
 * off; pressing drops it onto the ledge and turns its facets inside out.
 * A press is a change of height, never of color: the face and its label
 * keep their colors sunk or raised, the way a key's legend does. The label
 * is set like a Button's, in caps with a little tracking.
 *
 * It latches the way a Button presses: the pointer going down sinks it at
 * once, and letting go on it commits in the same frame, so a toggle being
 * turned on never rises before it settles. Letting go elsewhere cancels and
 * it eases back up.
 *
 * The sink itself never animates. It is one --bevel-depth, a pixel or two,
 * and easing that through fractions of a pixel only smears the label; the
 * tile drops or rises in one frame while its facets and ledge fade.
 *
 * The flat variant keeps clear facets at rest, so a toggle turned off fades
 * its well's facets out. Without them the facets would vanish in a frame.
 */
import { Toggle as TogglePrimitive } from "@base-ui/react/toggle";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const toggleVariants = cva(
  "group/toggle relative inline-flex items-center justify-center gap-1 rounded-none text-[0.78125rem] font-semibold tracking-[0.06em] whitespace-nowrap uppercase transition-[color,background-color,border-color,outline-color,box-shadow,opacity] duration-100 ease-out outline-none focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring focus-visible:outline-solid active:bevel-inset active:duration-0 disabled:pointer-events-none disabled:opacity-50 aria-invalid:outline-1 aria-invalid:outline-offset-0 aria-invalid:outline-destructive aria-invalid:outline-solid aria-invalid:focus-visible:outline-2 aria-invalid:focus-visible:outline-offset-2 data-pressed:bevel-inset motion-reduce:transition-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default:
          "bg-transparent text-foreground before:pointer-events-none before:absolute before:inset-0 before:border-[length:var(--bevel,0px)] before:border-transparent before:content-[''] before:[transition:inherit] hover:bg-accent/50",
        outline:
          "bevel bg-card text-card-foreground hover:bg-(--card-hover) active:translate-y-(--bevel-depth) data-pressed:translate-y-(--bevel-depth)",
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
