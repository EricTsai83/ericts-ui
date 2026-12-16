"use client";

/**
 * The shadcn Tabs on Facet: a tray sunk into the page (`--bevel-xs`) holds
 * a row of card-faced keys raised out of it (`--bevel-sm`), set 2px apart
 * and 2px inside its walls. The chosen tab is its key pressed down and
 * left there (the theme's `bevel-down`, as a joined Toggle Group's item): level
 * with the tray, its shadow gone and its shaded facets at three fifths,
 * its lit ones keeping their light in light mode, its face unchanged. The keys not chosen stand a step taller than
 * a Button (the theme's `bevel-up`: facets 1px wider, the sides
 * in light about halfway between the lit top and the shaded foot), and the
 * chosen one steps down a little smaller (`--bevel-down-scale`), label and
 * all, as a Button does under a press, so it
 * reads at a glance as down among them. Keys in the tray cast no shadow
 * onto it, so the tray stays exactly as it is whichever key is down: with
 * a shadow, the floor under the chosen key turned pale as its shadow went.
 * The tray draws no lit lip (`--bevel-well-lip: 0px`), as a Toggle's
 * socket draws none: the lip took 1px of the lower and right walls, so a
 * key standing up met the page with no wall under it, only a bright line.
 *
 * The chosen tab prints its legend, label and icon, in the theme's
 * `--bevel-on-ink`, the crimson lit as a Toggle's legend is while on, and
 * every other tab sets its legend in the full foreground, not a dimmed
 * one, so the only color in the row is the choice. The legend lights the
 * moment the pointer goes down, with the key starting down, and never
 * fades in. A disabled tab takes the muted foreground. `bevel`
 * on the list sets the tray's facet width. The line variant stays flat on a
 * 1px rail and marks the chosen tab with a crimson bar laid on the rail
 * under its crimson legend, the color every Facet selection takes; vertical, the rail runs down the
 * leading edge.
 *
 * Nothing slides: the chosen key eases down over 150ms as the pointer
 * goes down on it, its shadow going and its facets softening at the width
 * they stood up with, its size stepping down a little at once rather than
 * easing, as a Button's does, so its label stays sharp; and the one it
 * replaces eases back up over 200ms,
 * as a Toggle's key does; the line variant's bar jumps to its tab. A
 * raised key takes no hover color, its facets already saying it can be
 * pressed. A disabled key keeps its facets,
 * dimmed as a disabled Button's are (the theme's `bevel-disabled`).
 *
 * A tab is chosen as the pointer goes down on it, as the Radix tabs under
 * shadcn's original do, and arrow keys choose as they move focus. The key
 * also goes down on `:active`, since the choice rides on focus and Safari
 * does not focus a button under the pointer: there the tab is chosen only
 * at the release, but its key still sinks at the press, and a touch holds
 * it down until that release's click lands (`data-pressing`, see
 * `useHeldPress`), so it never bobs up in between. Pass
 * `activateOnFocus={false}` to choose with Enter or Space instead.
 *
 * A focused tab's ring is drawn inside its own footprint in the sunk tray
 * (2px wide, -2px off its edge), so it lies on the tab and clears the
 * tray's facets rather than standing 2px proud of the tray; the line
 * variant, with no tray to clear, keeps the ring 2px off the tab.
 */
import * as React from "react";
import { Tabs as TabsPrimitive } from "@base-ui/react/tabs";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

function Tabs({
  className,
  orientation = "horizontal",
  ...props
}: TabsPrimitive.Root.Props) {
  return (
    <TabsPrimitive.Root
      data-slot="tabs"
      orientation={orientation}
      data-horizontal={orientation === "horizontal" ? "" : undefined}
      data-vertical={orientation === "vertical" ? "" : undefined}
      className={cn(
        "group/tabs flex gap-2 data-horizontal:flex-col",
        className,
      )}
      {...props}
    />
  );
}

const tabsListVariants = cva(
  "group/tabs-list relative isolate inline-flex w-fit items-center justify-center rounded-none text-muted-foreground group-data-horizontal/tabs:h-8 group-data-vertical/tabs:h-fit group-data-vertical/tabs:flex-col",
  {
    variants: {
      variant: {
        default:
          "bevel-inset gap-0.5 bg-muted p-0.5 [--bevel-crease:transparent] [--bevel-far:transparent] [--bevel-near:transparent] [--bevel-well-lip:0px] [--bevel:var(--bevel-xs)] group-data-horizontal/tabs:h-9",
        line: "gap-1 bg-transparent group-data-horizontal/tabs:border-b group-data-vertical/tabs:border-s",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

// The line variant's bar, laid on its rail under the chosen tab, or down
// the leading edge when vertical. The default variant marks its choice on
// the key itself and renders no indicator.
const tabsLineIndicator =
  "absolute top-0 left-0 bg-primary translate-x-(--active-tab-left) translate-y-(--active-tab-top) group-data-horizontal/tabs:top-auto group-data-horizontal/tabs:-bottom-px group-data-horizontal/tabs:h-0.5 group-data-horizontal/tabs:w-(--active-tab-width) group-data-horizontal/tabs:translate-y-0 group-data-vertical/tabs:-left-px group-data-vertical/tabs:h-(--active-tab-height) group-data-vertical/tabs:w-0.5 group-data-vertical/tabs:translate-x-0";

// The facet widths a `bevel` prop picks, from the theme's scale. It is
// applied after the component's own width, so it wins.
const bevelWidths = {
  none: "[--bevel:0px]",
  xs: "[--bevel:var(--bevel-xs)]",
  sm: "[--bevel:var(--bevel-sm)]",
  md: "[--bevel:var(--bevel-md)]",
  lg: "[--bevel:var(--bevel-lg)]",
} as const;

function TabsList({
  className,
  variant = "default",
  activateOnFocus = true,
  bevel,
  children,
  ...props
}: TabsPrimitive.List.Props &
  VariantProps<typeof tabsListVariants> & {
    /** Facet width from the theme's scale, in place of the component's own. */
    bevel?: keyof typeof bevelWidths;
  }) {
  return (
    <TabsPrimitive.List
      data-slot="tabs-list"
      data-variant={variant}
      activateOnFocus={activateOnFocus}
      className={cn(
        tabsListVariants({ variant }),
        bevel && bevelWidths[bevel],
        className,
      )}
      {...props}
    >
      {children}
      {variant === "line" ? (
        <TabsPrimitive.Indicator
          data-slot="tabs-indicator"
          renderBeforeHydration
          className={tabsLineIndicator}
        />
      ) : null}
    </TabsPrimitive.List>
  );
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

function TabsTrigger({
  className,
  onPointerDown,
  onClick,
  onDragStart,
  ...props
}: TabsPrimitive.Tab.Props) {
  const press = useHeldPress({ onPointerDown, onClick, onDragStart });
  return (
    <TabsPrimitive.Tab
      data-slot="tabs-trigger"
      className={cn(
        "relative inline-flex h-full flex-1 items-center justify-center gap-1.5 rounded-none px-2.5 py-0.5 text-[0.78125rem]/[normal] font-semibold tracking-[0.06em] whitespace-nowrap text-foreground uppercase outline-none group-data-vertical/tabs:w-full group-data-vertical/tabs:justify-start group-data-vertical/tabs:py-1.5 group-data-[variant=default]/tabs-list:bevel group-data-[variant=default]/tabs-list:bg-card group-data-[variant=default]/tabs-list:transition-[background-color,border-color,border-width,box-shadow] group-data-[variant=default]/tabs-list:duration-200 group-data-[variant=default]/tabs-list:ease-out group-data-[variant=default]/tabs-list:[--bevel-face:var(--card)] group-data-[variant=default]/tabs-list:[--bevel:var(--bevel-sm)] group-data-[variant=default]/tabs-list:not-data-active:not-active:not-data-pressing:not-data-disabled:bevel-up group-data-[variant=line]/tabs-list:not-data-active:hover:bg-accent/40 focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring focus-visible:outline-solid group-data-[variant=default]/tabs-list:focus-visible:-outline-offset-2 active:not-data-disabled:text-(--bevel-on-ink) group-data-[variant=default]/tabs-list:active:duration-150 group-data-[variant=default]/tabs-list:active:not-data-disabled:bevel-down disabled:pointer-events-none disabled:opacity-50 has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 aria-disabled:pointer-events-none aria-disabled:opacity-50 data-active:text-(--bevel-on-ink) group-data-[variant=default]/tabs-list:data-active:bevel-down group-data-[variant=default]/tabs-list:data-active:duration-150 data-disabled:text-muted-foreground group-data-[variant=default]/tabs-list:data-disabled:opacity-100 group-data-[variant=default]/tabs-list:not-data-active:data-disabled:bevel-disabled data-pressing:not-data-disabled:text-(--bevel-on-ink) group-data-[variant=default]/tabs-list:data-pressing:duration-150 group-data-[variant=default]/tabs-list:data-pressing:not-data-disabled:bevel-down motion-reduce:transition-none dark:group-data-[variant=line]/tabs-list:not-data-active:hover:bg-accent/45 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className,
      )}
      {...props}
      {...press}
    />
  );
}

function TabsContent({ className, ...props }: TabsPrimitive.Panel.Props) {
  return (
    <TabsPrimitive.Panel
      data-slot="tabs-content"
      className={cn(
        "flex-1 text-sm outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring focus-visible:outline-solid",
        className,
      )}
      {...props}
    />
  );
}

export { Tabs, TabsList, TabsTrigger, TabsContent, tabsListVariants };
