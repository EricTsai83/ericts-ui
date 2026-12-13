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
});
