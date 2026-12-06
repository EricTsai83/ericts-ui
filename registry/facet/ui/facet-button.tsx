import type { ComponentProps } from "react";
import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

import { FacetSolid } from "./facet-plate";

/**
 * The default Button's variants and sizes, drawn in Facet. The box keeps the
 * default Button's metrics; the solid behind it carries the style.
 *
 * Padding is split into variables so the wedge can claim its own room at the
 * far end: `--facet-wedge-space` is zero unless the variant draws a wedge.
 */
const facetButtonVariants = cva(
  "group/facet-button relative isolate inline-flex shrink-0 cursor-pointer items-center justify-center ps-(--facet-pad-start) pe-[calc(var(--facet-pad-end)+var(--facet-wedge-space))] text-sm font-medium whitespace-nowrap transition-[translate,color] outline-none select-none [--facet-pad-end:var(--facet-pad)] [--facet-pad-start:var(--facet-pad)] [--facet-wedge-space:0px] [--facet-wedge:var(--facet-wedge-rest)] hover:[--facet-wedge:var(--facet-wedge-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-facet-accent active:not-aria-[haspopup]:translate-y-px disabled:pointer-events-none disabled:opacity-50 aria-expanded:[--facet-wedge:var(--facet-wedge-hover)] aria-invalid:outline-2 aria-invalid:outline-offset-2 aria-invalid:outline-(--facet-primary-top) [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default:
          "text-facet-primary-foreground [--facet-wedge-space:var(--facet-wedge-rest)]",
        outline: "text-facet-foreground",
        secondary:
          "text-facet-foreground [--facet-wedge-space:var(--facet-wedge-rest)]",
        ghost:
          "text-facet-muted-foreground hover:text-facet-foreground aria-expanded:text-facet-foreground",
        destructive: "text-(--facet-primary-top)",
        link: "text-(--facet-primary-top) underline-offset-4 hover:underline",
      },
      size: {
        default:
          "h-8 gap-1.5 [--facet-cut:6px] [--facet-pad:0.625rem] [--facet-wedge-hover:14px] [--facet-wedge-rest:10px] has-data-[icon=inline-end]:[--facet-pad-end:0.5rem] has-data-[icon=inline-start]:[--facet-pad-start:0.5rem]",
        xs: "h-6 gap-1 text-xs [--facet-cut:4px] [--facet-pad:0.5rem] [--facet-wedge-hover:10px] [--facet-wedge-rest:7px] has-data-[icon=inline-end]:[--facet-pad-end:0.375rem] has-data-[icon=inline-start]:[--facet-pad-start:0.375rem] [&_svg:not([class*='size-'])]:size-3",
        sm: "h-7 gap-1 text-[0.8rem] [--facet-cut:5px] [--facet-pad:0.625rem] [--facet-wedge-hover:12px] [--facet-wedge-rest:8px] has-data-[icon=inline-end]:[--facet-pad-end:0.375rem] has-data-[icon=inline-start]:[--facet-pad-start:0.375rem] [&_svg:not([class*='size-'])]:size-3.5",
        lg: "h-9 gap-1.5 [--facet-cut:7px] [--facet-pad:0.625rem] [--facet-wedge-hover:17px] [--facet-wedge-rest:12px] has-data-[icon=inline-end]:[--facet-pad-end:0.5rem] has-data-[icon=inline-start]:[--facet-pad-start:0.5rem]",
        icon: "size-8 [--facet-cut:6px] [--facet-pad:0px] [--facet-wedge-hover:9px] [--facet-wedge-rest:6px]",
        "icon-xs":
          "size-6 [--facet-cut:4px] [--facet-pad:0px] [--facet-wedge-hover:6px] [--facet-wedge-rest:4px] [&_svg:not([class*='size-'])]:size-3",
        "icon-sm":
          "size-7 [--facet-cut:5px] [--facet-pad:0px] [--facet-wedge-hover:7px] [--facet-wedge-rest:5px]",
        "icon-lg":
          "size-9 [--facet-cut:7px] [--facet-pad:0px] [--facet-wedge-hover:10px] [--facet-wedge-rest:7px]",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

type FacetButtonVariant = NonNullable<
  VariantProps<typeof facetButtonVariants>["variant"]
>;

export type FacetButtonProps = ComponentProps<typeof ButtonPrimitive> &
  VariantProps<typeof facetButtonVariants>;

/**
 * The solid inherits the button's cut. A label sits on every key's face, so
 * every face is flat.
 */
const solidClassName = "[--facet-cut:inherit]";

/**
 * A darker wedge closing the far end of a filled key, widening on hover. It is
 * two facets, lit above and shaded below, and moves by `translate` alone, so
 * hovering never repaints the face.
 */
function Wedge({ className }: { className: string }) {
  return (
    <span
      aria-hidden="true"
      data-slot="facet-button-wedge"
      className={cn(
        "absolute inset-y-0 right-0 w-16 translate-x-[calc(4rem-var(--facet-wedge))] skew-x-[-14deg] bg-linear-to-b from-(--facet-wedge-lit) from-50% to-(--facet-wedge-shade) to-50% transition-[translate] duration-[220ms] ease-[cubic-bezier(0.2,0.7,0.2,1)] motion-reduce:transition-none",
        className,
      )}
    />
  );
}

/** The face an unfilled key takes on hover, inside its rim. */
function Fill({ className }: { className: string }) {
  return (
    <span
      aria-hidden="true"
      data-slot="facet-button-fill"
      className={cn(
        "absolute inset-0 opacity-0 transition-opacity duration-150 group-hover/facet-button:opacity-100 group-aria-expanded/facet-button:opacity-100 motion-reduce:transition-none",
        className,
      )}
    />
  );
}

function FacetButtonSolid({ variant }: { variant: FacetButtonVariant }) {
  switch (variant) {
    case "default":
      return (
        <FacetSolid tone="primary" face="flat" className={solidClassName}>
          <Wedge className="[--facet-wedge-lit:var(--facet-primary-shade)] [--facet-wedge-shade:color-mix(in_oklab,var(--facet-primary-shade),black_14%)]" />
        </FacetSolid>
      );
    case "secondary":
      return (
        <FacetSolid
          tone="neutral"
          face="flat"
          className={cn(
            solidClassName,
            "[--facet-face:var(--facet-solid-face-lit)]",
          )}
        >
          <Wedge className="[--facet-wedge-lit:var(--facet-solid-face)] [--facet-wedge-shade:color-mix(in_oklab,var(--facet-solid-face),black_18%)]" />
        </FacetSolid>
      );
    case "outline":
      return (
        <FacetSolid
          tone="neutral"
          face="flat"
          className={cn(solidClassName, "[--facet-face:transparent]")}
        >
          <Fill className="bg-facet-solid-face-lit" />
        </FacetSolid>
      );
    case "ghost":
      // A bare face, no rim or cuts, that appears on hover.
      return (
        <FacetSolid
          tone="neutral"
          face="flat"
          className={cn(
            solidClassName,
            "opacity-0 transition-opacity duration-150 [--facet-cut-lit:var(--facet-face)] [--facet-cut-shade:var(--facet-face)] [--facet-edge:0px] [--facet-face:var(--facet-solid-face-lit)] group-hover/facet-button:opacity-100 group-aria-expanded/facet-button:opacity-100 motion-reduce:transition-none",
          )}
        />
      );
    case "destructive":
      // The action colour as a tint, so a destructive key never reads as the
      // surface's one primary action.
      return (
        <FacetSolid
          tone="primary"
          face="flat"
          className={cn(
            solidClassName,
            "[--facet-face:color-mix(in_oklab,var(--facet-primary)_16%,transparent)] [--facet-rim-b:color-mix(in_oklab,var(--facet-primary-bottom)_40%,transparent)] [--facet-rim-l:color-mix(in_oklab,var(--facet-primary-left)_40%,transparent)] [--facet-rim-r:color-mix(in_oklab,var(--facet-primary-right)_40%,transparent)] [--facet-rim-t:color-mix(in_oklab,var(--facet-primary-top)_50%,transparent)]",
          )}
        >
          <Fill className="bg-facet-primary/25" />
        </FacetSolid>
      );
    case "link":
      return null;
  }
}

/**
 * The default Button in Facet: the same variants and sizes, each drawn as a
 * solid with two corners cut and a rim lit from the upper left. Filled keys
 * (`default`, `secondary`) close with a wedge that widens on hover; unfilled
 * ones (`outline`, `ghost`, `destructive`) take on a face instead.
 */
function FacetButton({
  className,
  variant = "default",
  size = "default",
  children,
  ...props
}: FacetButtonProps) {
  const resolvedVariant = variant ?? "default";

  return (
    <ButtonPrimitive
      data-slot="facet-button"
      data-variant={resolvedVariant}
      className={cn(facetButtonVariants({ variant, size, className }))}
      {...props}
    >
      <FacetButtonSolid variant={resolvedVariant} />
      {children}
    </ButtonPrimitive>
  );
}

export { FacetButton, facetButtonVariants };
