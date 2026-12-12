"use client";

/**
 * The shadcn Popover on Facet: a popover tile raised on the theme's facets
 * (`--bevel-sm`; `bevel` picks another width),
 * with a drop shadow to lift it off the page, like Facet Select's list. It
 * grows from its trigger and drops the motion when reduced motion is asked
 * for. It is placed from its trigger at rest, though a Facet key stays
 * pressed, drawn smaller, while it is open (see `readAtRest`).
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

function PopoverTrigger({ ref, ...props }: PopoverPrimitive.Trigger.Props) {
  const atRestRef = useAtRestRef(ref);
  return (
    <PopoverPrimitive.Trigger
      ref={atRestRef}
      data-slot="popover-trigger"
      {...props}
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
