"use client";

import type { ComponentProps } from "react";
import type { Route } from "next";
import Link from "next/link";

import { useNavigationLatch } from "@/lib/use-navigation-latch";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/registry/facet/ui/button";

/** The pressed look of each variant, matching its `:active` state. */
const latchedClassName = {
  default:
    "data-latched:bevel-inset data-latched:translate-y-(--bevel) data-latched:bg-(--primary-active) data-latched:hover:bg-(--primary-active)",
  outline:
    "data-latched:bevel-inset data-latched:translate-y-(--bevel) data-latched:bg-muted data-latched:hover:bg-muted",
} as const;

/**
 * A Facet Button that navigates. A Link drawn as a Button rose as soon as it
 * was let go, then sat there until the next page arrived; this one stays
 * down from the click until the route changes (see `useNavigationLatch`),
 * so the new page is what lets it up. A link to a hash on the same page
 * scrolls at once and rises as a Button does.
 */
export function FacetLinkButton({
  href,
  variant = "default",
  className,
  onClick,
  ...props
}: Omit<ComponentProps<typeof Link>, "href"> & {
  href: Route;
  variant?: keyof typeof latchedClassName;
}) {
  const { latchedHref, latchOnClick } = useNavigationLatch();

  return (
    <Link
      {...props}
      href={href}
      data-latched={latchedHref === href ? "" : undefined}
      onClick={(event) => {
        onClick?.(event);
        latchOnClick(event, href);
      }}
      className={cn(
        buttonVariants({ variant }),
        latchedClassName[variant],
        className,
      )}
    />
  );
}
