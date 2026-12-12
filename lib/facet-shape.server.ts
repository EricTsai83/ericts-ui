import { existsSync, readFileSync } from "node:fs";
import path from "node:path";

/**
 * A Facet component's shape in one line, `6 variants · 8 sizes`, read from
 * its registry file so it stays true as the file changes: each axis of its
 * `cva` variants (the keys under `variants: { variant: {…}, size: {…} }`,
 * every call in the file pooled by axis), then its parts, the PascalCase
 * names it exports, when there is more than one.
 */
export function getFacetShape(name: string) {
  const file = path.join(
    process.cwd(),
    "registry/facet/ui",
    `${name.replace(/^facet-/, "")}.tsx`,
  );
  if (!existsSync(file)) return "";
  const source = readFileSync(file, "utf8");

  return formatFacetShape(getFacetVariantAxes(source), getFacetParts(source));
}

export function formatFacetShape(
  axes: ReadonlyMap<string, number>,
  parts: readonly string[],
) {
  const facts = [...axes].map(([axis, count]) => `${count} ${axis}s`);
  if (parts.length > 1) facts.push(`${parts.length} parts`);

  return facts.join(" · ");
}

/** Each `cva` variant axis in the file and how many values it takes. */
export function getFacetVariantAxes(source: string) {
  const axes = new Map<string, Set<string>>();
  const pattern = /\bvariants:\s*\{/g;

  for (const match of source.matchAll(pattern)) {
    const open = match.index + match[0].length - 1;
    for (const axis of readObject(source, open)) {
      if (source[axis.valueStart] !== "{") continue;
      const values = axes.get(axis.key) ?? new Set<string>();
      for (const value of readObject(source, axis.valueStart)) {
        values.add(value.key);
      }
      axes.set(axis.key, values);
    }
  }

  return new Map([...axes].map(([axis, values]) => [axis, values.size]));
}

/** The components the file exports, by their PascalCase names. */
export function getFacetParts(source: string) {
  const exported = /^export\s*\{([^}]*)\}/m.exec(source)?.[1] ?? "";

  return exported
    .split(",")
    .map((part) => part.trim())
    .filter((part) => /^[A-Z]/.test(part));
}

/**
 * The entries of the object literal whose `{` is at `open`: each key and
 * where its value starts, skipping strings, template literals and comments.
 */
function readObject(source: string, open: number) {
  const entries: { key: string; valueStart: number }[] = [];
  let depth = 0;
  let expectKey = true;
  let index = open;

  while (index < source.length) {
    const char = source[index];

    if (char === '"' || char === "'" || char === "`") {
      const end = skipString(source, index);
      if (depth === 1 && expectKey) {
        const after = source.slice(end).match(/^\s*:\s*/);
        if (after) {
          entries.push({
            key: source.slice(index + 1, end - 1),
            valueStart: end + after[0].length,
          });
          expectKey = false;
          index = end + after[0].length;
          continue;
        }
      }
      index = end;
      continue;
    }
    if (source.startsWith("//", index)) {
      index = source.indexOf("\n", index);
      if (index === -1) break;
      continue;
    }
    if (source.startsWith("/*", index)) {
      index = source.indexOf("*/", index) + 2;
      continue;
    }
    if ("{[(".includes(char)) {
      depth += 1;
      if (depth === 1) expectKey = true;
    } else if ("}])".includes(char)) {
      depth -= 1;
      if (depth === 0) break;
    } else if (char === "," && depth === 1) {
      expectKey = true;
    } else if (depth === 1 && expectKey && /[A-Za-z_$]/.test(char)) {
      const key = /^[\w$-]+/.exec(source.slice(index))?.[0] ?? char;
      const after = source.slice(index + key.length).match(/^\s*:\s*/);
      if (after) {
        entries.push({
          key,
          valueStart: index + key.length + after[0].length,
        });
        expectKey = false;
        index += key.length + after[0].length;
        continue;
      }
      index += key.length;
      continue;
    }
    index += 1;
  }

  return entries;
}

/** The index just past the string or template literal opening at `start`. */
function skipString(source: string, start: number) {
  const quote = source[start];
  let index = start + 1;

  while (index < source.length && source[index] !== quote) {
    index += source[index] === "\\" ? 2 : 1;
  }

  return index + 1;
}
