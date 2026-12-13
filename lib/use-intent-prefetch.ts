"use client";

import { useRouter } from "next/navigation";

import { getRegistryPrefetchHref } from "@/lib/registry-browse-order";

/**
 * Props that prefetch a link's route when the reader shows they may follow
 * it (pointer over it, keyboard focus, a touch) rather than when it scrolls
 * into view.
 *
 * Next prefetches a static route in full the moment its `<Link>` enters the
 * viewport. A list that shows a whole section at once, such as the Facet
 * sidebar or a category's index, would fetch every page it names on every
 * load: about 500KB over the wire on a Facet component page, for pages the
 * reader mostly never opens. `prefetch={false}` turns that off, and with it
 * Next's own prefetch on hover, so these handlers put the hover one back.
 * The pointer usually rests on a link for a few hundred milliseconds before
 * the click, so the page is still on hand when it is chosen. The fullscreen
 * tour (`RegistryDemoShell`) prefetches its menu the same way.
 */
export function useIntentPrefetch() {
  const router = useRouter();

  return (href: string) => {
    const prefetch = () => {
      try {
        router.prefetch(getRegistryPrefetchHref(href));
      } catch {
        // Prefetch is opportunistic; navigation still works without it.
      }
    };

    return {
      prefetch: false,
      onMouseEnter: prefetch,
      onFocus: prefetch,
      onTouchStart: prefetch,
    } as const;
  };
}
