"use client";

import { useEffect, useRef, useState, type ComponentProps } from "react";
import type { Route } from "next";
import Link from "next/link";

import { cn } from "@/lib/utils";
import { buttonVariants } from "@/registry/facet/ui/button";

/**
 * The pressed look of each variant, matching its `:active` state, down to the
 * zero duration, so `:active` coming and going underneath changes nothing.
 */
const pressedClassName = {
  default:
    "data-pressed:bevel-inset data-pressed:translate-y-(--bevel-depth) data-pressed:bg-(--primary-active) data-pressed:duration-0 data-pressed:hover:bg-(--primary-active)",
  outline:
    "data-pressed:bevel-inset data-pressed:translate-y-(--bevel-depth) data-pressed:bg-muted data-pressed:duration-0 data-pressed:hover:bg-muted",
} as const;

/**
 * How long a press released over the link waits for its click before letting
 * go anyway, in case the browser never sends one.
 */
const clickGraceMs = 1000;

/**
 * A Facet Button that navigates, and presses like one: it sinks while the
 * pointer is down and eases back up on release, whether or not the next page
 * has arrived. It is deliberately not held down until the route changes; a
 * slow page would leave it stuck down after the finger had lifted, which
 * reads as a jammed control rather than as progress.
 *
 * The press is held from `pointerdown` to the click rather than left to
 * `:active`. On a phone, Safari drops `:active` when the finger lifts, sets
 * it again for the mouse events it sends after the touch, drops it once
 * more, and only then sends the click, so a tile drawn from `:active` bobbed
 * up and down twice before rising. Holding from the first touch to the click
 * makes that one press and one release.
 */
export function FacetLinkButton({
  href,
  variant = "default",
  className,
  onClick,
  onPointerDown,
  onPointerUp,
  onPointerCancel,
  onDragStart,
  ...props
}: Omit<ComponentProps<typeof Link>, "href"> & {
  href: Route;
  variant?: keyof typeof pressedClassName;
}) {
  const [pressed, setPressed] = useState(false);
  const graceTimer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(graceTimer.current), []);

  function hold(next: boolean) {
    window.clearTimeout(graceTimer.current);
    setPressed(next);
  }

  return (
    <Link
      {...props}
      href={href}
      data-pressed={pressed ? "" : undefined}
      onPointerDown={(event) => {
        onPointerDown?.(event);
        if (!event.defaultPrevented && event.isPrimary && event.button === 0) {
          hold(true);
        }
      }}
      onPointerUp={(event) => {
        onPointerUp?.(event);
        const { left, right, top, bottom } =
          event.currentTarget.getBoundingClientRect();
        const over =
          event.clientX >= left &&
          event.clientX <= right &&
          event.clientY >= top &&
          event.clientY <= bottom;

        if (!over) {
          hold(false);
        } else if (pressed) {
          // A click follows; the grace timer lets go if it never arrives.
          window.clearTimeout(graceTimer.current);
          graceTimer.current = window.setTimeout(
            () => setPressed(false),
            clickGraceMs,
          );
        }
      }}
      onPointerCancel={(event) => {
        onPointerCancel?.(event);
        hold(false);
      }}
      onDragStart={(event) => {
        onDragStart?.(event);
        hold(false);
      }}
      onClick={(event) => {
        onClick?.(event);
        // The click ends the press; the tile rises as a Button does, and the
        // navigation carries on without it.
        hold(false);
      }}
      className={cn(
        buttonVariants({ variant }),
        pressedClassName[variant],
        className,
      )}
    />
  );
}
