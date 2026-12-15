/**
 * The shadcn Button on Facet: the same variants, sizes and props. The solid
 * variants are keycaps on four beveled facets, seen from straight above.
 * Pressing takes the key down: it shrinks a little about its center, label
 * and all, loses its shadow and its shaded facets soften to three fifths,
 * its lit ones keeping their light in light mode, as a held-down Toggle's do, its face unchanged, since a key that
 * moves under the same light has nothing to say in color; letting go
 * brings it back up. The size steps rather than eases, so
 * the label is drawn sharp at both sizes and never shimmers, while the
 * shadow and facets ease both ways, so the shadow never pops in or out. A
 * trigger goes down as the pointer does, like any key, even one whose
 * dialog or popover opens only at the release, and stays pressed while the
 * menu or popover it opened is showing. A touch holds it down from the
 * finger landing to the click (`data-pressing`, see `useHeldPress`), so it
 * goes down once and comes up once, as under a mouse. A raised tile has no hover color:
 * the facets already say it can be pressed. Ghost has no facets, so it
 * lights on hover and fills while pressed or open; link stays flat. The
 * facets are the only edge a tile has, so no variant paints a border, and
 * focus is a square ring set off from the tile. Labels are printed on the
 * tile in the theme's sans, in caps with a little tracking; link reads as
 * running text, so it keeps its case. A label takes the face's own line
 * height (`text-[…]/[normal]`) rather than the one around it: an inherited
 * 1.5 split its leading unevenly and set the caps a pixel above the middle
 * of the tile. Toggle, Tabs, Badge and Kbd do the same.
 *
 * Each size cuts its facets about an eighth of its height, from the theme's
 * `--bevel-xs` to `--bevel-lg`, and outline one step thinner, so beside
 * secondary it reads by its lighter edge as well as its face, the way
 * shadcn's outline is the lighter of the two. In light its face is the
 * surface it stands on, edged by its facets alone, with no hairline ring:
 * a cream face beside secondary's read as a second secondary. Its sides
 * sit a step under that face, as every pale key's do (the theme's
 * `--bevel-lift-side`), between the lit top and the shaded foot. Dark keeps a
 * card face, a clear step from secondary. Three props change one button
 * without touching the theme: `bevel` picks another facet width (or `none`),
 * `ledge` stands it on a side that many pixels tall (the theme's
 * `--bevel-depth`, 0), and `pressScale` sets how far a press takes it back
 * (the theme's `--bevel-press-scale`; 1 keeps it in place).
 *
 * Disabled, a tile is a key with the power off (the theme's
 * `bevel-disabled`): it keeps its shape and half its facets' light, loses
 * its shadow, and its face falls to the theme's dull `--bevel-off`, keeping
 * a fifth of its own color, so a disabled Delete is still a dull vermilion;
 * the label drops to 40% of the ink. Fading let the page show through and
 * read on crimson as a second, pink variant; a tile taken flat read as
 * pressed. Ghost and link have no tile, so they only mute their label.
 *
 * The crimson and vermilion tiles name their color as their face and are
 * lit from it (the theme's `--bevel-tile-*`): the top a step lighter, the
 * sides a step darker, the foot darker still, hue and chroma kept, so each
 * facet meets the next on a clear edge. The white tint every grey key
 * takes washed the crimson top out toward pink and left the sides barely
 * apart from the face.
 *
 * Destructive is a solid tile like the default one, in vermilion with a
 * white label. It leans orange, away from the crimson action, so a Delete
 * beside a Save reads as a warning, not a second primary. A card face with
 * only an ember label or rim read as an outline painted on a raised key.
 *
 * An invalid tile rings itself in destructive, 2px wide and 1px out from its
 * facets, so the ring reads on all four sides rather than merging into the
 * lit top one (a 1px ring was too faint to tell from the rim), and
 * paints any ledge it stands on the same color: a ledge is drawn over the
 * ring's lower edge, so a ring alone read as three-sided. In dark the outline
 * variant drops its rim, but never that ring. Focused, the ring turns to
 * the focus ring, 2px and 2px out, like any focused key.
 */
import * as React from "react";
import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "group/button relative inline-flex shrink-0 items-center justify-center rounded-none text-[0.78125rem]/[normal] font-semibold tracking-[0.06em] whitespace-nowrap uppercase transition-[color,background-color,border-color,outline-color,box-shadow] duration-100 ease-out outline-none select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring focus-visible:outline-solid disabled:pointer-events-none aria-invalid:outline-2 aria-invalid:outline-offset-1 aria-invalid:outline-destructive aria-invalid:outline-solid aria-invalid:[--bevel-ledge:var(--destructive)] aria-invalid:focus-visible:outline-offset-2 aria-invalid:focus-visible:outline-ring data-disabled:pointer-events-none motion-reduce:transition-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default:
          "bevel bg-primary text-primary-foreground bevel-tile [--bevel-face:var(--primary)] [--bevel-ledge:var(--bevel-ledge-primary)] [--bevel-tint:var(--primary)] active:bevel-pressed disabled:bevel-disabled aria-expanded:bevel-pressed data-disabled:bevel-disabled data-pressing:bevel-pressed",
        outline:
          "bevel bg-transparent text-card-foreground not-dark:[--bevel-face:var(--background)] active:bevel-pressed disabled:bevel-disabled aria-expanded:bevel-pressed data-disabled:bevel-disabled data-pressing:bevel-pressed dark:bg-card dark:[--bevel-face:var(--card)] dark:disabled:bevel-disabled dark:data-disabled:bevel-disabled",
        secondary:
          "bevel bg-secondary text-secondary-foreground [--bevel-face:var(--secondary)] active:bevel-pressed disabled:bevel-disabled aria-expanded:bevel-pressed data-disabled:bevel-disabled data-pressing:bevel-pressed",
        ghost:
          "hover:bg-accent/50 active:bevel-pressed active:bg-accent disabled:text-muted-foreground aria-expanded:bevel-pressed aria-expanded:bg-accent data-disabled:text-muted-foreground data-pressing:bevel-pressed data-pressing:bg-accent",
        destructive:
          "bevel bg-(--destructive-fill) text-(--destructive-fill-foreground) bevel-tile [--bevel-face:var(--destructive-fill)] [--bevel-ledge:var(--bevel-ledge-destructive)] [--bevel-tint:var(--destructive-fill)] active:bevel-pressed disabled:bevel-disabled aria-expanded:bevel-pressed data-disabled:bevel-disabled data-pressing:bevel-pressed",
        link: "text-sm font-medium tracking-normal text-foreground normal-case underline decoration-primary underline-offset-4 hover:decoration-2 active:not-aria-[haspopup]:translate-y-px disabled:text-muted-foreground data-disabled:text-muted-foreground data-pressing:not-aria-[haspopup]:translate-y-px",
      },
      size: {
        default:
          "h-8 gap-1.5 px-3 [--bevel:var(--bevel-md)] has-data-[icon=inline-end]:pr-2.5 has-data-[icon=inline-start]:pl-2.5",
        xs: "h-6 gap-1 px-2 text-[0.6875rem]/[normal] [--bevel:var(--bevel-xs)] has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3",
        sm: "h-7 gap-1 px-2.5 text-[0.71875rem]/[normal] [--bevel:var(--bevel-sm)] has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2 [&_svg:not([class*='size-'])]:size-3.5",
        lg: "h-9 gap-1.5 px-4 text-[0.8125rem]/[normal] [--bevel:var(--bevel-lg)] has-data-[icon=inline-end]:pr-3 has-data-[icon=inline-start]:pl-3",
        icon: "size-8 [--bevel:var(--bevel-md)]",
        "icon-xs":
          "size-6 [--bevel:var(--bevel-xs)] [&_svg:not([class*='size-'])]:size-3",
        "icon-sm": "size-7 [--bevel:var(--bevel-sm)]",
        "icon-lg": "size-9 [--bevel:var(--bevel-lg)]",
      },
    },
    compoundVariants: [
      // Outline is cut one width thinner than a solid tile its size.
      {
        variant: "outline",
        size: ["lg", "icon-lg"],
        className: "[--bevel:var(--bevel-md)]",
      },
      {
        variant: "outline",
        size: ["default", "icon"],
        className: "[--bevel:var(--bevel-sm)]",
      },
      {
        variant: "outline",
        size: ["sm", "icon-sm"],
        className: "[--bevel:var(--bevel-xs)]",
      },
      // Link reads as running text, so it keeps shadcn's text sizes rather
      // than the smaller ones the caps labels take.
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

// The facet widths a `bevel` prop picks, from the theme's scale. It is
// applied after the size's own width, so it wins.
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

/**
 * How long a press released over a key waits for its click before letting
 * go anyway, in case the browser never sends one.
 */
const clickGraceMs = 1000;

/**
 * How long a click on a closed popup trigger keeps its key held for the
 * popup to open, in case it never does.
 */
const popupGraceMs = 500;

// Typed by the events a component's own handlers take, so Base UI's
// wrapped events pass through unchanged.
type HeldPressHandlers<
  P extends React.PointerEvent,
  C extends React.MouseEvent,
  D extends React.DragEvent,
> = {
  onPointerDown?: (event: P) => void;
  onClick?: (event: C) => void;
  onDragStart?: (event: D) => void;
};

type HeldPress<
  P extends React.PointerEvent,
  C extends React.MouseEvent,
  D extends React.DragEvent,
> = HeldPressHandlers<P, C, D> & { "data-pressing"?: "" };

/**
 * Holds a key down (`data-pressing`) from the pointer going down until its
 * click lands, so it is drawn pressed whatever `:active` does meanwhile. On
 * a phone, Safari drops `:active` when the finger lifts, sets it again for
 * the mouse events it sends after the touch, drops it once more and only
 * then sends the click, so a key drawn from `:active` alone bobbed up and
 * down twice before it rose, or before the popup it opened held it down.
 * A Select or Dropdown Menu trigger opens its popup from the mousedown, a
 * frame later, which on a phone lands after the click: there the key is
 * held until the popup opens (`aria-expanded`) and holds it down, so it
 * does not rise for the frames between.
 * A release off the key, a cancelled press (a scroll), a drag or a click
 * that never comes lets it go. Keys pressed from the keyboard are left to
 * `:active`. The handlers given are called first, and one that prevents
 * the pointer's default keeps the key from being held.
 */
function useHeldPress<
  P extends React.PointerEvent,
  C extends React.MouseEvent,
  D extends React.DragEvent,
>({
  onPointerDown,
  onClick,
  onDragStart,
}: HeldPressHandlers<P, C, D>): HeldPress<P, C, D> {
  const [held, setHeld] = React.useState(false);
  const stopRef = React.useRef<(() => void) | null>(null);

  React.useEffect(
    () => () => {
      stopRef.current?.();
    },
    [],
  );

  function letGo() {
    stopRef.current?.();
    setHeld(false);
  }

  return {
    "data-pressing": held ? "" : undefined,
    onPointerDown(event: P) {
      onPointerDown?.(event);
      if (event.defaultPrevented || !event.isPrimary || event.button !== 0) {
        return;
      }
      stopRef.current?.();
      const node = event.currentTarget;
      const view = node.ownerDocument.defaultView ?? window;
      const { pointerId } = event;
      let timer: number | undefined;
      const release = (up: PointerEvent) => {
        if (up.pointerId !== pointerId) return;
        view.removeEventListener("pointerup", release, true);
        const { left, right, top, bottom } = node.getBoundingClientRect();
        const over =
          up.clientX >= left &&
          up.clientX <= right &&
          up.clientY >= top &&
          up.clientY <= bottom;
        // Released over the key, a click follows; the timer lets go if it
        // never arrives.
        if (over) timer = view.setTimeout(letGo, clickGraceMs);
        else letGo();
      };
      const cancel = (cancelled: PointerEvent) => {
        if (cancelled.pointerId === pointerId) letGo();
      };
      view.addEventListener("pointerup", release, true);
      view.addEventListener("pointercancel", cancel, true);
      stopRef.current = () => {
        view.removeEventListener("pointerup", release, true);
        view.removeEventListener("pointercancel", cancel, true);
        view.clearTimeout(timer);
        stopRef.current = null;
      };
      setHeld(true);
    },
    onClick(event: C) {
      onClick?.(event);
      const node = event.currentTarget;
      if (
        !stopRef.current ||
        !node.hasAttribute("aria-haspopup") ||
        node.getAttribute("aria-expanded") !== "false"
      ) {
        letGo();
        return;
      }
      // A held press on a closed popup trigger waits for the popup, which
      // draws the key pressed from the render that opens it.
      stopRef.current();
      const view = node.ownerDocument.defaultView ?? window;
      const observer = new view.MutationObserver(() => {
        if (node.getAttribute("aria-expanded") !== "false") letGo();
      });
      observer.observe(node, { attributeFilter: ["aria-expanded"] });
      const timer = view.setTimeout(letGo, popupGraceMs);
      stopRef.current = () => {
        observer.disconnect();
        view.clearTimeout(timer);
        stopRef.current = null;
      };
    },
    onDragStart(event: D) {
      onDragStart?.(event);
      letGo();
    },
  };
}

/**
 * The press a key takes where it renders. A Server Component has no state
 * and is never pressed, and React there has no `useState`, so it passes
 * the handlers it was given on untouched and leaves the press to `:active`;
 * the module is bundled apart for server and client, so each always calls
 * the same hook.
 */
const usePress: typeof useHeldPress =
  typeof React.useState === "function" ? useHeldPress : (handlers) => handlers;

function Button({
  className,
  variant = "default",
  size = "default",
  bevel,
  ledge,
  pressScale,
  style,
  onPointerDown,
  onClick,
  onDragStart,
  ...props
}: ButtonPrimitive.Props &
  VariantProps<typeof buttonVariants> & {
    /** Facet width from the theme's scale, in place of the size's own. */
    bevel?: keyof typeof bevelWidths;
    /** Height of the side the tile stands on, in px or any CSS length. */
    ledge?: number | string;
    /** Scale a press takes the tile to; 1 keeps it in place. */
    pressScale?: number;
  }) {
  const press = usePress({ onPointerDown, onClick, onDragStart });
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(
        buttonVariants({ variant, size }),
        bevel && bevelWidths[bevel],
        className,
      )}
      style={withPress(style, ledge, pressScale)}
      {...props}
      {...press}
    />
  );
}

export { Button, buttonVariants, useHeldPress };
