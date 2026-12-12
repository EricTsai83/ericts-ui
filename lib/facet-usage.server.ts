import { readFile } from "node:fs/promises";
import path from "node:path";

/**
 * A Facet component's Usage example, `lib/facet-usage/<item>.tsx`. The
 * examples are files rather than strings so Prettier sets them as a reader
 * copies them (at 100 characters, imports in one block; see
 * `prettier.config.mjs`). They import from `@/components/ui/*` as a
 * project that installed the item does, which this site does not, so they
 * are left out of the type check and the lint.
 */
export async function getFacetUsageSource(name: string) {
  const source = await readFile(
    path.join(process.cwd(), "lib/facet-usage", `${name}.tsx`),
    "utf8",
  );

  return source.trimEnd();
}
