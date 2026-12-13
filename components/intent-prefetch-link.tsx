"use client";

import type { ComponentProps } from "react";
import Link from "next/link";

import { useIntentPrefetch } from "@/lib/use-intent-prefetch";

/**
 * A `<Link>` that prefetches its page on hover, focus or touch rather than
 * when it scrolls into view, for a list that shows a whole section at once
 * (see `useIntentPrefetch`).
 */
export function IntentPrefetchLink({
  href,
  onMouseEnter,
  onFocus,
  onTouchStart,
  ...props
}: Omit<ComponentProps<typeof Link>, "href" | "prefetch"> & { href: string }) {
  const intent = useIntentPrefetch()(href);

  return (
    <Link
      {...props}
      href={href}
      prefetch={intent.prefetch}
      onMouseEnter={(event) => {
        onMouseEnter?.(event);
        intent.onMouseEnter();
      }}
      onFocus={(event) => {
        onFocus?.(event);
        intent.onFocus();
      }}
      onTouchStart={(event) => {
        onTouchStart?.(event);
        intent.onTouchStart();
      }}
    />
  );
}
