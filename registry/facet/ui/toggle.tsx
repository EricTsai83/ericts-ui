"use client";

/**
 * The shadcn Toggle on Facet. The outline variant is a card-faced keycap on
 * four facets that holds its state the way a key does: turned on, it stays
 * pressed down (the theme's `bevel-down`), level with the surface around
 * it, its shadow gone and its shaded facets at three fifths, its lit ones
 * keeping their light in light mode, its face unchanged, since the key has only moved under the same light. It
 * never turns into a well: a well is cut into a surface and does not move
 * (a field, a tray), while a key only goes down and comes back up. Raised
 * reads as off and down as on, with no color to learn. Off, the key
 * stands a step taller than a Button (the theme's `bevel-up`: facets 1px
 * wider and harder), so the one that is down beside it reads at a glance.
 * The
 * flat variant has no facets, so it lights to the theme's
 * `--bevel-flat-hover` on hover, a shade clearly lighter than the on fill,
 * and fills with the theme's `--bevel-flat-on` while on. A raised tile has
 * no hover color: its facets already say it can be pressed. The label is
 * set like a Button's, in caps with a little tracking.
 *
 * The press starts as the pointer goes down: an outline key eases down over
 * 150ms on a decelerating curve while held, so its light has settled by the
 * time it reaches the bottom, its shadow going and its
 * facets softening together, so it sinks under the finger
 * rather than snapping down at the release. Letting go on it turns it on,
 * already down, so nothing moves at the release; letting go elsewhere
 * cancels and it eases back up. Turned off, it comes up over 200ms. Down,
 * it is a little smaller (`--bevel-down-scale`), label and all, as a
 * Button is under a press, from the moment the pointer goes down for as
 * long as it stays on. Its size eases with its shadow and facets, and its
 * facets keep the width they stood up with, only their light softening, so
 * nothing on the key jumps as it goes down or comes up: a facet that went
 * a pixel thinner as it went down snapped rather than eased. A flat toggle
 * eases its fill and press the same way.
 *
 * Disabled, the outline tile is a key with the power off, like a disabled
 * Button (the theme's `bevel-disabled`). Each size cuts its facets one step
 * thinner than a Button its height (`--bevel-xs` to `--bevel-md`). `bevel`
 * picks another width, `ledge` stands it on a side, and `pressScale` sets
 * how far a flat toggle's press takes it back.
 */
import type * as React from "react";
import { Toggle as TogglePrimitive } from "@base-ui/react/toggle";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const toggleVariants = cva(
  "group/toggle relative inline-flex items-center justify-center gap-1 rounded-none text-[0.78125rem]/[normal] font-semibold tracking-[0.06em] whitespace-nowrap uppercase transition-[color,background-color,border-color,border-width,outline-color,box-shadow,scale] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] outline-none focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring focus-visible:outline-solid disabled:pointer-events-none aria-invalid:outline-2 aria-invalid:outline-offset-1 aria-invalid:outline-destructive aria-invalid:outline-solid aria-invalid:[--bevel-ledge:var(--destructive)] aria-invalid:focus-visible:outline-offset-2 aria-invalid:focus-visible:outline-ring data-disabled:pointer-events-none motion-reduce:transition-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default:
          "bg-transparent text-foreground hover:bg-(--bevel-flat-hover) active:bevel-pressed active:bg-(--bevel-flat-on) disabled:text-muted-foreground data-disabled:text-muted-foreground data-pressed:bg-(--bevel-flat-on)",
        outline:
          "bevel bg-card text-card-foreground not-active:not-disabled:not-data-disabled:not-data-pressed:bevel-up not-dark:[--bevel-face:var(--card)] active:bevel-down active:duration-150 active:ease-out disabled:bevel-disabled data-disabled:bevel-disabled data-pressed:not-data-releasing:bevel-down",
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
