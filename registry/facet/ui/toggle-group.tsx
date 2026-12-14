"use client";

/**
 * The shadcn Toggle Group on Facet, built from Facet Toggles, so each item
 * is a keycap in a socket that eases down while held and, once on, stays
 * down, its legend lit crimson. With `spacing={0}` an outline group reads
 * as a row of keys in one long socket: the group is the well (`--bevel-xs`)
 * and its items drop their own, so each key stands 4px from the next and
 * from the rim, as far as two sockets side by side would set them. The
 * keys cast no shadow into it, so it stays as it is whichever key is down,
 * and like a Toggle's socket it draws no lit lip (`--bevel-well-lip: 0px`),
 * so its wall is as wide under the keys as over them.
 * A flat
 * (default) group joins its items flush. `bevel` on the group sets the
 * tray's facet width; each item takes `bevel`, `ledge` and `pressScale` as
 * a Toggle does.
 *
 * A group that picks one item latches like a row of interlocked keys: the
 * pointer going down on an item starts it down and brings the one that was
 * down back up in the same moment, its legend going dark as it comes up,
 * so two items never sit down or lit together. Letting go elsewhere
 * cancels, and the popped item goes back.
 */
import * as React from "react";
import { Toggle as TogglePrimitive } from "@base-ui/react/toggle";
import { ToggleGroup as ToggleGroupPrimitive } from "@base-ui/react/toggle-group";
import { type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

import { toggleKeyVariants, toggleVariants, useHeldPress } from "./toggle";

const ToggleGroupContext = React.createContext<
  VariantProps<typeof toggleVariants> & {
    spacing?: number;
    orientation?: "horizontal" | "vertical";
  }
>({
  size: "default",
  variant: "default",
  spacing: 2,
  orientation: "horizontal",
});

const ITEM = "[data-slot=toggle-group-item]";

/**
 * How long a press released over an item waits for its click before the
 * items it popped settle anyway, in case the browser never sends one.
 */
const clickGraceMs = 1000;

/**
 * Pops the pressed items of a one-pick group up while the pointer holds
 * another one down, by marking them `data-releasing`. The mark clears a
 * frame after the click that commits, once the group has moved its value.
 * A touch is clicked well after its pointerup (Safari sends the mouse
 * events and the click later), so clearing at the pointerup let a popped
 * key drop back down before it rose for good. A release off the item, a
 * cancelled press or a click that never comes clears it without one.
 */
function useInterlock(enabled: boolean) {
  const stopRef = React.useRef<(() => void) | null>(null);

  React.useEffect(
    () => () => {
      stopRef.current?.();
    },
    [],
  );

  return React.useCallback(
    (event: React.PointerEvent<HTMLDivElement>) => {
      if (!enabled || event.button !== 0) return;
      const group = event.currentTarget;
      const target = event.target as Element;
      const item = target.closest<HTMLElement>(ITEM);
      if (
        !item ||
        item.parentElement !== group ||
        item.hasAttribute("data-pressed") ||
        item.hasAttribute("data-disabled")
      ) {
        return;
      }

      stopRef.current?.();
      const popped = Array.from(
        group.querySelectorAll<HTMLElement>(`:scope > ${ITEM}[data-pressed]`),
      );
      if (popped.length === 0) return;
      popped.forEach((node) => node.setAttribute("data-releasing", ""));

      const { pointerId } = event;
      let frame = 0;
      let timer: number | undefined;
      const clear = () => {
        popped.forEach((node) => node.removeAttribute("data-releasing"));
      };
      const unlisten = () => {
        window.removeEventListener("pointerup", lift, true);
        window.removeEventListener("pointercancel", cancel, true);
        window.removeEventListener("click", commit, true);
        window.clearTimeout(timer);
      };
      // Clears a frame on, once the group has moved its value or kept it.
      const settle = () => {
        unlisten();
        frame = requestAnimationFrame(() => {
          clear();
          stopRef.current = null;
        });
      };
      const lift = (up: PointerEvent) => {
        if (up.pointerId !== pointerId) return;
        window.removeEventListener("pointerup", lift, true);
        const { left, right, top, bottom } = item.getBoundingClientRect();
        const over =
          up.clientX >= left &&
          up.clientX <= right &&
          up.clientY >= top &&
          up.clientY <= bottom;
        if (over) timer = window.setTimeout(settle, clickGraceMs);
        else settle();
      };
      const cancel = (cancelled: PointerEvent) => {
        if (cancelled.pointerId === pointerId) settle();
      };
      const commit = () => settle();
      window.addEventListener("pointerup", lift, true);
      window.addEventListener("pointercancel", cancel, true);
      window.addEventListener("click", commit, true);
      stopRef.current = () => {
        unlisten();
        cancelAnimationFrame(frame);
        clear();
        stopRef.current = null;
      };
    },
    [enabled],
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

function ToggleGroup({
  className,
  variant,
  size,
  spacing = 2,
  orientation = "horizontal",
  multiple,
  onPointerDown,
  bevel,
  children,
  ...props
}: ToggleGroupPrimitive.Props &
  VariantProps<typeof toggleVariants> & {
    spacing?: number;
    orientation?: "horizontal" | "vertical";
    /** Facet width from the theme's scale, in place of the component's own. */
    bevel?: keyof typeof bevelWidths;
  }) {
  const interlock = useInterlock(!multiple);

  return (
    <ToggleGroupPrimitive
      data-slot="toggle-group"
      orientation={orientation}
      multiple={multiple}
      data-variant={variant}
      data-size={size}
      data-spacing={spacing}
      data-horizontal={orientation === "horizontal" ? "" : undefined}
      data-vertical={orientation === "vertical" ? "" : undefined}
      style={{ "--gap": spacing } as React.CSSProperties}
      className={cn(
        "group/toggle-group relative flex w-fit flex-row items-center gap-[--spacing(var(--gap))] rounded-none data-vertical:flex-col data-vertical:items-stretch",
        spacing === 0 &&
          variant === "outline" &&
          "bevel-inset gap-0 bg-muted p-0.5 [--bevel-crease:transparent] [--bevel-far:transparent] [--bevel-near:transparent] [--bevel-well-lip:0px] [--bevel:var(--bevel-xs)]",
        bevel && bevelWidths[bevel],
        className,
      )}
      onPointerDown={(event) => {
        onPointerDown?.(event);
        interlock(event);
      }}
      {...props}
    >
      <ToggleGroupContext.Provider
        value={{ variant, size, spacing, orientation }}
      >
        {children}
      </ToggleGroupContext.Provider>
    </ToggleGroupPrimitive>
  );
}

function ToggleGroupItem({
  className,
  children,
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
}: TogglePrimitive.Props &
  VariantProps<typeof toggleVariants> & {
    /** Facet width from the theme's scale, in place of the size's own. */
    bevel?: keyof typeof bevelWidths;
    /** Height of the side the tile stands on, in px or any CSS length. */
    ledge?: number | string;
    /** Scale a press takes the tile to; 1 keeps it in place. */
    pressScale?: number;
  }) {
  const context = React.useContext(ToggleGroupContext);
  const press = useHeldPress({ onPointerDown, onClick, onDragStart });
  const resolvedVariant = context.variant || variant;
  // Outline items stay raised keys even when joined (the group sets them in
  // a tray); flat joined items sit flush and only fill when pressed.
  const flush = context.spacing === 0 && resolvedVariant !== "outline";
  const variantKey = flush ? "default" : resolvedVariant;
  const keyed = variantKey === "outline";
  // In a joined tray the group is the socket, so an item keeps only its
  // collar's 2px, empty, to space its key.
  const trayed = keyed && context.spacing === 0;
  const resolvedSize = context.size || size;

  return (
    <TogglePrimitive
      data-slot="toggle-group-item"
      data-variant={resolvedVariant}
      data-size={context.size || size}
      data-spacing={context.spacing}
      className={cn(
        "shrink-0 focus:z-10 focus-visible:z-10",
        toggleVariants({
          variant: variantKey,
          size: resolvedSize,
        }),
        trayed && "bg-transparent before:hidden",
        // Popped by a press on a sibling: look released while still on. A
        // flat item drops its fill here; an outline key comes up below.
        !keyed && "data-pressed:data-releasing:bg-transparent",
        flush && "px-2",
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
            toggleKeyVariants({ size: resolvedSize }),
            // An outline key holds down only while not releasing, so it
            // comes up by itself, standing as tall as its neighbours.
            "group-data-pressed/toggle:group-data-releasing/toggle:group-not-active/toggle:group-not-data-pressing/toggle:bevel-up",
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

export { ToggleGroup, ToggleGroupItem };
