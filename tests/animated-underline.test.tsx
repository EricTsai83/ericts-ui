// @vitest-environment jsdom
import { createRef } from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import Preview from "@/components/previews/animated-underline";
import { AnimatedUnderline } from "@/registry/base/ui/animated-underline";

vi.mock("@/registry/base/ui/animated-underline.css", () => ({}));

describe("AnimatedUnderline", () => {
  it("leaves the surrounding link in charge of focus and forwards span props", () => {
    const ref = createRef<HTMLSpanElement>();
    render(
      <a href="https://ericts.com">
        <AnimatedUnderline
          ref={ref}
          className="title"
          style={{ color: "purple" }}
        >
          Thoughts
        </AnimatedUnderline>
      </a>,
    );
    const label = screen.getByText("Thoughts");
    expect(ref.current).toBe(label);
    expect(label.className).toBe("title");
    expect(label.style.color).toBe("purple");
    expect(label.tabIndex).toBe(-1);
    expect(label.dataset.variant).toBe("fade");
    expect(label.dataset.active).toBeUndefined();
    expect(label.style.getPropertyValue("--animated-underline-duration")).toBe(
      "650ms",
    );
    expect(screen.getByRole("link", { name: "Thoughts" })).toBe(
      label.parentElement,
    );
  });

  it("releases both controlled states back to CSS without remounting", () => {
    const { rerender } = render(
      <AnimatedUnderline active>Notes</AnimatedUnderline>,
    );
    const label = screen.getByText("Notes");
    expect(label.dataset.active).toBe("true");
    rerender(<AnimatedUnderline active={false}>Notes</AnimatedUnderline>);
    expect(label.dataset.active).toBe("false");
    rerender(<AnimatedUnderline variant="sweep">Notes</AnimatedUnderline>);
    expect(label.dataset.active).toBeUndefined();
    expect(label.dataset.variant).toBe("sweep");
  });

  it.each([
    [320, "320ms"],
    [0, "0ms"],
    [-10, "0ms"],
    [Infinity, "650ms"],
    [NaN, "650ms"],
  ] as const)("normalizes duration %s", (duration, value) => {
    render(<AnimatedUnderline duration={duration}>Notes</AnimatedUnderline>);
    expect(
      screen
        .getByText("Notes")
        .style.getPropertyValue("--animated-underline-duration"),
    ).toBe(value);
  });

  it("lets touch users pin one example at a time and release it", () => {
    render(<Preview />);
    const rows = screen.getAllByRole("button");
    expect(
      rows.map((row) => row.firstElementChild?.getAttribute("data-variant")),
    ).toEqual(["fade", "solid", "center", "sweep"]);
    fireEvent.click(rows[0]);
    expect(screen.getByText("Thoughts").dataset.active).toBe("true");
    fireEvent.click(rows[3]);
    expect(screen.getByText("Thoughts").dataset.active).toBeUndefined();
    expect(rows[3].getAttribute("aria-pressed")).toBe("true");
    fireEvent.click(rows[3]);
    expect(screen.queryByRole("button", { pressed: true })).toBeNull();
    expect(screen.getByText("Field notes").dataset.active).toBeUndefined();
  });
});
