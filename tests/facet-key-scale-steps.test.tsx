// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { Button } from "@/registry/facet/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/registry/facet/ui/tabs";
import { Toggle } from "@/registry/facet/ui/toggle";

afterEach(cleanup);

// A key's size steps between 1 and its press or down scale and is never
// eased: an eased `scale` redraws the label at every size between, each
// glyph snapping to the pixel grid on its own, so the legend shakes and
// blurs as the key goes down. Every key must leave `scale` out of its
// transition, as the Button does.
const transitionsScale = (element: Element | null) =>
  /transition-\[[^\]]*\bscale\b[^\]]*\]/.test(element?.className ?? "");

describe("Facet keys step their size", () => {
  it("never eases a Button's press", () => {
    render(<Button>Save</Button>);

    expect(transitionsScale(screen.getByRole("button"))).toBe(false);
  });

  it.each(["outline", "default"] as const)(
    "never eases a %s Toggle or its key",
    (variant) => {
      render(<Toggle variant={variant}>Loop</Toggle>);
      const button = screen.getByRole("button", { name: "Loop" });

      expect(transitionsScale(button)).toBe(false);
      expect(
        transitionsScale(button.querySelector("[data-slot=toggle-key]")),
      ).toBe(false);
    },
  );

  it("never eases a tab's key", () => {
    render(
      <Tabs defaultValue="takes">
        <TabsList>
          <TabsTrigger value="takes">Takes</TabsTrigger>
          <TabsTrigger value="mix">Mix</TabsTrigger>
        </TabsList>
      </Tabs>,
    );

    for (const tab of screen.getAllByRole("tab")) {
      expect(transitionsScale(tab)).toBe(false);
    }
  });
});
