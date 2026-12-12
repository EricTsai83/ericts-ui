"use client";

/**
 * The shadcn Toggle on Facet. The outline variant is a card-faced keycap on
 * four facets. Held down, it goes back into the page the way a Button's
 * press does: a little smaller about its center, its shadow gone, its
 * colors kept. Turned on, it locks
 * into the panel: it sinks into a well (the theme's `bevel-inset` over its
 * `bevel`) on the theme's `--bevel-latch-floor`, a step under the muted
 * well in light and below the page in dark, its facets turned over, its
 * upper lip casting `--bevel-latch-cast` into it, its shaded walls cut in
 * `--bevel-latch-bottom` and `--bevel-latch-right` and its lower lip lit by
 * `--bevel-latch-top`
 * and `--bevel-latch-left`, brighter than a raised key's facets so the
 * well reads on a 2px key too. Raised reads as off and sunk as on, with no
 * color to learn. The flat variant has no
 * facets, so it lights to the theme's `--bevel-flat-hover` on hover, a
 * shade clearly lighter than the on fill, and fills with the theme's
 * `--bevel-flat-on` while on, a step clear of the latched well. A raised tile has no hover color: its facets already say it can be
 * pressed. The label is set like a Button's, in caps with a little
 * tracking.
 *
 * The pointer going down presses it at once; letting go on it turns it on
 * or off, and the tile eases into the well or back up over 200ms on a
 * decelerating curve, the facets turning over as the floor darkens, rather
 * than snapping. Letting go elsewhere cancels and it eases back out.
 * Disabled, the outline tile is a key with the power off, like a disabled
 * Button (the theme's `bevel-disabled`).
 *
 * Each size cuts its facets one step thinner than a Button its height
 * (`--bevel-xs` to `--bevel-md`), as outline is. `bevel` picks another
 * width, `ledge` stands it on a side, and `pressScale` sets how far a press
 * takes it back. From a 4px facet up (`lg`, or `bevel` md or lg) the
 * latched well's shaded walls take the theme's deeper
 * `--bevel-latch-deep-bottom` and `--bevel-latch-deep-right`, so a large
 * key that is on still reads sunk rather than as a flat grey square.
 */
import type * as React from "react";
import { Toggle as TogglePrimitive } from "@base-ui/react/toggle";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const toggleVariants = cva(
  "group/toggle relative inline-flex items-center justify-center gap-1 rounded-none text-[0.78125rem]/[normal] font-semibold tracking-[0.06em] whitespace-nowrap uppercase transition-[color,background-color,border-color,outline-color,box-shadow] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] outline-none focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring focus-visible:outline-solid active:bevel-pressed active:duration-0 disabled:pointer-events-none aria-invalid:outline-2 aria-invalid:outline-offset-1 aria-invalid:outline-destructive aria-invalid:outline-solid aria-invalid:[--bevel-ledge:var(--destructive)] aria-invalid:focus-visible:outline-offset-2 aria-invalid:focus-visible:outline-ring data-disabled:pointer-events-none motion-reduce:transition-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default:
          "bg-transparent text-foreground hover:bg-(--bevel-flat-hover) active:bg-(--bevel-flat-on) disabled:text-muted-foreground data-disabled:text-muted-foreground data-pressed:bg-(--bevel-flat-on)",
        outline:
          "bevel bg-card text-card-foreground not-dark:[--bevel-face:var(--card)] disabled:bevel-disabled data-disabled:bevel-disabled data-pressed:bevel-inset data-pressed:bg-(--bevel-latch-floor) data-pressed:[--bevel-cast:var(--bevel-latch-cast)] data-pressed:not-data-releasing:[--bevel-bottom:var(--bevel-latch-bottom)] data-pressed:not-data-releasing:[--bevel-left:var(--bevel-latch-left)] data-pressed:not-data-releasing:[--bevel-right:var(--bevel-latch-right)] data-pressed:not-data-releasing:[--bevel-top:var(--bevel-latch-top)]",
      },
      size: {
        default:
          "h-8 min-w-8 px-2.5 [--bevel:var(--bevel-sm)] has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2",
        sm: "h-7 min-w-7 px-2.5 text-[0.71875rem]/[normal] [--bevel:var(--bevel-xs)] has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3.5",
        lg: "h-9 min-w-9 px-2.5 text-[0.8125rem]/[normal] [--bevel:var(--bevel-md)] has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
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

// A latched well's shaded walls, cut deeper from a 4px facet up: the size's
// own width unless a `bevel` prop picks another.
function latchDepth(
  size: VariantProps<typeof toggleVariants>["size"],
  bevel: keyof typeof bevelWidths | undefined,
) {
  const deep = bevel ? bevel === "md" || bevel === "lg" : size === "lg";
  return deep
    ? "[--bevel-latch-bottom:var(--bevel-latch-deep-bottom)] [--bevel-latch-right:var(--bevel-latch-deep-right)]"
    : undefined;
}

type StyleProp<State> =
  | React.CSSProperties
  | ((state: State) => React.CSSProperties | undefined)
  | undefined;

// Sets a control's own ledge and press depth as the custom properties the
// bevel utilities read, under any style it was given.
function withPress<State>(
  style: StyleProp<State>,
  ledge: number | string | undefined,
  pressScale: number | undefined,
): StyleProp<State> {
  if (ledge === undefined && pressScale === undefined) return style;
  const press = {
    ...(ledge !== undefined && {
      "--bevel-depth": typeof ledge === "number" ? `${ledge}px` : ledge,
    }),
    ...(pressScale !== undefined && { "--bevel-press-scale": pressScale }),
  } as React.CSSProperties;
  return typeof style === "function"
    ? (state) => ({ ...press, ...style(state) })
    : { ...press, ...style };
}

function Toggle({
  className,
  variant = "default",
  size = "default",
  bevel,
  ledge,
  pressScale,
  style,
  ...props
}: TogglePrimitive.Props &
  VariantProps<typeof toggleVariants> & {
    /** Facet width from the theme's scale, in place of the size's own. */
    bevel?: keyof typeof bevelWidths;
    /** Height of the side the tile stands on, in px or any CSS length. */
    ledge?: number | string;
    /** Scale a press takes the tile to; 1 keeps it in place. */
    pressScale?: number;
  }) {
  return (
    <TogglePrimitive
      data-slot="toggle"
      className={cn(
        toggleVariants({ variant, size }),
        variant === "outline" && latchDepth(size, bevel),
        bevel && bevelWidths[bevel],
        className,
      )}
      style={withPress(style, ledge, pressScale)}
      {...props}
    />
  );
}

export { latchDepth, Toggle, toggleVariants };
