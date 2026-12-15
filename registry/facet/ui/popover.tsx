"use client";

/**
 * The shadcn Popover on Facet: a popover tile raised on the theme's facets
 * (`--bevel-sm`; `bevel` picks another width),
 * with a drop shadow to lift it off the page, like Facet Select's list. It
 * grows from its trigger and drops the motion when reduced motion is asked
 * for. It is placed from its trigger at rest, though a Facet key stays
 * pressed, drawn smaller, while it is open (see `readAtRest`), and a touch
 * holds it down until the click that opens it (`useHeldPress`).
 * The description is set at 92% width, so a paragraph of Tektur reads easily.
 */
import * as React from "react";
import { Popover as PopoverPrimitive } from "@base-ui/react/popover";

import { cn } from "@/lib/utils";

function Popover({ ...props }: PopoverPrimitive.Root.Props) {
  return <PopoverPrimitive.Root data-slot="popover" {...props} />;
}

/**
 * Lets the popup read a pressed trigger at rest. A Facet key that opens
 * this popup stays pressed while it is open, drawn at `--bevel-press-scale`
 * about its centre, and Base UI places the popup from the box as drawn, so
 * it started inside the trigger's edge and hung under the smaller key. So
 * the trigger reports its box with its own `scale` undone about its centre,
 * and the press is still drawn as before; the override is removed when the
 * node unmounts.
 */
function readAtRest(node: Element) {
  const measure = Element.prototype.getBoundingClientRect;
  Object.defineProperty(node, "getBoundingClientRect", {
    configurable: true,
    value() {
      const rect = measure.call(node);
      const [x, y] = ownScale(node);
      if (x === 1 && y === 1) return rect;
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      return new DOMRect(
        cx - rect.width / x / 2,
        cy - rect.height / y / 2,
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
function useAtRestRef<T extends Element>(ref: React.Ref<T> | undefined) {
  return React.useCallback(
    (node: T | null) => {
      if (!node) return undefined;
      const release = readAtRest(node);
      const releaseRef = assignRef(ref, node);
      return () => {
        release();
        releaseRef();
      };
    },
    [ref],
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

// The trigger holds the press itself, so a Facet key it renders is held
// even when that key was made in a Server Component, where it has no state.
function PopoverTrigger({
  ref,
  onPointerDown,
  onClick,
  onDragStart,
  ...props
}: PopoverPrimitive.Trigger.Props) {
  const atRestRef = useAtRestRef(ref);
  const press = useHeldPress({ onPointerDown, onClick, onDragStart });
  return (
    <PopoverPrimitive.Trigger
      ref={atRestRef}
      data-slot="popover-trigger"
      {...props}
      {...press}
    />
  );
}

// The facet widths a `bevel` prop picks, from the theme's scale. It is
// applied after the component's own width, so it wins.
const bevelWidths = {
  none: "[--bevel:0px]",
  xs: "[--bevel:var(--bevel-xs)]",
  sm: "[--bevel:var(--bevel-sm)]",
  md: "[--bevel:var(--bevel-md)]",
  lg: "[--bevel:var(--bevel-lg)]",
} as const;

type PopoverContentProps = PopoverPrimitive.Popup.Props &
  Pick<
    PopoverPrimitive.Positioner.Props,
    | "align"
    | "alignOffset"
    | "collisionAvoidance"
    | "collisionPadding"
    | "positionMethod"
    | "side"
    | "sideOffset"
    | "sticky"
  > & {
    positionerClassName?: string;
    /** Facet width from the theme's scale, in place of the component's own. */
    bevel?: keyof typeof bevelWidths;
  };

function PopoverContent({
  className,
  align = "center",
  alignOffset = 0,
  collisionAvoidance,
  collisionPadding,
  positionerClassName,
  positionMethod,
  side = "bottom",
  sideOffset = 6,
  sticky,
  bevel,
  ...props
}: PopoverContentProps) {
  return (
    <PopoverPrimitive.Portal>
      <PopoverPrimitive.Positioner
        align={align}
        alignOffset={alignOffset}
        collisionAvoidance={collisionAvoidance}
        collisionPadding={collisionPadding}
        positionMethod={positionMethod}
        side={side}
        sideOffset={sideOffset}
        sticky={sticky}
        className={cn("isolate z-50", positionerClassName)}
      >
        <PopoverPrimitive.Popup
          data-slot="popover-content"
          className={cn(
            "bevel-popup relative z-50 flex w-72 origin-(--transform-origin) flex-col gap-2.5 rounded-none bg-popover p-3 text-sm text-popover-foreground shadow-md outline-hidden duration-100 ease-out [--bevel:var(--bevel-sm)] not-dark:[--bevel-panel-face:var(--popover)] data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=inline-end]:slide-in-from-left-2 data-[side=inline-start]:slide-in-from-right-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 motion-reduce:animate-none dark:shadow-lg",
            bevel && bevelWidths[bevel],
            className,
          )}
          {...props}
        />
      </PopoverPrimitive.Positioner>
    </PopoverPrimitive.Portal>
  );
}

function PopoverHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="popover-header"
      className={cn("flex flex-col gap-0.5 text-sm", className)}
      {...props}
    />
  );
}

function PopoverTitle({ className, ...props }: PopoverPrimitive.Title.Props) {
  return (
    <PopoverPrimitive.Title
      data-slot="popover-title"
      className={cn("font-medium", className)}
      {...props}
    />
  );
}

function PopoverDescription({
  className,
  ...props
}: PopoverPrimitive.Description.Props) {
  return (
    <PopoverPrimitive.Description
      data-slot="popover-description"
      className={cn(
        "leading-normal text-pretty text-muted-foreground font-stretch-[92%]",
        className,
      )}
      {...props}
    />
  );
}

export {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
};
