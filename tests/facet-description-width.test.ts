import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

// Where Facet sets text: its components, the specimens and previews that
// draw them, and its own pages.
const roots = [
  "registry/facet",
  "components/facet-specimens",
  "components/previews",
  "app/(facet)",
];

function sourceFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((entry) => {
    const path = join(dir, entry);
    if (statSync(path).isDirectory()) return sourceFiles(path);
    return /\.tsx?$/.test(entry) ? [path] : [];
  });
}

// Every string literal in a file, so a class list is read whole.
const literals = (source: string) =>
  [...source.matchAll(/"([^"\n]*)"|`([^`]*)`/g)].map(
    (match) => match[1] ?? match[2],
  );

describe("Facet description width", () => {
  it("narrows only 13px-and-up description text to 92%", () => {
    // Tektur at 92% reads well in a 14px description slot, but a 12px
    // helper narrowed to it sets about 10.5px of letter; 12px text keeps
    // the full width.
    const narrowed: string[] = [];
    for (const root of roots) {
      for (const file of sourceFiles(join(process.cwd(), root))) {
        for (const value of literals(readFileSync(file, "utf8"))) {
          if (!value.includes("font-stretch-[92%]")) continue;
          if (
            /(^|\s)(text-xs|text-\[(0\.75rem|12px|0\.7\d*rem)\])/.test(value)
          ) {
            narrowed.push(`${file}: ${value}`);
          }
        }
      }
    }
    expect(narrowed).toEqual([]);
  });
});
