import { readdirSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

import { facetDocs } from "@/lib/facet-docs";
import { getFacetUsageSource } from "@/lib/facet-usage.server";

describe("Facet usage examples", () => {
  it("gives every documented Facet component a Usage file, and no other", () => {
    const files = readdirSync(join(process.cwd(), "lib/facet-usage"))
      .filter((file) => file.endsWith(".tsx"))
      .map((file) => file.replace(/\.tsx$/, ""))
      .sort();

    expect(files).toEqual(Object.keys(facetDocs).sort());
  });

  it("keeps each file's imports in one block at its head", async () => {
    for (const name of Object.keys(facetDocs)) {
      const lines = (await getFacetUsageSource(name)).split("\n");
      let index = 0;
      while (index < lines.length && !/^import\s/.test(lines[index])) index++;
      // Through the last import statement, multi-line ones included.
      let end = index;
      while (end < lines.length) {
        if (!/^import\s/.test(lines[end])) break;
        while (end < lines.length && !/;\s*$/.test(lines[end])) end++;
        end++;
      }
      const rest = lines.slice(end).join("\n");

      expect(rest, name).not.toMatch(/^import\s/m);
    }
  });
});
