/**
 * The preview variants the fullscreen route (`/view/<style>/<name>/<variant>`)
 * prerenders. `next.config.ts` rewrites `?variant=<v>` onto the same list, so
 * a shared query URL lands on a prerendered page; keep this module free of
 * imports so the config can read it.
 */
export const fullscreenPreviewVariants = [
  "motion",
  "css-only",
  "usage",
] as const;

export type FullscreenPreviewVariant =
  (typeof fullscreenPreviewVariants)[number];

export function isFullscreenPreviewVariant(
  value: string,
): value is FullscreenPreviewVariant {
  return (fullscreenPreviewVariants as readonly string[]).includes(value);
}
