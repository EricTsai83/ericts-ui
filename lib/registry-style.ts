/**
 * A style is a separate design language with its own components and its own
 * section of the site. Every item belongs to exactly one, and it is never
 * declared: the item's source directory, `registry/<style>/`, already says
 * which, so that is where it is read from. A theme item ships no files, only
 * tokens and CSS, so it is read from its name's `<style>-` prefix instead.
 *
 * `base` is the registry's own style and owns the site's root sections. Every
 * other style lives under `/<style>`, with its own layout, and is kept out of
 * the base lists, homepage, and fullscreen tour.
 */
export const registryStyles = ["base", "facet"] as const;

export type RegistryStyle = (typeof registryStyles)[number];

export const defaultRegistryStyle: RegistryStyle = "base";

function isRegistryStyle(value: string): value is RegistryStyle {
  return registryStyles.some((style) => style === value);
}

/** The path every page of a style is mounted under; empty for `base`. */
export function getRegistryStylePathPrefix(style: RegistryStyle) {
  return style === defaultRegistryStyle ? "" : `/${style}`;
}

/** The style other than `base` that a name's `<style>-` prefix names, if any. */
export function getRegistryStyleNamePrefix(name: string) {
  return registryStyles.find(
    (style) => style !== defaultRegistryStyle && name.startsWith(`${style}-`),
  );
}

/**
 * Reads the style from the first file's `registry/<style>/` directory, or,
 * for an item without files, from its name's `<style>-` prefix.
 */
export function getRegistryStyle(item: {
  name: string;
  files?: ReadonlyArray<{ path: string }>;
}): RegistryStyle {
  const directory = item.files?.[0]?.path.split("/")[1];

  if (directory) {
    return isRegistryStyle(directory) ? directory : defaultRegistryStyle;
  }

  return getRegistryStyleNamePrefix(item.name) ?? defaultRegistryStyle;
}

/**
 * An item's title inside its style's own section, where the style is implied:
 * "Facet Button" reads "Button" under /facet. Base titles carry no prefix.
 */
export function getStyleLocalTitle(title: string, style: RegistryStyle) {
  if (style === defaultRegistryStyle) return title;

  const prefix = `${style.charAt(0).toUpperCase()}${style.slice(1)} `;

  return title.startsWith(prefix) ? title.slice(prefix.length) : title;
}
