// @vitest-environment jsdom
import { createRef } from "react";
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { Toggle } from "@/registry/facet/ui/toggle";
import { ToggleGroup, ToggleGroupItem } from "@/registry/facet/ui/toggle-group";

afterEach(cleanup);

const key = (element: HTMLElement) =>
  element.querySelector<HTMLElement>(":scope > [data-slot=toggle-key]");

describe("Facet Toggle socket", () => {
  it("sets an outline toggle's label on a key inside its socket", () => {
    const ref = createRef<HTMLButtonElement>();
    render(
      <Toggle ref={ref} variant="outline" bevel="md">
        Loop
      </Toggle>,
    );
    const button = screen.getByRole("button", { name: "Loop" });

    expect(ref.current).toBe(button);
    expect(button.className).toContain("bevel-inset");
    expect(key(button)?.textContent).toBe("Loop");
    // The key, not the socket, takes the facet width the prop picks.
    expect(key(button)?.className).toContain("[--bevel:var(--bevel-md)]");
  });

  it.each([
    ["sm", "min-w-6"],
    ["default", "min-w-7"],
    ["lg", "min-w-8"],
  ] as const)(
    "never lets a %s socket be narrower than its key",
    (size, keyMin) => {
      render(
        <Toggle variant="outline" size={size}>
          Monitor
        </Toggle>,
      );
      const button = screen.getByRole("button", { name: "Monitor" });
      const socketMins = button.className
        .split(" ")
        .filter((name) => name.startsWith("min-w-"));

      // Squeezed by a layout, socket and key overflow together rather than
      // the key spilling over the collar; the key keeps the size's minimum.
      expect(socketMins).toEqual(["min-w-min"]);
      expect(key(button)?.className.split(" ")).toContain(keyMin);
    },
  );

  it("never lets a toggle group's outline socket be narrower than its key", () => {
    render(
      <ToggleGroup variant="outline" spacing={2} aria-label="Pick">
        <ToggleGroupItem value="a">A</ToggleGroupItem>
      </ToggleGroup>,
    );
    const item = screen.getByRole("button", { name: "A" });

    expect(item.className.split(" ")).toContain("min-w-min");
    expect(item.className.split(" ")).not.toContain("min-w-8");
  });

  it("leaves a flat toggle's label as its own child", () => {
    render(<Toggle>Loop</Toggle>);
    const button = screen.getByRole("button", { name: "Loop" });

    expect(key(button)).toBeNull();
    expect(button.className).not.toContain("bevel-inset");
  });

  it.each([
    [0, true],
    [2, false],
  ])(
    "gives a joined group one socket for every key (spacing %i)",
    (spacing, trayed) => {
      render(
        <ToggleGroup variant="outline" spacing={spacing} aria-label="Pick">
          <ToggleGroupItem value="a">A</ToggleGroupItem>
        </ToggleGroup>,
      );
      const item = screen.getByRole("button", { name: "A" });

      expect(key(item)?.textContent).toBe("A");
      expect(item.className.includes("before:hidden")).toBe(trayed);
    },
  );

  it.each([
    ["a lone Toggle", null, false],
    ["a spaced group's item", 2, false],
    ["a joined group's item", 0, true],
  ] as const)("softens the light on %s only in a tray", (_, spacing, dims) => {
    // A key standing up out of its own socket keeps its color when it goes
    // down; only one sunk in a shared tray loses light.
    render(
      spacing === null ? (
        <Toggle variant="outline">A</Toggle>
      ) : (
        <ToggleGroup variant="outline" spacing={spacing} aria-label="Pick">
          <ToggleGroupItem value="a">A</ToggleGroupItem>
        </ToggleGroup>
      ),
    );
    const classes = key(screen.getByRole("button", { name: "A" }))?.className;

    expect(classes?.includes("bevel-down ")).toBe(dims);
    expect(classes?.includes("[scale:var(--bevel-down-scale,1)]")).toBe(!dims);
  });
});
