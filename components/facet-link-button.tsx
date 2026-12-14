"use client";

import type { ComponentProps } from "react";
import type { Route } from "next";
import Link from "next/link";

import { cn } from "@/lib/utils";
import { buttonVariants, useHeldPress } from "@/registry/facet/ui/button";

/**
 * A Facet Button that navigates, and presses like one: it goes back into
 * the page while the pointer is down and eases back out on release, whether or not the next page
 * has arrived. It is deliberately not held down until the route changes; a
 * slow page would leave it stuck down after the finger had lifted, which
 * reads as a jammed control rather than as progress.
 *
 * It is a link, not a Button rendering one, since Base UI's Button would
 * give the link a button's role. Its press is held from the first touch to
 * the click by the same `useHeldPress` every Facet key uses (it draws
 * `data-pressing`, which the Button's variants already style), so on a
 * phone it goes down once and comes up once instead of bobbing with
 * Safari's `:active`.
 */
export function FacetLinkButton({
  href,
  variant = "default",
  size = "default",
  className,
  onClick,
  onPointerDown,
  onDragStart,
  ...props
}: Omit<ComponentProps<typeof Link>, "href"> & {
  href: Route;
  variant?: "default" | "outline";
  size?: "default" | "lg";
}) {
  const press = useHeldPress({ onPointerDown, onClick, onDragStart });

  return (
    <Link
      {...props}
      {...press}
      href={href}
      className={cn(buttonVariants({ variant, size }), className)}
    />
  );
}
