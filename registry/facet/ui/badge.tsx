/**
 * The shadcn Badge on Facet: a small tile with square corners rather than a
 * pill, on the narrowest `--bevel-xs` facets, so a 20px chip reads as a cut
 * tile instead of a framed sticker. Its label is in caps, like a Button's.
 * A badge that is a link presses back like a Button and, raised, has no
 * hover color. `bevel` picks another facet width.
 */
import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "group/badge relative inline-flex h-5 w-fit shrink-0 items-center justify-center gap-1 overflow-hidden rounded-none px-2 py-0.5 text-[0.6875rem]/[normal] font-semibold tracking-[0.06em] whitespace-nowrap uppercase transition-[color,background-color,border-color,outline-color,box-shadow] duration-100 ease-out outline-none [--bevel:var(--bevel-xs)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring focus-visible:outline-solid has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 aria-invalid:outline-1 aria-invalid:outline-offset-1 aria-invalid:outline-destructive aria-invalid:outline-solid aria-invalid:[--bevel-ledge:var(--destructive)] aria-invalid:focus-visible:outline-2 aria-invalid:focus-visible:outline-offset-2 [&>svg]:pointer-events-none [&>svg]:size-3!",
  {
    variants: {
      variant: {
        default:
          "bevel bg-primary text-primary-foreground bevel-tile [--bevel-face:var(--primary)] [a]:active:bevel-pressed",
        secondary:
          "bevel bg-secondary text-secondary-foreground [--bevel-face:var(--secondary)] [a]:active:bevel-pressed",
        destructive:
          "bevel bg-destructive/8 text-destructive focus-visible:outline-destructive dark:bg-destructive/12 [a]:active:bevel-pressed",
        outline:
          "bevel bg-card text-card-foreground [--bevel-face:var(--card)] [a]:active:bevel-pressed",
        ghost: "hover:bg-accent/50",
        link: "text-foreground underline decoration-primary underline-offset-4 hover:decoration-2",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

// The facet widths a `bevel` prop picks, from the theme's scale. It is
// applied after the component's own width, so it wins.
const bevelWidths = {
  none: "[--bevel:0px]",
  xs: "[--bevel:var(--bevel-xs)]",
  sm: "[--bevel:var(--bevel-sm)]",
  md: "[--bevel:var(--bevel-md)]",
  lg: "[--bevel:var(--bevel-lg)]",
} as const;

function Badge({
  className,
  variant = "default",
  render,
  bevel,
  ...props
}: useRender.ComponentProps<"span"> &
  VariantProps<typeof badgeVariants> & {
    /** Facet width from the theme's scale, in place of the component's own. */
    bevel?: keyof typeof bevelWidths;
  }) {
  return useRender({
    defaultTagName: "span",
    props: mergeProps<"span">(
      {
        className: cn(
          badgeVariants({ variant }),
          bevel && bevelWidths[bevel],
          className,
        ),
      },
      props,
    ),
    render,
    state: {
      slot: "badge",
      variant,
    },
  });
}

export { Badge, badgeVariants };
