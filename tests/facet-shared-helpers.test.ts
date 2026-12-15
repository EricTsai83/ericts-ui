import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

import { facetPanel } from "@/lib/facet-panel";

/**
 * Each Facet file carries its own copy of the small helpers it needs, so
 * one installs without the others; the copies must stay the same code.
 * `useHeldPress` is held to this in `facet-held-press.test.tsx`.
 */
const dir = join(process.cwd(), "registry/facet/ui");

function read(name: string) {
  return readFileSync(join(dir, `${name}.tsx`), "utf8");
}

// The source from `start` to the end of the declaration it opens.
function slice(source: string, start: string, end: string) {
  const from = source.indexOf(start);
  if (from === -1) return null;
  return source.slice(from, source.indexOf(end, from) + end.length);
}

function copies(start: string, end: string) {
  return readdirSync(dir)
    .filter((file) => file.endsWith(".tsx"))
    .map((file) => file.replace(/\.tsx$/, ""))
    .flatMap((name) => {
      const code = slice(read(name), start, end);
      return code === null ? [] : [[name, code] as const];
    });
}

describe("Facet's duplicated helpers", () => {
  it.each([
    ["bevelWidths", "const bevelWidths = {", "} as const;"],
    ["withPress", "type StyleProp<State> =", "\n}\n"],
    ["ownScale", "function ownScale(", "\n}\n"],
    ["assignRef", "function assignRef<T>(", "\n}\n"],
  ])("every copy of %s is the same", (_helper, start, end) => {
    const found = copies(start, end);
    expect(found.length).toBeGreaterThan(1);
    const [, first] = found[0];
    for (const [name, code] of found) expect(code, name).toBe(first);
  });

  // Select's reads the trigger's scale from a host it is given, so only
  // the two popups that measure their own trigger share one copy.
  it("Popover and Dropdown Menu read their trigger at rest alike", () => {
    for (const start of ["function readAtRest(", "function useAtRestRef<"]) {
      const popover = slice(read("popover"), start, "\n}\n");
      expect(popover, start).not.toBeNull();
      expect(slice(read("dropdown-menu"), start, "\n}\n"), start).toBe(popover);
    }
  });
});

it.each(["card", "alert"])(
  "facetPanel is the surface %s is made of",
  (name) => {
    const classes = new Set(read(name).split(/[\s"]+/));
    for (const token of facetPanel.split(" ")) {
      expect(classes.has(token), token).toBe(true);
    }
  },
);
