/**
 * The device viewports an item's preview can be framed at, widest first.
 * Server config (`lib/registry-display.ts`) names one as an item's opening
 * device; the client frame (`PreviewViewportFrame`) owns how each one looks.
 */
export const previewDeviceIds = ["desktop", "tablet", "mobile"] as const;

export type PreviewDeviceId = (typeof previewDeviceIds)[number];

export function isPreviewDeviceId(value: string): value is PreviewDeviceId {
  return (previewDeviceIds as readonly string[]).includes(value);
}
