"use client";

import type { ComponentProps } from "react";

import { IntentLink } from "@/components/intent-link";
import { preloadRegistryPreview } from "@/components/registry-preview";

type DemoPreloadLinkProps = Omit<
  ComponentProps<typeof IntentLink>,
  "onPointerEnter" | "onFocus"
> & {
  /** The registry name of the item the link opens. */
  name: string;
};

/** The page prefetch alone does not load the demo's lazy chunk. */
export function DemoPreloadLink({ name, ...props }: DemoPreloadLinkProps) {
  const preload = () => preloadRegistryPreview(name);

  return <IntentLink {...props} onPointerEnter={preload} onFocus={preload} />;
}
