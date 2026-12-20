// @vitest-environment jsdom
import { createRef } from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { Timeline, type TimelineItem } from "@/registry/base/ui/timeline";

vi.mock("@/registry/base/ui/timeline.css", () => ({}));

const items: TimelineItem[] = [
  { value: "a", date: "2024-02-01", label: "Alpha", content: "First" },
  { value: "b", date: "2024-02-11", label: "Beta", content: "Second" },
  { value: "c", date: "2026-03-01", label: "Release", content: "Third" },
];

function marker(name: RegExp) {
  return screen.getByRole("button", { name });
}

function current() {
  return screen.getByRole("button", { current: "step" });
}

function mockLayout() {
  const track = current().parentElement!;
  const stage = screen.getByRole("group").firstElementChild as HTMLElement;
  vi.spyOn(track, "getClientRects").mockReturnValue(
    Object.assign([new DOMRect(0, 0, 450, 80)], { item: () => null }),
  );
  vi.spyOn(stage, "getBoundingClientRect").mockReturnValue(
    new DOMRect(0, 0, 640, 300),
  );
  return { track, stage };
}

describe("Timeline", () => {
  it("sorts a copy, preserves same-day order, caps long gaps and starts at the newest event", () => {
    const input = [
      items[2],
      items[0],
      { ...items[0], value: "copy", label: "Another" },
      items[1],
    ];
    const ref = createRef<HTMLDivElement>();
    render(<Timeline ref={ref} items={input} />);
    expect(ref.current?.dataset.slot).toBe("timeline");
    expect(input[0]).toBe(items[2]);
    expect(current()).toBe(marker(/Release/));
    expect(
      screen
        .getAllByRole("button")
        .slice(1, -1)
        .map((node) => node.style.left),
    ).toEqual(["0px", "128px", "261px", "571.5px"]);
    expect(marker(/Next event/).getAttribute("aria-disabled")).toBe("true");
  });
  it("moves keyboard focus with the selection and keeps it within the rail", () => {
    render(<Timeline items={items} defaultValue="b" />);
    const beta = marker(/Beta/);
    expect(beta.tabIndex).toBe(0);
    fireEvent.keyDown(beta, { key: "ArrowRight" });
    expect(document.activeElement).toBe(marker(/Release/));
    fireEvent.keyDown(current(), { key: "Home" });
    fireEvent.keyDown(current(), { key: "ArrowLeft" });
    expect(current()).toBe(marker(/Alpha/));
    expect(document.activeElement).toBe(current());
    fireEvent.keyDown(current(), { key: "End" });
    expect(current()).toBe(marker(/Release/));
    expect(
      document.getElementById(current().getAttribute("aria-controls")!)
        ?.textContent,
    ).toContain("Third");
  });
  it("lets parents control selection and does not latch after releasing control", () => {
    const onValueChange = vi.fn();
    const { rerender } = render(
      <Timeline
        items={items}
        value="b"
        defaultValue="a"
        onValueChange={onValueChange}
      />,
    );
    fireEvent.click(marker(/Release/));
    expect(onValueChange).toHaveBeenCalledWith("c", items[2]);
    expect(current()).toBe(marker(/Beta/));
    rerender(<Timeline items={items} value="c" />);
    expect(current()).toBe(marker(/Release/));
    rerender(<Timeline items={items} />);
    expect(current()).toBe(marker(/Alpha/));
    fireEvent.click(marker(/Next event/));
    expect(current()).toBe(marker(/Beta/));
  });
  it("handles empty data, removed events and changed dates with stable keys", () => {
    const { rerender, container } = render(<Timeline items={[]} />);
    expect(container.childElementCount).toBe(0);
    rerender(<Timeline items={items} />);
    fireEvent.click(marker(/Beta/));
    rerender(
      <Timeline items={[items[0], { ...items[1], date: "2024-02-21" }]} />,
    );
    expect(current().parentElement?.style.transform).toContain("-138px");
    rerender(<Timeline items={items.slice(0, 1)} />);
    expect(current()).toBe(marker(/Alpha/));
    expect(current().parentElement?.style.transform).toContain("(0px");
  });
  it("previews in place and lets wheel input move continuously between markers", () => {
    render(<Timeline items={items} defaultValue="a" />);
    const { track, stage } = mockLayout();
    const start = track.style.transform;
    fireEvent.pointerMove(marker(/Beta/), {
      pointerType: "mouse",
      movementX: 4,
    });
    expect(current()).toBe(marker(/Beta/));
    expect(track.style.transform).toBe(start);
    fireEvent.pointerMove(marker(/Alpha/), {
      pointerType: "mouse",
      movementX: 0,
    });
    expect(current()).toBe(marker(/Beta/));
    expect(fireEvent.wheel(stage, { deltaX: 1, deltaY: 10 })).toBe(true);
    expect(fireEvent.wheel(stage, { deltaX: 80, ctrlKey: true })).toBe(true);
    expect(fireEvent.wheel(stage, { deltaX: -1 })).toBe(true);
    expect(fireEvent.wheel(stage, { deltaX: 2, deltaMode: 1 })).toBe(false);
    expect(track.style.transform).toContain("-32px");
    expect(current()).toBe(marker(/Alpha/));
    fireEvent.wheel(stage, { deltaX: 60 });
    expect(track.style.transform).toContain("-92px");
    expect(current()).toBe(marker(/Beta/));
  });
  it("leaves vertical gestures alone and locks a horizontal drag until cancelled", () => {
    render(<Timeline items={items} defaultValue="a" />);
    const { stage, track } = mockLayout();
    stage.setPointerCapture = vi.fn();
    const pointer = {
      pointerId: 1,
      isPrimary: true,
      pointerType: "touch",
      buttons: 1,
      clientX: 180,
      clientY: 20,
    };
    fireEvent.pointerDown(stage, pointer);
    fireEvent.pointerMove(stage, { ...pointer, clientY: 35 });
    fireEvent.pointerMove(stage, { ...pointer, clientX: 20 });
    expect(stage.setPointerCapture).not.toHaveBeenCalled();
    fireEvent.pointerDown(stage, pointer);
    fireEvent.pointerMove(stage, { ...pointer, clientX: 177 });
    expect(stage.setPointerCapture).not.toHaveBeenCalled();
    fireEvent.pointerMove(stage, { ...pointer, clientX: 80 });
    expect(stage.setPointerCapture).toHaveBeenCalledWith(1);
    expect(current()).toBe(marker(/Beta/));
    fireEvent.pointerCancel(stage, pointer);
    fireEvent.pointerMove(stage, { ...pointer, clientX: 4 });
    expect(track.style.transform).toContain("-100px");
  });
});
