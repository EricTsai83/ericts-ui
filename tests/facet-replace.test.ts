import { existsSync, readFileSync } from "node:fs";
import { basename, join } from "node:path";
import { describe, expect, it } from "vitest";

import { registryItems } from "@/lib/registry";

/**
 * Facet components install over shadcn's own files, so a project's existing
 * imports of `@/components/ui/button` pick them up unchanged. That holds only
 * while each one keeps shadcn's file name and every shadcn export.
 */
const facetComponents = registryItems.filter(
  (item) => item.style === "facet" && (item.files?.length ?? 0) > 0,
);

function readSource(path: string) {
  return readFileSync(join(process.cwd(), path), "utf8");
}

function getExportNames(source: string) {
  const names = new Set<string>();

  for (const match of source.matchAll(
    /^export (?:async )?(?:function|const|type|interface) (\w+)/gm,
  )) {
    names.add(match[1]);
  }

  for (const match of source.matchAll(/^export (?:type )?\{([^}]*)\}/gm)) {
    for (const entry of match[1].split(",")) {
      const name = entry
        .trim()
        .replace(/^type\s+/, "")
        .split(/\s+as\s+/)
        .at(-1);

      if (name) {
        names.add(name);
      }
    }
  }

  return names;
}

describe("Facet replaces shadcn", () => {
  it("covers every Facet component", () => {
    expect(facetComponents.length).toBeGreaterThan(0);
  });

  it.each(facetComponents.map((item) => [item.name, item] as const))(
    "%s installs at shadcn's path for the same file",
    (name, item) => {
      for (const file of item.files ?? []) {
        const fileName = basename(file.path);

        expect(name).toBe(`facet-${fileName.replace(/\.tsx$/, "")}`);
        expect(file.target).toBe(`@ui/${fileName}`);
      }
    },
  );

  it.each(facetComponents.map((item) => [item.name, item] as const))(
    "%s keeps shadcn's names and imports its siblings by them",
    (_name, item) => {
      for (const file of item.files ?? []) {
        const source = readSource(file.path);

        expect(source).not.toMatch(/\b(?:Facet[A-Z]\w*|facet[A-Z]\w*)\b/);

        for (const [, sibling] of source.matchAll(/from "\.\/([\w-]+)"/g)) {
          expect(
            existsSync(
              join(process.cwd(), "registry/facet/ui", `${sibling}.tsx`),
            ),
          ).toBe(true);
        }

        const shadcnCopy = join("components/ui", basename(file.path));

        if (existsSync(join(process.cwd(), shadcnCopy))) {
          const facetExports = getExportNames(source);

          for (const name of getExportNames(readSource(shadcnCopy))) {
            expect(facetExports, `${file.path} lacks ${name}`).toContain(name);
          }
        }
      }
    },
  );
});
