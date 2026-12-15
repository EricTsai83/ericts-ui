"use client";

/**
 * The shadcn Select on Facet: the trigger is a card-faced keycap that stays
 * pressed down while its list is open, like a pressed Button,
 * and the list is a popover tile raised on the theme's facets
 * (`--bevel-sm`), with a drop shadow to lift it off. The trigger's facets
 * are one step thinner than a Button its height, as outline's are, and it
 * has no hover color; `bevel`, `ledge` and `pressScale` change one trigger,
 * and `bevel` one list. The list always eases in: when it opens over the trigger (Base
 * UI's `alignItemWithTrigger`, `data-side="none"`) it only fades, so the
 * measured overlap never moves; placed beside the trigger it also grows from
 * it. The list is placed and sized from the trigger at rest, never from
 * the smaller key the press draws: it starts on the trigger's own edge and
 * is as wide (`--anchor-width`), and opened over the trigger the chosen
 * option lies exactly on the value (see `readAtRest`). The highlighted
 * option takes the accent; the chosen one carries a
 * check in the text color, so it holds contrast on any row. A group label is
 * set in the theme's mono, in spaced caps, like a Dropdown Menu's.
 */
import * as React from "react";
import { Select as SelectPrimitive } from "@base-ui/react/select";
import { CheckIcon, ChevronDownIcon, ChevronUpIcon } from "lucide-react";

import { cn } from "@/lib/utils";

const Select = SelectPrimitive.Root;

/**
 * Lets the popup read a pressed trigger at rest. A press draws the key at
 * `--bevel-press-scale` about its centre, and Base UI places the list from
 * the box as drawn: dropped below, the list started inside the trigger's
 * edge and ran short of it; opened over it, Base UI read the trigger's own
 * scale as a page zoom and set the list well off to the side. So the
 * trigger, and the value inside it, report their box with the trigger's
 * `scale` undone about its centre, and the press is still drawn as before.
 * `host` names the element whose scale is undone; the override is removed
 * when the node unmounts.
 */
function readAtRest(node: Element, host: (node: Element) => Element | null) {
  const measure = Element.prototype.getBoundingClientRect;
  Object.defineProperty(node, "getBoundingClientRect", {
    configurable: true,
    value() {
      const rect = measure.call(node);
      const key = host(node);
      if (!key) return rect;
      const [x, y] = ownScale(key);
      if (x === 1 && y === 1) return rect;
      const box = key === node ? rect : measure.call(key);
      const cx = box.left + box.width / 2;
      const cy = box.top + box.height / 2;
      return new DOMRect(
        cx + (rect.left - cx) / x,
        cy + (rect.top - cy) / y,
        rect.width / x,
        rect.height / y,
      );
    },
  });
  return () => {
    Reflect.deleteProperty(node, "getBoundingClientRect");
  };
}

// An element's own `scale`, as [x, y]; 1 when it has none.
function ownScale(element: Element): [number, number] {
  const value = getComputedStyle(element).scale;
  if (!value || value === "none") return [1, 1];
  const [x, y = x] = value.split(" ").map(Number.parseFloat);
  return [x || 1, y || 1];
}

const selfHost = (node: Element) => node;
const triggerHost = (node: Element) =>
  node.closest("[data-slot=select-trigger]");

// Hands `node` to a caller's ref, returning what undoes it.
function assignRef<T>(ref: React.Ref<T> | undefined, node: T) {
  if (typeof ref === "function") {
    const cleanup = ref(node);
    return typeof cleanup === "function" ? cleanup : () => void ref(null);
  }
  if (ref) {
    ref.current = node;
    return () => {
      ref.current = null;
    };
  }
  return () => {};
}

// A callback ref that reads `node` at rest and hands it to the caller's
// `ref` too, so `ref` still points at the DOM node.
function useAtRestRef<T extends Element>(
  ref: React.Ref<T> | undefined,
  host: (node: Element) => Element | null,
) {
  return React.useCallback(
    (node: T | null) => {
      if (!node) return undefined;
      const release = readAtRest(node, host);
      const releaseRef = assignRef(ref, node);
      return () => {
        release();
        releaseRef();
      };
    },
    [ref, host],
  );
}

function SelectGroup({ className, ...props }: SelectPrimitive.Group.Props) {
  return (
    <SelectPrimitive.Group
      data-slot="select-group"
      className={cn("scroll-my-1 p-1", className)}
      {...props}
    />
  );
}

function SelectValue({
  className,
  ref,
  ...props
}: SelectPrimitive.Value.Props) {
  const atRestRef = useAtRestRef(ref, triggerHost);
  return (
    <SelectPrimitive.Value
      ref={atRestRef}
      data-slot="select-value"
      className={cn("flex flex-1 text-left", className)}
      {...props}
    />
  );
}

/**
 * A raised card-faced keycap that goes down as the pointer does, like a
 * Button, and stays pressed while the list is open,
 * smaller and without its shadow, its colors kept, its chevron turned up
 * (at once under reduced motion). Disabled, it is a key
 * with the power off like a disabled Facet Button (the theme's
 * `bevel-disabled`): its shape kept, its shadow gone, its face dulled, and
 * its chevron takes the value's 40% ink, so the whole key powers off.
 * A touch holds it down from the finger landing to the click
 * (`data-pressing`, see `useHeldPress`): the list opens only after the
 * finger lifts, and the key would otherwise stand up until it did.
 */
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

function SelectTrigger({
  className,
  size = "default",
  bevel,
  ledge,
  pressScale,
  style,
  ref,
  children,
  onPointerDown,
  onClick,
  onDragStart,
  ...props
}: SelectPrimitive.Trigger.Props & {
  size?: "sm" | "default";
  /** Facet width from the theme's scale, in place of the size's own. */
  bevel?: keyof typeof bevelWidths;
  /** Height of the side the tile stands on, in px or any CSS length. */
  ledge?: number | string;
  /** Scale a press takes the tile to; 1 keeps it in place. */
  pressScale?: number;
}) {
  const atRestRef = useAtRestRef(ref, selfHost);
  const press = useHeldPress({ onPointerDown, onClick, onDragStart });
  return (
    <SelectPrimitive.Trigger
      ref={atRestRef}
      data-slot="select-trigger"
      data-size={size}
      className={cn(
        "bevel relative flex w-fit items-center justify-between gap-1.5 rounded-none bg-card py-2 pr-2 pl-2.5 text-sm whitespace-nowrap text-card-foreground transition-[color,background-color,border-color,outline-color,box-shadow] duration-100 ease-out outline-none select-none [--bevel-face:var(--card)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring focus-visible:outline-solid active:bevel-pressed aria-invalid:outline-2 aria-invalid:outline-offset-1 aria-invalid:outline-destructive aria-invalid:outline-solid aria-invalid:[--bevel-ledge:var(--destructive)] aria-invalid:focus-visible:outline-offset-2 aria-invalid:focus-visible:outline-ring data-disabled:pointer-events-none data-disabled:bevel-disabled data-placeholder:text-muted-foreground data-popup-open:bevel-pressed data-pressing:bevel-pressed data-[size=default]:h-8 data-[size=sm]:h-7 data-disabled:*:data-[slot=select-icon]:text-current data-popup-open:*:data-[slot=select-icon]:rotate-180 *:data-[slot=select-value]:line-clamp-1 *:data-[slot=select-value]:flex *:data-[slot=select-value]:items-center *:data-[slot=select-value]:gap-1.5 motion-reduce:transition-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        size === "sm"
          ? "[--bevel:var(--bevel-xs)]"
          : "[--bevel:var(--bevel-sm)]",
        bevel && bevelWidths[bevel],
        className,
      )}
      style={withPress(style, ledge, pressScale)}
      {...props}
      {...press}
    >
      {children}
      <SelectPrimitive.Icon
        render={
          <ChevronDownIcon
            data-slot="select-icon"
            aria-hidden="true"
            className="pointer-events-none size-4 text-muted-foreground transition-transform duration-150 ease-out motion-reduce:transition-none"
          />
        }
      />
    </SelectPrimitive.Trigger>
  );
}

function SelectContent({
  className,
  children,
  side = "bottom",
  sideOffset = 4,
  align = "center",
  alignOffset = 0,
  alignItemWithTrigger = true,
  bevel,
  ...props
}: SelectPrimitive.Popup.Props &
  Pick<
    SelectPrimitive.Positioner.Props,
    "align" | "alignOffset" | "side" | "sideOffset" | "alignItemWithTrigger"
  > & {
    /** Facet width from the theme's scale, in place of the component's own. */
    bevel?: keyof typeof bevelWidths;
  }) {
  return (
    <SelectPrimitive.Portal>
      <SelectPrimitive.Positioner
        side={side}
        sideOffset={sideOffset}
        align={align}
        alignOffset={alignOffset}
        alignItemWithTrigger={alignItemWithTrigger}
        className="isolate z-50"
      >
        <SelectPrimitive.Popup
          data-slot="select-content"
          className={cn(
            "bevel-popup relative isolate z-50 max-h-(--available-height) w-(--anchor-width) min-w-36 origin-(--transform-origin) overflow-x-hidden overflow-y-auto rounded-none bg-popover text-popover-foreground shadow-md duration-100 ease-out [--bevel:var(--bevel-sm)] not-dark:[--bevel-panel-face:var(--popover)] data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=inline-end]:slide-in-from-left-2 data-[side=inline-start]:slide-in-from-right-2 data-[side=left]:slide-in-from-right-2 data-[side=none]:zoom-in-100 data-[side=none]:zoom-out-100 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 motion-reduce:animate-none dark:shadow-lg",
            bevel && bevelWidths[bevel],
            className,
          )}
          {...props}
        >
          <SelectScrollUpButton />
          <SelectPrimitive.List>{children}</SelectPrimitive.List>
          <SelectScrollDownButton />
        </SelectPrimitive.Popup>
      </SelectPrimitive.Positioner>
    </SelectPrimitive.Portal>
  );
}

function SelectLabel({
  className,
  ...props
}: SelectPrimitive.GroupLabel.Props) {
  return (
    <SelectPrimitive.GroupLabel
      data-slot="select-label"
      className={cn(
        "px-1.5 py-1 font-mono text-xs tracking-[0.06em] text-muted-foreground uppercase",
        className,
      )}
      {...props}
    />
  );
}

function SelectItem({
  className,
  children,
  ...props
}: SelectPrimitive.Item.Props) {
  return (
    <SelectPrimitive.Item
      data-slot="select-item"
      className={cn(
        "relative flex w-full cursor-default items-center gap-1.5 rounded-none py-1.5 pr-8 pl-1.5 text-sm outline-hidden select-none focus:bg-accent focus:text-accent-foreground data-disabled:pointer-events-none data-disabled:text-foreground/40 data-disabled:**:text-foreground/40 data-highlighted:bg-accent data-highlighted:text-accent-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 *:[span]:last:flex *:[span]:last:items-center *:[span]:last:gap-2",
        className,
      )}
      {...props}
    >
      <SelectPrimitive.ItemText className="flex flex-1 shrink-0 gap-2 whitespace-nowrap">
        {children}
      </SelectPrimitive.ItemText>
      <SelectPrimitive.ItemIndicator
        render={
          <span className="pointer-events-none absolute right-2 flex size-4 items-center justify-center text-current" />
        }
      >
        <CheckIcon aria-hidden="true" strokeWidth={2.5} />
      </SelectPrimitive.ItemIndicator>
    </SelectPrimitive.Item>
  );
}

function SelectSeparator({
  className,
  ...props
}: SelectPrimitive.Separator.Props) {
  return (
    <SelectPrimitive.Separator
      data-slot="select-separator"
      className={cn(
        "pointer-events-none mx-[calc(var(--bevel,0px)+0.125rem)] my-1 h-0.5 bevel-groove [--bevel-groove-lip:60%]",
        className,
      )}
      {...props}
    />
  );
}

function SelectScrollUpButton({
  className,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.ScrollUpArrow>) {
  return (
    <SelectPrimitive.ScrollUpArrow
      data-slot="select-scroll-up-button"
      className={cn(
        "top-0 z-10 flex w-full cursor-default items-center justify-center bg-popover py-1 [&_svg:not([class*='size-'])]:size-4",
        className,
      )}
      {...props}
    >
      <ChevronUpIcon aria-hidden="true" />
    </SelectPrimitive.ScrollUpArrow>
  );
}

function SelectScrollDownButton({
  className,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.ScrollDownArrow>) {
  return (
    <SelectPrimitive.ScrollDownArrow
      data-slot="select-scroll-down-button"
      className={cn(
        "bottom-0 z-10 flex w-full cursor-default items-center justify-center bg-popover py-1 [&_svg:not([class*='size-'])]:size-4",
        className,
      )}
      {...props}
    >
      <ChevronDownIcon aria-hidden="true" />
    </SelectPrimitive.ScrollDownArrow>
  );
}

export {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectScrollDownButton,
  SelectScrollUpButton,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
};
