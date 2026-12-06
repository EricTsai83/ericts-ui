import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

import { FacetSolid, type FacetTone } from "./facet-plate";

export type FacetButtonSize = "sm" | "md" | "lg";

export interface FacetButtonProps extends ComponentProps<"button"> {
  /** `primary` is the one action on a surface; `neutral` is everything else. */
  tone?: FacetTone;
  size?: FacetButtonSize;
}

/**
 * Each size: the button's box (its end padding keeps the label clear of the
 * wedge), the solid's cut and rim, and the wedge's width at rest and on hover.
 */
const sizeClassNames: Record<
  FacetButtonSize,
  { root: string; solid: string; wedge: string }
> = {
  sm: {
    root: "h-9 gap-1.5 ps-3.5 pe-[calc(0.875rem+12px)] text-sm",
    solid: "[--facet-cut:7px] [--facet-edge:1px]",
    wedge:
      "[--facet-wedge:12px] group-enabled/facet-button:group-hover/facet-button:[--facet-wedge:17px]",
  },
  md: {
    root: "h-11 gap-2 ps-5 pe-[calc(1.25rem+14px)] text-[15px]",
    solid: "[--facet-cut:11px] [--facet-edge:2px]",
    wedge:
      "[--facet-wedge:22px] group-enabled/facet-button:group-hover/facet-button:[--facet-wedge:28px]",
  },
  lg: {
    root: "h-[54px] gap-2.5 ps-7 pe-[calc(1.75rem+18px)] text-base",
    solid: "[--facet-cut:13px] [--facet-edge:2px]",
    wedge:
      "[--facet-wedge:30px] group-enabled/facet-button:group-hover/facet-button:[--facet-wedge:38px]",
  },
};

/**
 * A button drawn as a Facet solid, with a darker wedge closing its far end
 * that widens on hover. The wedge moves by `translate` alone, so hovering
 * never repaints the face, and the face keeps its colour so the label keeps
 * its contrast.
 */
export function FacetButton({
  tone = "primary",
  size = "md",
  type = "button",
  className,
  children,
  ...props
}: FacetButtonProps) {
  const sizes = sizeClassNames[size];

  return (
    <button
      type={type}
      data-slot="facet-button"
      data-tone={tone}
      className={cn(
        "group/facet-button relative isolate inline-flex shrink-0 cursor-pointer items-center justify-center font-semibold tracking-[-0.005em] whitespace-nowrap transition-[translate] duration-150 select-none",
        "outline-none focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-facet-accent",
        "enabled:active:translate-y-px motion-reduce:enabled:active:translate-y-0",
        "disabled:cursor-not-allowed disabled:opacity-50",
        "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        tone === "primary"
          ? "text-facet-primary-foreground"
          : "text-facet-foreground",
        sizes.root,
        className,
      )}
      {...props}
    >
      <FacetSolid tone={tone} face="flat" className={sizes.solid}>
        <span
          aria-hidden="true"
          data-slot="facet-button-wedge"
          className={cn(
            "absolute inset-y-0 right-0 w-16 translate-x-[calc(4rem-var(--facet-wedge))] skew-x-[-14deg] transition-[translate] duration-[220ms] ease-[cubic-bezier(0.2,0.7,0.2,1)] motion-reduce:transition-none",
            tone === "primary"
              ? "bg-facet-primary-shade"
              : "bg-facet-solid-face",
            sizes.wedge,
          )}
        />
      </FacetSolid>
      {children}
    </button>
  );
}
