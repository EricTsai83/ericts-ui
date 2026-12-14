/** The distinct non-empty strings, in first-seen order. */
export function uniqueStrings(
  values: ReadonlyArray<string | null | undefined>,
) {
  return Array.from(
    new Set(values.filter((value): value is string => Boolean(value))),
  );
}

/**
 * Folds a name, title or query to one comparable form: camelCase split,
 * lowercased, dashes and underscores read as spaces, whitespace collapsed.
 */
export function normalizeSearchText(value: string) {
  return value
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    .toLowerCase()
    .replace(/[-_]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}
