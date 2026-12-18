"use client";

import type { ComponentProps } from "react";
import Link from "next/link";

import { preloadRegistryPreview } from "@/components/registry-preview";

type DemoPreloadLinkProps = Omit<
  ComponentProps<typeof Link>,
  "onPointerEnter" | "onFocus"
> & {
  /** The registry name of the item the link opens. */
  name: string;
};

/**
 * A link to a base item's page. Next prefetches the page as the link comes
 * into view, but not its demo, which loads with the page's render; so on the
 * reader's intent (a pointer over it, which a touch also sets off, or focus)
 * the link starts loading the demo too, and the click does not wait on it.
 * Only on intent: a list in view would otherwise fetch every demo it names,
 * mermaid's among them.
 */
export function DemoPreloadLink({ name, ...props }: DemoPreloadLinkProps) {
  const preload = () => preloadRegistryPreview(name);

  return <Link {...props} onPointerEnter={preload} onFocus={preload} />;
}
