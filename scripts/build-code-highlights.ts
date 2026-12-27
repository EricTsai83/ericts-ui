import { mkdir, readdir, unlink, writeFile } from "node:fs/promises";
import path from "node:path";

import {
  highlightDirectory,
  highlightFilename,
  highlightLines,
  previewLineCount,
} from "@/lib/preview-highlight";
import { registryItems } from "@/lib/registry";
import { getRegistryPreviewFiles } from "@/lib/registry-code";

async function buildHighlights() {
  await mkdir(highlightDirectory, { recursive: true });
  const written = new Set<string>();
  for (const item of registryItems) {
    if (item.style !== "base" || item.type === "registry:hook") continue;
    const variants = await getRegistryPreviewFiles(item);
    for (const file of variants.flat()) {
      const filename = highlightFilename(file);
      if (
        written.has(filename) ||
        file.source.trimEnd().split("\n", previewLineCount + 1).length <=
          previewLineCount
      )
        continue;
      await writeFile(
        path.join(highlightDirectory, filename),
        await highlightLines(file),
      );
      written.add(filename);
    }
  }
  // Prune only obsolete generated files, after all current assets are ready.
  for (const entry of await readdir(highlightDirectory, {
    withFileTypes: true,
  })) {
    if (
      entry.isFile() &&
      /^[a-f0-9]{64}\.txt$/.test(entry.name) &&
      !written.has(entry.name)
    ) {
      await unlink(path.join(highlightDirectory, entry.name));
    }
  }
  console.log(`Generated ${written.size} code highlights.`);
}

void buildHighlights();
