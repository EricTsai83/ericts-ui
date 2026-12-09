"use client";

/**
 * The shadcn Toggle Group on Facet, built from Facet Toggles, so each item
 * is a tile that sinks when pressed. With `spacing={0}` an outline group
 * reads as a row of keys: each item stays a raised key, set a narrow seam
 * apart in a tray sunk into the page, so the row holds together while every
 * key keeps its own height. A flat (default) group joins its items flush.
 *
 * A group that picks one item latches like a row of interlocked keys: the
 * pointer going down on an item sinks it and pops the pressed one up in the
 * same frame, so two items never sit down together. Letting go elsewhere
 * cancels, and the popped item drops back.
 */
import * as React from "react";
import { Toggle as TogglePrimitive } from "@base-ui/react/toggle";
import { ToggleGroup as ToggleGroupPrimitive } from "@base-ui/react/toggle-group";
import { type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

import { toggleVariants } from "./toggle";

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
 * Pops the pressed items of a one-pick group up while the pointer holds
 * another one down, by marking them `data-releasing`. The click that
 * commits lands after pointerup, so the mark clears a frame later, once
 * the group has moved its value (or kept it, when the press was cancelled).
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

      let frame = 0;
      const clear = () => {
        popped.forEach((node) => node.removeAttribute("data-releasing"));
      };
      const release = () => {
        window.removeEventListener("pointerup", release);
        window.removeEventListener("pointercancel", release);
        frame = requestAnimationFrame(() => {
          clear();
          stopRef.current = null;
        });
      };
      window.addEventListener("pointerup", release);
      window.addEventListener("pointercancel", release);
      stopRef.current = () => {
        window.removeEventListener("pointerup", release);
        window.removeEventListener("pointercancel", release);
        cancelAnimationFrame(frame);
        clear();
        stopRef.current = null;
      };
    },
    [enabled],
  );
}

function ToggleGroup({
  className,
  variant,
  size,
  spacing = 2,
  orientation = "horizontal",
  multiple,
  onPointerDown,
  children,
  ...props
}: ToggleGroupPrimitive.Props &
  VariantProps<typeof toggleVariants> & {
    spacing?: number;
    orientation?: "horizontal" | "vertical";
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
          "bevel-inset gap-1 bg-muted p-1 data-[size=sm]:gap-[3px] data-[size=sm]:p-[3px] data-[size=sm]:[--bevel:var(--bevel-sm)]",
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
  ...props
}: TogglePrimitive.Props & VariantProps<typeof toggleVariants>) {
  const context = React.useContext(ToggleGroupContext);
  const resolvedVariant = context.variant || variant;
  // Outline items stay raised keys even when joined (the group sets them in
  // a tray); flat joined items sit flush and only sink when pressed.
  const flush = context.spacing === 0 && resolvedVariant !== "outline";
  const variantKey = flush ? "default" : resolvedVariant;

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
          size: context.size || size,
        }),
        // Popped by a press on a sibling: look released while still pressed.
        // The doubled attribute outranks the pressed styles it undoes.
        variantKey === "outline"
          ? "data-pressed:data-releasing:bevel data-pressed:data-releasing:translate-y-0 data-pressed:data-releasing:after:opacity-0"
          : "data-pressed:data-releasing:before:border-transparent data-pressed:data-releasing:before:[box-shadow:none] data-pressed:data-releasing:after:opacity-0",
        flush && "px-2",
        className,
      )}
      {...props}
    >
      {children}
    </TogglePrimitive>
  );
}

export { ToggleGroup, ToggleGroupItem };
