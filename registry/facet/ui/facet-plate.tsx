"use client";

import type { ComponentProps, ReactNode } from "react";
import {
  motion,
  useReducedMotion,
  type HTMLMotionProps,
  type Transition,
  type Variants,
} from "motion/react";

import { cn } from "@/lib/utils";

export type FacetTone = "neutral" | "primary";
export type FacetFace = "faceted" | "flat";
export type FacetPlateCut = "sm" | "md" | "lg";
export type FacetPlateUnfold = "none" | "mount" | "in-view";

export interface FacetSolidProps extends ComponentProps<"span"> {
  /** `neutral` is the graphite solid; `primary` is the one action colour. */
  tone?: FacetTone;
  /** `faceted` splits the face into a lit and a base facet; `flat` keeps one. */
  face?: FacetFace;
}

/**
 * The material: a solid with its top-left and bottom-right corners cut, lit
 * from the upper left. Its rim is four bevels (lit top and left, shaded right
 * and bottom), each cut corner takes the bevel beside it, and its face is a lit
 * and a base facet.
 *
 * It is a layer, not a box: it fills its nearest positioned ancestor from
 * behind, so the element that holds it stays a plain rectangle and keeps its
 * focus ring and hit area unclipped. Resize the cuts with `[--facet-cut:…]` and
 * the rim with `[--facet-edge:…]` in its `className`.
 */
export function FacetSolid({
  tone = "neutral",
  face = tone === "primary" ? "flat" : "faceted",
  className,
  ...props
}: FacetSolidProps) {
  return (
    <span
      aria-hidden="true"
      data-slot="facet-solid"
      data-tone={tone}
      className={cn(
        "pointer-events-none absolute inset-0 -z-10 overflow-hidden [--facet-cut:14px] [--facet-edge:2px]",
        tone === "primary"
          ? "[--facet-face-a:var(--facet-primary)] [--facet-rim-b:var(--facet-primary-bottom)] [--facet-rim-l:var(--facet-primary-left)] [--facet-rim-r:var(--facet-primary-right)] [--facet-rim-t:var(--facet-primary-top)]"
          : "[--facet-face-a:var(--facet-solid-face-lit)] [--facet-rim-b:var(--facet-solid-bottom)] [--facet-rim-l:var(--facet-solid-left)] [--facet-rim-r:var(--facet-solid-right)] [--facet-rim-t:var(--facet-solid-top)]",
        face === "flat"
          ? "[--facet-face-b:var(--facet-face-a)]"
          : tone === "primary"
            ? "[--facet-face-b:var(--facet-primary-shade)]"
            : "[--facet-face-b:var(--facet-solid-face)]",
        "[clip-path:polygon(var(--facet-cut)_0,100%_0,100%_calc(100%-var(--facet-cut)),calc(100%-var(--facet-cut))_100%,0_100%,0_var(--facet-cut))]",
        "[border-width:var(--facet-edge)] border-solid [border-color:var(--facet-rim-t)_var(--facet-rim-r)_var(--facet-rim-b)_var(--facet-rim-l)]",
        "[background:linear-gradient(135deg,var(--facet-rim-t)_0_calc(50%+var(--facet-edge)),transparent_0)_top_left/var(--facet-cut)_var(--facet-cut)_no-repeat_border-box,linear-gradient(135deg,transparent_calc(50%-var(--facet-edge)),var(--facet-rim-b)_0)_bottom_right/var(--facet-cut)_var(--facet-cut)_no-repeat_border-box,linear-gradient(158deg,var(--facet-face-a)_0_42%,var(--facet-face-b)_42%)_padding-box]",
        className,
      )}
      {...props}
    />
  );
}

export interface FacetPlateProps extends Omit<
  HTMLMotionProps<"div">,
  "children"
> {
  children?: ReactNode;
  tone?: FacetTone;
  face?: FacetFace;
  /** Size of the two cut corners and the rim. */
  cut?: FacetPlateCut;
  /**
   * Open out from the lit corner: once on mount, once when the plate scrolls
   * into view, or not at all. Reduced motion always shows the plate as it is.
   */
  unfold?: FacetPlateUnfold;
  /** Motion transition for the unfold; pass `{ delay }` to stagger a group. */
  transition?: Transition;
  /** Classes for the solid layer behind the content. */
  solidClassName?: string;
}

const cutClassNames: Record<FacetPlateCut, string> = {
  sm: "[--facet-cut:7px] [--facet-edge:1px]",
  md: "[--facet-cut:10px] [--facet-edge:2px]",
  lg: "[--facet-cut:14px] [--facet-edge:2px]",
};

const UNFOLD_TRANSITION = {
  duration: 0.34,
  ease: [0.23, 1, 0.32, 1],
} as const satisfies Transition;

const FADE_TRANSITION = {
  duration: 0.1,
  ease: "linear",
} as const satisfies Transition;

/**
 * The plate fades in while its solid unfolds behind the content. The clip
 * lives on the solid's own layer, never on the plate: an observer measures a
 * clipped element by its clipped area, so a plate folded to nothing would
 * never count as in view.
 */
const plateVariants: Variants = {
  folded: { opacity: 0 },
  open: { opacity: 1 },
};

/**
 * Every corner of the reveal starts on the lit corner and the diagonal edge
 * sweeps away from it, so the solid opens out from the light. The clip is
 * removed once open.
 */
const solidVariants: Variants = {
  folded: { clipPath: "polygon(0% 0%, 0% 0%, 0% 0%)" },
  open: {
    clipPath: "polygon(0% 0%, 200% 0%, 0% 200%)",
    transitionEnd: { clipPath: "none" },
  },
};

/**
 * A surface drawn as a Facet solid. Content sits on the face; the solid is a
 * separate layer behind it, so the plate itself stays a rectangle.
 */
export function FacetPlate({
  tone = "neutral",
  face,
  cut = "lg",
  unfold = "none",
  transition,
  solidClassName,
  className,
  children,
  ...props
}: FacetPlateProps) {
  const reducedMotion = useReducedMotion();
  const animated = unfold !== "none" && !reducedMotion;
  const plateProps: HTMLMotionProps<"div"> = animated
    ? {
        variants: plateVariants,
        initial: "folded",
        transition: { ...FADE_TRANSITION, ...transition },
        ...(unfold === "mount"
          ? { animate: "open" }
          : { whileInView: "open", viewport: { once: true, amount: 0.3 } }),
      }
    : {};

  return (
    <motion.div
      data-slot="facet-plate"
      data-tone={tone}
      className={cn(
        "relative isolate p-6",
        tone === "primary"
          ? "text-facet-primary-foreground"
          : "text-facet-foreground",
        className,
      )}
      {...plateProps}
      {...props}
    >
      <motion.span
        aria-hidden="true"
        data-slot="facet-plate-reveal"
        className="pointer-events-none absolute inset-0 -z-10"
        {...(animated
          ? {
              variants: solidVariants,
              transition: { ...UNFOLD_TRANSITION, ...transition },
            }
          : {})}
      >
        <FacetSolid
          tone={tone}
          face={face}
          className={cn(cutClassNames[cut], solidClassName)}
        />
      </motion.span>
      {children}
    </motion.div>
  );
}
