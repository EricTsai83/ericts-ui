/**
 * The shadcn Badge on Facet: a small tile with square corners rather than a
 * pill, on the narrow `--bevel-sm` facets, so a 20px chip reads as a cut
 * tile instead of a framed sticker. Its label is in caps, like a Button's.
 */
import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "group/badge relative inline-flex h-5 w-fit shrink-0 items-center justify-center gap-1 overflow-hidden rounded-none px-2 py-0.5 text-[0.6875rem]/[normal] font-semibold tracking-[0.06em] whitespace-nowrap uppercase transition duration-100 ease-out outline-none [--bevel:var(--bevel-sm)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring focus-visible:outline-solid has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 aria-invalid:outline-1 aria-invalid:outline-offset-0 aria-invalid:outline-destructive aria-invalid:outline-solid aria-invalid:[--bevel-ledge:var(--destructive)] aria-invalid:focus-visible:outline-2 aria-invalid:focus-visible:outline-offset-2 [&>svg]:pointer-events-none [&>svg]:size-3!",
  {
    variants: {
      variant: {
        default:
          "bevel bg-primary text-primary-foreground [--bevel-left:var(--bevel-left-solid)] [--bevel-top:var(--bevel-top-solid)] [a]:hover:bg-(--primary-hover)",
        secondary:
          "bevel bg-secondary text-secondary-foreground [a]:hover:bg-(--secondary-hover)",
        destructive:
          "bevel bg-destructive/8 text-destructive focus-visible:outline-destructive dark:bg-destructive/12 [a]:hover:bg-destructive/14 dark:[a]:hover:bg-destructive/18",
        outline:
          "bevel bg-card text-card-foreground [a]:hover:bg-(--card-hover)",
        ghost: "hover:bg-accent/50",
        link: "text-foreground underline decoration-primary underline-offset-4 hover:decoration-2",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

function Badge({
  className,
  variant = "default",
  render,
  ...props
}: useRender.ComponentProps<"span"> & VariantProps<typeof badgeVariants>) {
  return useRender({
    defaultTagName: "span",
    props: mergeProps<"span">(
      {
        className: cn(badgeVariants({ variant }), className),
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
