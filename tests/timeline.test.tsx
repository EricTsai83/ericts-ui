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
    expect(current().parentElement?.dataset.motion).toBe("center");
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
    const track = current().parentElement!;
    const before = track.style.transform;
    fireEvent.click(marker(/Release/));
    expect(track.style.transform).toBe(before);
    expect(onValueChange).toHaveBeenCalledWith("c", items[2]);
    expect(current()).toBe(marker(/Beta/));
    rerender(<Timeline items={items} value="c" />);
    expect(current()).toBe(marker(/Release/));
    expect(track.dataset.motion).toBe("center");
    expect(track.style.transform).toContain("-443.5px");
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
  it("centers clicked dates and keeps the selection when another date slides under the pointer", () => {
    const onValueChange = vi.fn();
    render(
      <Timeline items={items} defaultValue="a" onValueChange={onValueChange} />,
    );
    const { track, stage } = mockLayout();
    const move = { pointerType: "mouse", movementX: 1 };
    fireEvent.pointerMove(marker(/Beta/), move);
    expect(current()).toBe(marker(/Alpha/));
    expect(onValueChange).not.toHaveBeenCalled();
    fireEvent.click(marker(/Beta/));
    expect(track.style.transform).toContain("-133px");
    expect(track.dataset.motion).toBe("center");
    fireEvent.pointerMove(marker(/Release/), move);
    expect(current()).toBe(marker(/Beta/));
    fireEvent.wheel(stage, { deltaX: 20 });
    expect(track.style.transform).toContain("-153px");
    fireEvent.click(current());
    expect(track.style.transform).toContain("-133px");
    expect(onValueChange).toHaveBeenCalledTimes(1);
  });
  it("lets wheel input move continuously between markers", () => {
    render(<Timeline items={items} defaultValue="a" />);
    const { track, stage } = mockLayout();
    expect(fireEvent.wheel(stage, { deltaX: 1, deltaY: 10 })).toBe(true);
    expect(fireEvent.wheel(stage, { deltaX: 80, ctrlKey: true })).toBe(true);
    expect(fireEvent.wheel(stage, { deltaX: -1 })).toBe(true);
    expect(fireEvent.wheel(stage, { deltaX: 2, deltaMode: 1 })).toBe(false);
    expect(track.dataset.motion).toBe("wheel");
    expect(track.style.transform).toContain("-32px");
    expect(current()).toBe(marker(/Alpha/));
    fireEvent.wheel(stage, { deltaX: 60 });
    expect(track.style.transform).toContain("-92px");
    expect(current()).toBe(marker(/Beta/));
  });
  it("takes over a centering animation at its visible position for wheel and drag", () => {
    render(<Timeline items={items} defaultValue="a" />);
    const { stage, track } = mockLayout();
    stage.setPointerCapture = vi.fn();
    track.getAnimations = () => [{} as Animation];
    vi.stubGlobal(
      "DOMMatrixReadOnly",
      class {
        m41 = -75;
      },
    );
    fireEvent.click(marker(/Release/));
    fireEvent.wheel(stage, { deltaX: 20 });
    expect(track.style.transform).toContain("-95px");
    fireEvent.wheel(stage, { deltaX: 10 });
    expect(track.style.transform).toContain("-105px");
    fireEvent.click(marker(/Release/));
    const pointer = {
      pointerId: 1,
      isPrimary: true,
      pointerType: "touch",
      buttons: 1,
    };
    fireEvent.pointerDown(stage, { ...pointer, clientX: 100 });
    fireEvent.pointerMove(stage, { ...pointer, clientX: 60 });
    expect(track.dataset.motion).toBe("instant");
    expect(track.style.transform).toContain("-115px");
    expect(current()).toBe(marker(/Beta/));
  });
  it("shows the drag cursor only after a horizontal drag starts on a date", () => {
    render(<Timeline items={items} defaultValue="a" />);
    const { stage } = mockLayout();
    stage.setPointerCapture = vi.fn();
    const date = current();
    const pointer = {
      pointerId: 1,
      isPrimary: true,
      pointerType: "mouse",
      buttons: 1,
      clientX: 100,
      clientY: 20,
    };
    for (const end of [
      fireEvent.pointerUp,
      fireEvent.pointerCancel,
      fireEvent.lostPointerCapture,
    ]) {
      fireEvent.pointerDown(date, pointer);
      fireEvent.pointerMove(date, { ...pointer, clientX: 97 });
      expect(stage.hasAttribute("data-dragging")).toBe(false);
      fireEvent.pointerMove(date, { ...pointer, clientX: 94 });
      expect(stage.hasAttribute("data-dragging")).toBe(true);
      end(stage, pointer);
      expect(stage.hasAttribute("data-dragging")).toBe(false);
    }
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
