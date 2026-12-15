/**
 * The shadcn Badge on Facet: a small tile with square corners rather than a
 * pill, on the narrowest `--bevel-xs` facets, so a 20px chip reads as a cut
 * tile instead of a framed sticker. Its label is in caps, like a Button's.
 * A badge that is a link presses back like a Button and, raised, has no
 * hover color; a touch holds it down from the finger landing to the click
 * (`data-pressing`, see `useHeldPress`), as a Button's is. `bevel` picks
 * another facet width.
 */
import * as React from "react";
import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "group/badge relative inline-flex h-5 w-fit shrink-0 items-center justify-center gap-1 overflow-hidden rounded-none px-2 py-0.5 text-[0.6875rem]/[normal] font-semibold tracking-[0.06em] whitespace-nowrap uppercase transition-[color,background-color,border-color,outline-color,box-shadow] duration-100 ease-out outline-none [--bevel:var(--bevel-xs)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring focus-visible:outline-solid has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 aria-invalid:outline-1 aria-invalid:outline-offset-1 aria-invalid:outline-destructive aria-invalid:outline-solid aria-invalid:[--bevel-ledge:var(--destructive)] aria-invalid:focus-visible:outline-2 aria-invalid:focus-visible:outline-offset-2 [&>svg]:pointer-events-none [&>svg]:size-3!",
  {
    variants: {
      variant: {
        default:
          "bevel bg-primary text-primary-foreground bevel-tile [--bevel-face:var(--primary)] [a]:active:bevel-pressed [a]:data-pressing:bevel-pressed",
        secondary:
          "bevel bg-secondary text-secondary-foreground [--bevel-face:var(--secondary)] [a]:active:bevel-pressed [a]:data-pressing:bevel-pressed",
        destructive:
          "bevel bg-destructive/8 text-destructive focus-visible:outline-destructive dark:bg-destructive/12 [a]:active:bevel-pressed [a]:data-pressing:bevel-pressed",
        outline:
          "bevel bg-card text-card-foreground [--bevel-face:var(--card)] [a]:active:bevel-pressed [a]:data-pressing:bevel-pressed",
        ghost: "hover:bg-accent/50",
        link: "text-foreground underline decoration-primary underline-offset-4 hover:decoration-2",
      },
    },
    defaultVariants: {
      variant: "default",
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

function Badge({
  className,
  variant = "default",
  render,
  bevel,
  onPointerDown,
  onClick,
  onDragStart,
  ...props
}: useRender.ComponentProps<"span"> &
  VariantProps<typeof badgeVariants> & {
    /** Facet width from the theme's scale, in place of the component's own. */
    bevel?: keyof typeof bevelWidths;
  }) {
  const press = usePress({ onPointerDown, onClick, onDragStart });
  return useRender({
    defaultTagName: "span",
    props: mergeProps<"span">(
      {
        className: cn(
          badgeVariants({ variant }),
          bevel && bevelWidths[bevel],
          className,
        ),
      },
      props,
      press,
    ),
    render,
    state: {
      slot: "badge",
      variant,
    },
  });
}

export { Badge, badgeVariants };
