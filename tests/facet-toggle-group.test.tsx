// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { ToggleGroup, ToggleGroupItem } from "@/registry/facet/ui/toggle-group";

beforeEach(() => {
  vi.useFakeTimers({
    toFake: ["requestAnimationFrame", "cancelAnimationFrame"],
  });
});

afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

function Group({
  multiple,
  spacing,
}: {
  multiple?: boolean;
  spacing?: number;
}) {
  return (
    <ToggleGroup
      variant="outline"
      spacing={spacing}
      multiple={multiple}
      defaultValue={["a"]}
      aria-label="Pick"
    >
      <ToggleGroupItem value="a">A</ToggleGroupItem>
      <ToggleGroupItem value="b">B</ToggleGroupItem>
    </ToggleGroup>
  );
}

const button = (name: string) => screen.getByRole("button", { name });

describe("Facet ToggleGroup interlock", () => {
  it.each([0, 2])(
    "pops the pressed item up while another is held (spacing %i)",
    (spacing) => {
      render(<Group spacing={spacing} />);

      fireEvent.pointerDown(button("B"), { button: 0 });

      expect(button("A").hasAttribute("data-releasing")).toBe(true);
      expect(button("B").hasAttribute("data-releasing")).toBe(false);
    },
  );

  it("hands the press over once the click commits", () => {
    render(<Group spacing={0} />);

    fireEvent.pointerDown(button("B"), { button: 0 });
    fireEvent.pointerUp(window);
    fireEvent.click(button("B"));
    vi.advanceTimersToNextFrame();

    expect(button("A").hasAttribute("data-pressed")).toBe(false);
    expect(button("A").hasAttribute("data-releasing")).toBe(false);
    expect(button("B").hasAttribute("data-pressed")).toBe(true);
  });

  it("drops the popped item back when the press is cancelled", () => {
    render(<Group spacing={0} />);

    fireEvent.pointerDown(button("B"), { button: 0 });
    fireEvent.pointerCancel(window);
    vi.advanceTimersToNextFrame();

    expect(button("A").hasAttribute("data-pressed")).toBe(true);
    expect(button("A").hasAttribute("data-releasing")).toBe(false);
  });

  it("leaves a group that picks many alone", () => {
    render(<Group spacing={0} multiple />);

    fireEvent.pointerDown(button("B"), { button: 0 });

    expect(button("A").hasAttribute("data-releasing")).toBe(false);
  });

  it("ignores a press on the item already down", () => {
    render(<Group spacing={0} />);

    fireEvent.pointerDown(button("A"), { button: 0 });

    expect(button("A").hasAttribute("data-releasing")).toBe(false);
  });

  it("stops listening when it unmounts mid-press", () => {
    const remove = vi.spyOn(window, "removeEventListener");
    const { unmount } = render(<Group spacing={0} />);

    fireEvent.pointerDown(button("B"), { button: 0 });
    unmount();

    expect(remove).toHaveBeenCalledWith("pointerup", expect.any(Function));
    expect(remove).toHaveBeenCalledWith("pointercancel", expect.any(Function));
    remove.mockRestore();
  });
});
