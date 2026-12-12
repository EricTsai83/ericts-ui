import { readdirSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

import { facetDocs } from "@/lib/facet-docs";
import { getFacetShape } from "@/lib/facet-shape.server";

describe("Facet component shapes", () => {
  it("reads a component's shape from its registry file", () => {
    expect(getFacetShape("facet-button")).toBe("6 variants · 8 sizes");
    expect(getFacetShape("facet-tabs")).toBe("2 variants · 4 parts");
    expect(getFacetShape("facet-kbd")).toBe("2 parts");
    expect(getFacetShape("facet-tooltip")).toBe("4 parts");
  });

  it("agrees with every API row that lists a variant axis", () => {
    const files = readdirSync(join(process.cwd(), "registry/facet/ui"));
    for (const file of files) {
      const name = `facet-${file.replace(/\.tsx$/, "")}`;
      const doc = facetDocs[name];
      if (!doc) continue;
      const shape = getFacetShape(name);
      for (const axis of ["variant", "size"]) {
        const prop = doc.api
          .flatMap((part) => part.props)
          .find((entry) => entry.name === axis && entry.type.includes("|"));
        const count = new RegExp(`(\\d+) ${axis}s`).exec(shape)?.[1];
        if (!prop || !count) continue;
        expect(prop.type.split("|").length, `${name} ${axis}`).toBe(
          Number(count),
        );
      }
    }
  });
});
