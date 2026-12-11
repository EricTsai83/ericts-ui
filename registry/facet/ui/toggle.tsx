"use client";

/**
 * The shadcn Toggle on Facet. The outline variant is a card-faced keycap on
 * four facets; pressed, it goes back into the page the way a Button's press
 * does: a little smaller about its center, dimmer, its shadow gone, its
 * facets as they were. The flat variant has no facets, so it lights toward
 * `--accent` on hover and fills with it while pressed. A raised tile has no
 * hover color: its facets already say it can be pressed. The label is set
 * like a Button's, in caps with a little tracking.
 *
 * It latches the way a Button presses: the pointer going down presses it at
 * once, and letting go on it commits in the same frame, so a toggle being
 * turned on never springs back before it settles. Letting go elsewhere
 * cancels and it eases back out.
 *
 * Each size cuts its facets one step thinner than a Button its height
 * (`--bevel-xs` to `--bevel-md`), as outline is. `bevel` picks another
 * width, `ledge` stands it on a side, and `pressScale` sets how far a press
 * takes it back.
 *
 * Latched on, a toggle also lights a short crimson lamp under its label, the
 * way a hardware key does. The press is a few pixels of depth; the lamp is
 * the state, so an on toggle reads as on from across the screen.
 */
import type * as React from "react";
import { Toggle as TogglePrimitive } from "@base-ui/react/toggle";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const toggleVariants = cva(
  "group/toggle relative inline-flex items-center justify-center gap-1 rounded-none text-[0.78125rem]/[normal] font-semibold tracking-[0.06em] whitespace-nowrap uppercase transition-[color,background-color,border-color,outline-color,box-shadow,opacity,scale,filter] duration-100 ease-out outline-none after:pointer-events-none after:absolute after:bottom-[3px] after:left-1/2 after:h-0.5 after:w-6 after:-translate-x-1/2 after:bg-primary after:opacity-0 after:transition-opacity after:duration-100 after:content-[''] focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring focus-visible:outline-solid active:bevel-pressed active:duration-0 disabled:pointer-events-none disabled:text-muted-foreground disabled:outline-1 disabled:-outline-offset-1 disabled:outline-border disabled:outline-solid disabled:before:hidden aria-invalid:outline-1 aria-invalid:outline-offset-1 aria-invalid:outline-destructive aria-invalid:outline-solid aria-invalid:[--bevel-ledge:var(--destructive)] aria-invalid:focus-visible:outline-2 aria-invalid:focus-visible:outline-offset-2 data-pressed:bevel-pressed data-pressed:after:opacity-100 motion-reduce:transition-none motion-reduce:after:transition-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default:
          "bg-transparent text-foreground hover:bg-accent/50 active:bg-accent data-pressed:bg-accent",
        outline:
          "bevel bg-card text-card-foreground not-dark:[--bevel-face:var(--card)] disabled:bg-transparent",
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
        bevel && bevelWidths[bevel],
        className,
      )}
      style={withPress(style, ledge, pressScale)}
      {...props}
    />
  );
}

export { Toggle, toggleVariants };
