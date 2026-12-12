import { describe, expect, it } from "vitest";

import {
  facetFoldLines,
  facetFoldWrapped,
  foldsAt,
  getFacetSourceParts,
  getFacetView,
  getFoldWindow,
} from "@/lib/facet-code-fold";

const notes = ["// A note on the file.", "// Another line.", ""];
const imports = [
  'import * as React from "react";',
  "import {",
  "  a,",
  '} from "b";',
  "",
  'import { cn } from "@/lib/utils";',
];
const body = ["", "export function A() {", "  return null;", "}"];

describe("Facet code fold rules", () => {
  it("splits a file into its notes, its import block and its body", () => {
    const parts = getFacetSourceParts(
      [...notes, ...imports, ...body].join("\n"),
    );

    expect(parts.notes).toBe(3);
    expect(parts.imports).toBe(6);
    expect(parts.lines[parts.bodyStart]).toBe("export function A() {");
  });

  it("collapses an import block of 4 lines or more to one row and a blank line", () => {
    const view = getFacetView(
      getFacetSourceParts([...imports, ...body].join("\n")),
      false,
    );

    expect(view.collapsed).toBe(true);
    expect(view.lines.slice(0, 3)).toEqual([
      "import …",
      "",
      "export function A() {",
    ]);
  });

  it("heads the import block with a file's directive", () => {
    const parts = getFacetSourceParts(
      ['"use client";', "", ...imports, ...body].join("\n"),
    );

    expect(parts.notes).toBe(0);
    expect(parts.imports).toBe(8);
    expect(parts.lines[parts.bodyStart]).toBe("export function A() {");
  });

  it("keeps a shorter import block as code", () => {
    const view = getFacetView(
      getFacetSourceParts([imports[0], imports[5], ...body].join("\n")),
      false,
    );

    expect(view.collapsed).toBe(false);
    expect(view.lines[0]).toBe(imports[0]);
  });

  it("drops the notes only from a folded view", () => {
    const parts = getFacetSourceParts(
      [...notes, ...imports, ...body].join("\n"),
    );

    expect(getFacetView(parts, true).skipsNotes).toBe(true);
    expect(getFacetView(parts, false)).toMatchObject({
      skipsNotes: false,
      collapsed: false,
    });
  });

  it("cuts a view only when it runs more than a quarter past its height", () => {
    expect(foldsAt("usage", 35)).toBe(false);
    expect(foldsAt("usage", 36)).toBe(true);
    expect(foldsAt("source", 15)).toBe(false);
    expect(foldsAt("css", 16)).toBe(true);
  });

  it("opens only a source file's well wrapped, and folds it at its height in rows", () => {
    expect(facetFoldWrapped).toEqual({
      usage: false,
      source: true,
      css: false,
    });

    // A statement closing two lines short of the height: an unwrapped kind
    // ends on the blank line after it, a wrapped one keeps its height.
    const lines = [
      ...Array.from({ length: 8 }, () => "  a,"),
      "}",
      "",
      ...Array.from({ length: 10 }, () => "  b,"),
    ];
    expect(getFoldWindow("css", lines)).toEqual({
      lines: 10,
      statement: true,
    });
    expect(getFoldWindow("source", lines)).toEqual({
      lines: facetFoldLines.source,
      statement: false,
    });
  });
});
