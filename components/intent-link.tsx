"use client";

import { useState, type ComponentProps } from "react";
import Link from "next/link";

/**
 * Keep static routes out of Next's viewport prefetch queue until the reader
 * points at the link (including touch) or focuses it. Let Next schedule and
 * cache the prefetch from there. Track the href so a replacement link
 * does not inherit the previous destination’s prefetch.
 */
export function IntentLink({
  href,
  onPointerEnter,
  onFocus,
  ...props
}: Omit<ComponentProps<typeof Link>, "prefetch" | "href"> & { href: string }) {
  const [intentHref, setIntentHref] = useState<string | null>(null);

  return (
    <Link
      {...props}
      href={href}
      prefetch={intentHref === href ? null : false}
      onPointerEnter={(event) => {
        setIntentHref(href);
        onPointerEnter?.(event);
      }}
      onFocus={(event) => {
        setIntentHref(href);
        onFocus?.(event);
      }}
    />
  );
}
