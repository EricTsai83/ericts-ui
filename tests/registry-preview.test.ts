import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

import { registryPreviewNames } from "@/components/registry-preview-names";

const source = readFileSync(
  path.join(process.cwd(), "components/registry-preview.tsx"),
  "utf8",
);

/** The source of the map that starts at `marker`. */
function readMap(marker: string) {
  const start = source.indexOf(marker);
  expect(start).toBeGreaterThan(-1);

  return source.slice(start, source.indexOf("\n};", start));
}

/** Each `name: … import("path")` pair in the preload map. */
function readLoaders() {
  return new Map(
    Array.from(
      readMap("const previewLoaders =").matchAll(
        /"?([a-z0-9-]+)"?:\s*\(\)\s*=>\s*import\("([^"]+)"\)/g,
      ),
      (match) => [match[1], match[2]] as const,
    ),
  );
}

/**
 * Each demo entry, `name: dynamic(() => startedPreviewLoad("name") ??
 * trackPreviewLoad("name", import("path")))`, as its key, the names it
 * takes over and records its load under, and its path.
 */
function readDemos() {
  return Array.from(
    readMap("const previews:").matchAll(
      /"?([a-z0-9-]+)"?:\s*dynamic\(\s*\(\)\s*=>\s*startedPreviewLoad\("([a-z0-9-]+)"\)\s*\?\?\s*trackPreviewLoad\(\s*"([a-z0-9-]+)",\s*import\("([^"]+)"\),?\s*\),?\s*\)/g,
    ),
    ([, name, started, tracked, path]) => ({ name, started, tracked, path }),
  );
}

describe("registry preview maps", () => {
  // The demo map and the preload map list their imports separately (see
  // `previewLoaders`), so a preload must fetch the very file the demo renders.
  it("preloads the same file each demo loads, for every preview name", () => {
    const demos = readDemos();

    expect(demos).toHaveLength(registryPreviewNames.length);
    expect(readLoaders()).toEqual(
      new Map(demos.map(({ name, path }) => [name, path])),
    );
  });

  // A demo must take over a load already started for it, and record its own:
  // its `import()` is built into other chunks than a preload's, so a load
  // under the wrong name would fetch the demo twice.
  it("has every demo take over and record loads under its own name", () => {
    for (const { name, started, tracked } of readDemos()) {
      expect([started, tracked]).toEqual([name, name]);
    }
  });
});
