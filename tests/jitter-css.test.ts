import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

const css = readFileSync(
  path.join(process.cwd(), "registry/base/ui/jitter.css"),
  "utf8",
);

function keyframesBody(name: string) {
  const start = css.indexOf(`@keyframes ${name} {`);
  expect(start).toBeGreaterThan(-1);
  const end = css.indexOf("\n  }\n", start);
  return css.slice(start, end);
}

describe("jitter.css", () => {
  it("drives every both-axis frame from the custom properties, not px", () => {
    const body = keyframesBody("jitter-both");
    const offsets = [
      ...body.matchAll(/translate3d\(\s*([^,]+),\s*([^,]+),\s*0\s*\)/g),
    ]
      .flatMap(([, x, y]) => [x.trim(), y.trim()])
      .filter((offset) => offset !== "0");

    expect(offsets.length).toBeGreaterThan(0);
    for (const offset of offsets) {
      expect(offset).toMatch(/^calc\(var\(--jitter-[xy]\) \* [-\d.\s/]+\)$/);
    }
    expect(body).not.toMatch(/-?\d*\.?\d+px/);
  });
});
