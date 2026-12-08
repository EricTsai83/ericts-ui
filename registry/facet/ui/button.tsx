/**
 * The shadcn Button on Facet: the same variants, sizes and props. The solid
 * variants stand up from the page on four beveled facets and a ledge.
 * Pressing drops the face onto that ledge, turns the facets inside out and
 * shades the face, all at once; letting go eases it back up. A trigger stays
 * down while the menu or popover it opened is showing. Ghost sinks only
 * while pressed, and keeps clear facets at rest so they fade out with its
 * floor when it is let go rather than vanishing in a frame; link stays
 * flat. The facets are the only edge a tile
 * has, so no variant paints a border, and focus is a square ring set off
 * from the tile. Labels are printed on the tile in the theme's sans, in caps
 * with a little tracking; link reads as running text, so it keeps its case.
 */
import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "group/button relative inline-flex shrink-0 items-center justify-center rounded-none text-[0.78125rem] font-semibold tracking-[0.06em] whitespace-nowrap uppercase transition duration-100 ease-out outline-none select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring focus-visible:outline-solid active:duration-0 disabled:pointer-events-none disabled:opacity-50 disabled:before:hidden aria-invalid:outline-1 aria-invalid:outline-offset-0 aria-invalid:outline-destructive aria-invalid:outline-solid aria-invalid:focus-visible:outline-2 aria-invalid:focus-visible:outline-offset-2 data-disabled:pointer-events-none data-disabled:opacity-50 data-disabled:before:hidden motion-reduce:transition-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default:
          "bevel bg-primary text-primary-foreground [--bevel-ledge:var(--bevel-ledge-primary)] hover:bg-(--primary-hover) active:bg-(--primary-active) active:not-aria-[haspopup]:bevel-inset active:not-aria-[haspopup]:translate-y-(--bevel-depth) aria-expanded:bevel-inset aria-expanded:translate-y-(--bevel-depth)",
        outline:
          "bevel bg-card text-card-foreground hover:bg-(--card-hover) active:bg-muted active:not-aria-[haspopup]:bevel-inset active:not-aria-[haspopup]:translate-y-(--bevel-depth) aria-expanded:bevel-inset aria-expanded:translate-y-(--bevel-depth) aria-expanded:bg-accent aria-expanded:text-accent-foreground",
        secondary:
          "bevel bg-secondary text-secondary-foreground hover:bg-(--secondary-hover) active:bg-muted active:not-aria-[haspopup]:bevel-inset active:not-aria-[haspopup]:translate-y-(--bevel-depth) aria-expanded:bevel-inset aria-expanded:translate-y-(--bevel-depth) aria-expanded:bg-accent aria-expanded:text-accent-foreground",
        ghost:
          "before:pointer-events-none before:absolute before:inset-0 before:border-[length:var(--bevel,0px)] before:border-transparent before:content-[''] before:[transition:inherit] hover:bg-accent/50 active:bg-muted active:not-aria-[haspopup]:bevel-inset active:not-aria-[haspopup]:translate-y-px aria-expanded:bg-accent aria-expanded:text-accent-foreground",
        destructive:
          "bevel bg-destructive/8 text-destructive hover:bg-destructive/14 focus-visible:outline-destructive active:not-aria-[haspopup]:bevel-inset active:not-aria-[haspopup]:translate-y-(--bevel-depth) aria-expanded:bevel-inset aria-expanded:translate-y-(--bevel-depth) dark:bg-destructive/12 dark:hover:bg-destructive/18",
        link: "text-sm font-medium tracking-normal text-foreground normal-case underline decoration-primary underline-offset-4 hover:decoration-2 active:not-aria-[haspopup]:translate-y-px",
      },
      size: {
        default:
          "h-8 gap-1.5 px-3 has-data-[icon=inline-end]:pr-2.5 has-data-[icon=inline-start]:pl-2.5",
        xs: "h-6 gap-1 px-2 text-[0.6875rem] [--bevel:var(--bevel-sm)] has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3",
        sm: "h-7 gap-1 px-2.5 text-[0.71875rem] [--bevel:var(--bevel-sm)] has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2 [&_svg:not([class*='size-'])]:size-3.5",
        lg: "h-9 gap-1.5 px-4 text-[0.8125rem] has-data-[icon=inline-end]:pr-3 has-data-[icon=inline-start]:pl-3",
        icon: "size-8",
        "icon-xs":
          "size-6 [--bevel:var(--bevel-sm)] [&_svg:not([class*='size-'])]:size-3",
        "icon-sm": "size-7 [--bevel:var(--bevel-sm)]",
        "icon-lg": "size-9",
      },
    },
    // Link reads as running text, so it keeps shadcn's text sizes rather
    // than the smaller ones the caps labels take.
    compoundVariants: [
      { variant: "link", size: "xs", className: "text-xs" },
      { variant: "link", size: "sm", className: "text-[0.8rem]" },
      { variant: "link", size: "lg", className: "text-sm" },
    ],
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

function Button({
  className,
  variant = "default",
  size = "default",
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Button, buttonVariants };
