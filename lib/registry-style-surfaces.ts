import type { RegistryStyle } from "@/lib/registry-style";

/**
 * The site chrome an item page draws around a demo, per style, so a style's
 * pages are cut from the same material as its components. Keyed by style, so
 * a new style fails to typecheck until it says how its pages look.
 */
export type RegistryStyleSurfaces = {
  /** The page column. */
  page: string;
  /** The card holding the preview and its source. */
  frame: string;
  /** The preview's own canvas inside the card. */
  stage: string;
  /** The bar above the preview that switches implementations. */
  toolbar: string;
  /** The source panel under the preview. */
  code: string;
};

export const registryStyleSurfaces = {
  base: {
    page: "max-w-5xl lg:px-10",
    frame: "rounded-xl border bg-background",
    stage: "",
    toolbar: "border-b bg-muted/30",
    code: "border-t bg-muted/30",
  },
  facet: {
    page: "max-w-6xl",
    frame: "bevel relative bg-card",
    stage: "bevel-inset m-2 bg-muted sm:m-3",
    toolbar: "shadow-[inset_0_-1px_0_var(--border)]",
    code: "bg-card shadow-[inset_0_1px_0_var(--bevel-bottom),inset_0_2px_0_var(--bevel-top)]",
  },
} as const satisfies Record<RegistryStyle, RegistryStyleSurfaces>;
