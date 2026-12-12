// @vitest-environment jsdom
import { createRef } from "react";
import { cleanup, render } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import {
  DropdownMenu,
  DropdownMenuTrigger,
} from "@/registry/facet/ui/dropdown-menu";
import { Popover, PopoverTrigger } from "@/registry/facet/ui/popover";
import { Select, SelectTrigger, SelectValue } from "@/registry/facet/ui/select";

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

/**
 * A Facet trigger stays pressed while its popup is open, drawn at
 * `--bevel-press-scale` about its centre. Base UI places the popup from the
 * trigger's box, so the trigger (and Select's value inside it) must report
 * the box at rest, or the popup starts inside the trigger's edge and, opened
 * over a Select, lands off to the side.
 */
describe("Facet popup triggers read at rest", () => {
  // The drawn box of a 200×40 key at x 100, y 50, pressed to 0.9 about its
  // centre (200, 70): 180×36 at x 110, y 52.
  function pressed(node: HTMLElement) {
    node.style.setProperty("scale", "0.9");
    return node;
  }

  // Every box as drawn, set per node; the override reads through it.
  function stubDrawnBoxes() {
    const drawn = new Map<Element, DOMRect>();
    vi.spyOn(Element.prototype, "getBoundingClientRect").mockImplementation(
      function (this: Element) {
        return drawn.get(this) ?? new DOMRect();
      },
    );
    return (node: Element, rect: DOMRect) => {
      drawn.set(node, rect);
    };
  }

  it.each([
    [
      "Select",
      (ref: React.Ref<HTMLButtonElement>) => (
        <Select defaultValue="48">
          <SelectTrigger ref={ref}>
            <SelectValue />
          </SelectTrigger>
        </Select>
      ),
    ],
    [
      "Dropdown Menu",
      (ref: React.Ref<HTMLButtonElement>) => (
        <DropdownMenu>
          <DropdownMenuTrigger ref={ref}>Take options</DropdownMenuTrigger>
        </DropdownMenu>
      ),
    ],
    [
      "Popover",
      (ref: React.Ref<HTMLButtonElement>) => (
        <Popover>
          <PopoverTrigger ref={ref}>Share take</PopoverTrigger>
        </Popover>
      ),
    ],
  ])("%s's trigger reports its box with the press undone", (_, scene) => {
    const setDrawn = stubDrawnBoxes();
    const ref = createRef<HTMLButtonElement>();
    render(scene(ref));
    const trigger = ref.current!;
    expect(trigger).toBeInstanceOf(HTMLButtonElement);

    setDrawn(trigger, new DOMRect(100, 50, 200, 40));
    expect(trigger.getBoundingClientRect()).toMatchObject({
      x: 100,
      y: 50,
      width: 200,
      height: 40,
    });

    setDrawn(pressed(trigger), new DOMRect(110, 52, 180, 36));
    const rest = trigger.getBoundingClientRect();
    expect(rest.x).toBeCloseTo(100);
    expect(rest.y).toBeCloseTo(50);
    expect(rest.width).toBeCloseTo(200);
    expect(rest.height).toBeCloseTo(40);
  });

  it("reads a Select's value at rest about its trigger's centre", () => {
    const setDrawn = stubDrawnBoxes();
    const ref = createRef<HTMLButtonElement>();
    const { container } = render(
      <Select defaultValue="48">
        <SelectTrigger ref={ref}>
          <SelectValue />
        </SelectTrigger>
      </Select>,
    );
    const trigger = pressed(ref.current!);
    const value = container.querySelector<HTMLElement>(
      "[data-slot=select-value]",
    )!;
    setDrawn(trigger, new DOMRect(110, 52, 180, 36));
    // At rest the value starts 10px in and is 150px wide; drawn, both are
    // taken in toward the centre by the press.
    setDrawn(value, new DOMRect(200 - 90 * 0.9, 70 - 10 * 0.9, 135, 18));
    const rest = value.getBoundingClientRect();
    expect(rest.x).toBeCloseTo(110);
    expect(rest.y).toBeCloseTo(60);
    expect(rest.width).toBeCloseTo(150);
    expect(rest.height).toBeCloseTo(20);
  });

  it("drops the override when the trigger unmounts", () => {
    const ref = createRef<HTMLButtonElement>();
    const { unmount } = render(
      <Popover>
        <PopoverTrigger ref={ref}>Share take</PopoverTrigger>
      </Popover>,
    );
    const trigger = ref.current!;
    expect(Object.hasOwn(trigger, "getBoundingClientRect")).toBe(true);
    unmount();
    expect(Object.hasOwn(trigger, "getBoundingClientRect")).toBe(false);
    expect(ref.current).toBeNull();
  });
});
