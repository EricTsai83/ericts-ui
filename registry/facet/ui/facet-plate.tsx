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
  /**
   * `faceted` breaks the face into a few large, low-contrast facets, like a
   * cut stone; `flat` keeps one colour, for faces that carry a short label.
   */
  face?: FacetFace;
}

/**
 * Facets that never cost a label its contrast. A face under light text may
 * only darken, so the primary solid, which carries white text, has no lit
 * facet at all; the graphite one lifts by a few percent at most, which the
 * contrast test budgets for.
 */
const facetsClassNames = {
  neutral:
    "[--facet-facets:linear-gradient(118deg,color-mix(in_oklab,white_4%,transparent)_0_20%,transparent_20%),linear-gradient(152deg,color-mix(in_oklab,white_2%,transparent)_0_46%,transparent_46%),linear-gradient(208deg,transparent_0_66%,color-mix(in_oklab,black_12%,transparent)_66%),linear-gradient(325deg,color-mix(in_oklab,black_9%,transparent)_0_18%,transparent_18%)]",
  primary:
    "[--facet-facets:linear-gradient(152deg,transparent_0_46%,color-mix(in_oklab,black_7%,transparent)_46%),linear-gradient(325deg,color-mix(in_oklab,black_10%,transparent)_0_18%,transparent_18%)]",
  flat: "[--facet-facets:linear-gradient(transparent,transparent)]",
} as const;

/**
 * The material: a solid with its top-left and bottom-right corners cut, lit
 * from the upper left. A hairline rim catches the light along the top and left
 * and loses it along the right and bottom; the cut where the light enters is
 * the brightest edge on the solid, and the cut where it leaves the darkest.
 *
 * It is a layer, not a box: it fills its nearest positioned ancestor from
 * behind, so the element that holds it stays a plain rectangle and keeps its
 * focus ring and hit area unclipped. Resize the cuts with `[--facet-cut:…]`,
 * the rim with `[--facet-edge:…]`, and recolour the face with
 * `[--facet-face:…]`, all in its `className`.
 */
export function FacetSolid({
  tone = "neutral",
  face = "faceted",
  className,
  ...props
}: FacetSolidProps) {
  return (
    <span
      aria-hidden="true"
      data-slot="facet-solid"
      data-tone={tone}
      className={cn(
        "pointer-events-none absolute inset-0 -z-10 overflow-hidden [--facet-cut:14px] [--facet-edge:1px]",
        tone === "primary"
          ? "[--facet-face:var(--facet-primary)] [--facet-rim-b:var(--facet-primary-bottom)] [--facet-rim-l:var(--facet-primary-left)] [--facet-rim-r:var(--facet-primary-right)] [--facet-rim-t:var(--facet-primary-top)]"
          : "[--facet-face:var(--facet-solid-face)] [--facet-rim-b:var(--facet-solid-bottom)] [--facet-rim-l:var(--facet-solid-left)] [--facet-rim-r:var(--facet-solid-right)] [--facet-rim-t:var(--facet-solid-top)]",
        face === "flat" ? facetsClassNames.flat : facetsClassNames[tone],
        "[--facet-cut-lit:color-mix(in_oklab,var(--facet-rim-t),white_22%)] [--facet-cut-shade:color-mix(in_oklab,var(--facet-rim-b),black_18%)]",
        "[clip-path:polygon(var(--facet-cut)_0,100%_0,100%_calc(100%-var(--facet-cut)),calc(100%-var(--facet-cut))_100%,0_100%,0_var(--facet-cut))]",
        "[border-width:var(--facet-edge)] border-solid [border-color:var(--facet-rim-t)_var(--facet-rim-r)_var(--facet-rim-b)_var(--facet-rim-l)]",
        "[background:linear-gradient(135deg,var(--facet-cut-lit)_0_calc(50%+var(--facet-edge)*1.5),transparent_0)_top_left/var(--facet-cut)_var(--facet-cut)_no-repeat_border-box,linear-gradient(135deg,transparent_calc(50%-var(--facet-edge)*1.5),var(--facet-cut-shade)_0)_bottom_right/var(--facet-cut)_var(--facet-cut)_no-repeat_border-box,var(--facet-facets),var(--facet-face)_padding-box]",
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
  /** Size of the two cut corners. */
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
  sm: "[--facet-cut:6px]",
  md: "[--facet-cut:10px]",
  lg: "[--facet-cut:14px]",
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
