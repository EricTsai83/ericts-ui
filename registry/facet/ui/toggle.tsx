"use client";

/**
 * The shadcn Toggle on Facet. The outline variant is a latching key set in
 * a socket: the button is a small well sunk into the surface (the theme's
 * `bevel-inset`, the same cut as a Toggle Group's tray), and in it stands a
 * card-faced keycap (`data-slot="toggle-key"`) that carries the label. The
 * socket is what says "this holds a state" before it is ever pressed: a
 * Button stands free on the page, a Toggle is mounted in it. Socket and key
 * together take a Button's footprint, so the two still line up in a row;
 * the key is the socket's height less its 2px collar, and each size pads it
 * so the label sits where it did. Socket and key are one part: the socket
 * is never narrower than its key (`min-w-min`), so a layout that squeezes
 * it, such as a grid of equal columns, moves the two together instead of
 * pushing the key out over the collar; the size's minimum width sits on
 * the key, less the collar, so the pair keeps a Button's. The key casts no
 * shadow into its socket, as keys in a tray cast none, so the collar stays
 * as it is whichever way the key is. The socket draws no lit lip: the
 * dark collar the same 2px on every side is what says it is sunk, so a key
 * standing up still shows its socket's lower edge.
 *
 * Turned on, the key stays pressed down: a little smaller
 * (`--bevel-down-scale`), label and all, so the collar shows a little more
 * around it. Its face and facets keep their color, as a Button's do: the key
 * stands up out of its socket, so it has only moved under the same light,
 * and facets that softened read as the key changing color. It never turns
 * into a well: the socket is the well, and a key only goes down and comes
 * back up. Up or down, its facets are cut 1px wider than a Button's (the
 * theme's `bevel-up`), its sides in light about halfway between its lit top
 * and its shaded foot (the theme's `--bevel-up-lift-side`). Only a key sunk
 * in a tray it shares with others (`tray`, a joined Toggle Group's) loses
 * light as it goes down (the theme's `bevel-down`).
 *
 * On, either variant prints its legend, label and icon, in the theme's
 * `--bevel-on-ink`, the crimson lit as a key's lamp is. Depth alone said
 * "on" only beside a key that was up: seen from above, a lone key down
 * looked like a key up. The legend lights the moment the pointer goes
 * down, with the key starting down, and never fades in, so the press and
 * the light arrive together; letting go elsewhere puts it out again. A
 * key popped up in a one-pick group goes dark in the same moment.
 *
 * The press starts as the pointer goes down, not at the release. Letting
 * go on it turns it on, already down, so nothing moves at the release;
 * letting go elsewhere cancels and it comes back up. A touch holds it
 * down until its click lands (`data-pressing`, see `useHeldPress`), since
 * Safari lets `:active` go at the lift and clicks only later, which let the
 * key bob up and back down before it latched. In a tray its light eases
 * down over 150ms and back over 200ms, its facets keeping their width, since
 * a facet that went a pixel thinner snapped rather than eased. Its size
 * never eases: it steps to `--bevel-down-scale` at
 * the press and back at the release, as a Button's does, so the label is
 * drawn sharp at both sizes; eased, it shook and blurred as each glyph
 * snapped to the pixel grid on the way. The socket never moves.
 *
 * The flat variant has no facets and no socket, so it lights to the
 * theme's `--bevel-flat-hover` on hover, a shade clearly lighter than the
 * on fill, fills with the theme's `--bevel-flat-on` while on, and eases its
 * fill the same way, its press stepping as a Button's does. The label is set like a Button's, in caps
 * with a little tracking.
 *
 * Disabled, the key is a key with the power off, like a disabled Button
 * (the theme's `bevel-disabled`), still in its socket. Each key cuts its
 * facets one step thinner than a Button its own height (`--bevel-xs`, or
 * `--bevel-sm` on the large key). `bevel` picks another width for the key,
 * `ledge` stands it on a side, and `pressScale` sets how far a flat
 * toggle's press takes it back.
 */
import * as React from "react";
import { Toggle as TogglePrimitive } from "@base-ui/react/toggle";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const toggleVariants = cva(
  "group/toggle relative inline-flex items-center justify-center gap-1 rounded-none text-[0.78125rem]/[normal] font-semibold tracking-[0.06em] whitespace-nowrap uppercase transition-[background-color,border-color,border-width,outline-color,box-shadow] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] outline-none focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring focus-visible:outline-solid active:text-(--bevel-on-ink) disabled:pointer-events-none aria-invalid:outline-2 aria-invalid:outline-offset-1 aria-invalid:outline-destructive aria-invalid:outline-solid aria-invalid:[--bevel-ledge:var(--destructive)] aria-invalid:focus-visible:outline-offset-2 aria-invalid:focus-visible:outline-ring data-disabled:pointer-events-none not-disabled:not-data-disabled:data-pressed:not-data-releasing:text-(--bevel-on-ink) data-pressing:text-(--bevel-on-ink) motion-reduce:transition-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default:
          "bg-transparent text-foreground hover:bg-(--bevel-flat-hover) active:bevel-pressed active:bg-(--bevel-flat-on) disabled:text-muted-foreground data-disabled:text-muted-foreground data-pressed:bg-(--bevel-flat-on) data-pressing:bevel-pressed data-pressing:bg-(--bevel-flat-on)",
        // The socket: a well with a 2px collar the key stands in. The key
        // casts no shadow into it, as keys in a tray cast none. It has no
        // lit lip (`--bevel-well-lip: 0px`): the lip took 1px of the lower
        // and right collar, so a key standing up met the page with no collar
        // under it, only a bright line as bright as its own lit facet.
        outline:
          "bevel-inset bg-muted p-0.5 text-card-foreground [--bevel-crease:transparent] [--bevel-far:transparent] [--bevel-near:transparent] [--bevel-well-lip:0px] [--bevel:var(--bevel-xs)]",
      },
      size: {
        default: "h-8 min-w-8",
        sm: "h-7 min-w-7 text-[0.71875rem]/[normal] [&_svg:not([class*='size-'])]:size-3.5",
        lg: "h-9 min-w-9 text-[0.8125rem]/[normal]",
      },
    },
    compoundVariants: [
      // The socket holds its key whole, however it is laid out: a grid or
      // flex row that would make it narrower makes it overflow instead,
      // key and collar together. The key carries the size's minimum.
      {
        variant: "outline",
        class: "min-w-min",
      },
      {
        variant: "default",
        size: "default",
        class:
          "px-2.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2",
      },
      {
        variant: "default",
        size: "sm",
        class:
          "px-2.5 has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5",
      },
      {
        variant: "default",
        size: "lg",
        class:
          "px-2.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2",
      },
    ],
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

/**
 * The keycap in an outline Toggle's socket. Its state comes from the
 * button around it (`group/toggle`): down while held or on, up otherwise,
 * powered off with it. Each size pads it 2px less than the flat toggle, so
 * its label sits where the flat one's does, and sets its minimum width 4px
 * under the socket's, the collar making up the rest. `tray` is for a key in
 * a tray shared with others, whose light softens as it goes down; in its own
 * socket a key only steps down in size.
 */
const toggleKeyVariants = cva(
  "bevel relative flex flex-1 items-center justify-center gap-1 self-stretch bg-card transition-[background-color,border-color,border-width,box-shadow] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] [--bevel-face:var(--card)] group-disabled/toggle:bevel-disabled group-data-disabled/toggle:bevel-disabled motion-reduce:transition-none",
  {
    variants: {
      size: {
        default:
          "min-w-7 px-2 [--bevel:var(--bevel-xs)] has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5",
        sm: "min-w-6 px-2 [--bevel:var(--bevel-xs)] has-data-[icon=inline-end]:pr-1 has-data-[icon=inline-start]:pl-1",
        lg: "min-w-8 px-2 [--bevel:var(--bevel-sm)] has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5",
      },
      tray: {
        false:
          "group-not-disabled/toggle:group-not-data-disabled/toggle:bevel-up group-active/toggle:[scale:var(--bevel-down-scale,1)] group-data-pressed/toggle:group-not-data-releasing/toggle:[scale:var(--bevel-down-scale,1)] group-data-pressing/toggle:[scale:var(--bevel-down-scale,1)]",
        // A key popped by a press on its neighbour (`data-releasing`) comes
        // up while still on.
        true: "group-not-active/toggle:group-not-data-pressing/toggle:group-not-disabled/toggle:group-not-data-disabled/toggle:group-not-data-pressed/toggle:bevel-up group-active/toggle:bevel-down group-active/toggle:duration-150 group-active/toggle:ease-out group-data-pressed/toggle:group-not-data-releasing/toggle:bevel-down group-data-pressing/toggle:bevel-down group-data-pressing/toggle:duration-150 group-data-pressing/toggle:ease-out group-data-pressed/toggle:group-data-releasing/toggle:group-not-active/toggle:group-not-data-pressing/toggle:bevel-up",
      },
    },
    defaultVariants: {
      size: "default",
      tray: false,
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

function Toggle({
  className,
  variant = "default",
  size = "default",
  bevel,
  ledge,
  pressScale,
  style,
  children,
  onPointerDown,
  onClick,
  onDragStart,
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
  const keyed = variant === "outline";
  const press = useHeldPress({ onPointerDown, onClick, onDragStart });

  return (
    <TogglePrimitive
      data-slot="toggle"
      className={cn(
        toggleVariants({ variant, size }),
        !keyed && bevel && bevelWidths[bevel],
        className,
      )}
      style={withPress(style, ledge, pressScale)}
      {...props}
      {...press}
    >
      {keyed ? (
        <span
          data-slot="toggle-key"
          className={cn(
            toggleKeyVariants({ size }),
            bevel && bevelWidths[bevel],
          )}
        >
          {children}
        </span>
      ) : (
        children
      )}
    </TogglePrimitive>
  );
}

export { Toggle, toggleKeyVariants, toggleVariants, useHeldPress };
