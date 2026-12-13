import { describe, expect, it } from "vitest";

import { groupCodeRuns } from "@/lib/facet-code";

type Tokens = Parameters<typeof groupCodeRuns>[0];

const token = (value: string, color: string): Tokens[number] => ({
  type: "element",
  tagName: "span",
  properties: { style: `color:${color}` },
  children: [{ type: "text", value }],
});

const text = (node: Tokens[number]): string =>
  node.type === "text"
    ? node.value
    : node.type === "element"
      ? node.children.map(text).join("")
      : "";

describe("groupCodeRuns", () => {
  it("groups each run between spaces, across tokens, and keeps the text", () => {
    const tokens = [
      token("  ", "a"),
      token("className", "b"),
      token("=", "c"),
      token('"text-[0.78125rem] aria-invalid:outline-2', "d"),
      token('"', "d"),
    ];
    const grouped = groupCodeRuns(tokens);

    expect(grouped.map(text).join("")).toBe(tokens.map(text).join(""));
    const runs = grouped.filter(
      (node) => node.type === "element" && "data-code-run" in node.properties,
    );
    expect(runs.map(text)).toEqual([
      'className="text-[0.78125rem]',
      'aria-invalid:outline-2"',
    ]);
    // Whitespace is never inside a run, and each piece keeps its color.
    for (const run of runs) expect(text(run)).not.toMatch(/\s/);
    expect(
      runs[0]?.type === "element" &&
        runs[0].children.map((child) =>
          child.type === "element" ? child.properties.style : undefined,
        ),
    ).toEqual(["color:b", "color:c", "color:d"]);
  });
});
