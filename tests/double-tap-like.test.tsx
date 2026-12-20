// @vitest-environment jsdom
import { createRef } from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { DoubleTapLike } from "@/registry/base/blocks/double-tap-like";

vi.mock("@/registry/base/blocks/double-tap-like.css", () => ({}));

beforeEach(() => {
  vi.stubGlobal("matchMedia", () => ({ matches: false }));
});

function controls() {
  const [surface] = screen.getAllByRole("button");
  function tap(x = 42) {
    fireEvent.click(surface, { detail: 1, clientX: x, clientY: 40 });
  }
  function burst() {
    return document.querySelector(".double-tap-like__burst");
  }
  return { surface, tap, burst };
}

function heart() {
  return screen.getByRole("button", { pressed: true });
}

function endAnimation(animationName: string) {
  // React uses the prefixed name when jsdom has no AnimationEvent.
  const event = new Event("webkitAnimationEnd", { bubbles: true });
  Object.assign(event, { animationName });
  const flight = controls().burst();
  if (!flight) throw new Error("Expected a heart in flight");
  fireEvent(flight, event);
}

describe("DoubleTapLike", () => {
  it("removes the heart on unlike and requires a fresh double tap to reveal it", () => {
    const onLikedChange = vi.fn();
    render(<DoubleTapLike onLikedChange={onLikedChange}>Photo</DoubleTapLike>);
    const { tap, burst } = controls();
    expect(screen.getAllByRole("button")).toHaveLength(1);
    tap();
    expect(burst()).toBeNull();
    expect(screen.getAllByRole("button")).toHaveLength(1);
    tap();
    expect(burst()).not.toBeNull();
    expect(screen.getAllByRole("button")).toHaveLength(1);
    endAnimation("double-tap-like-flight");
    fireEvent.click(heart());
    expect(screen.getAllByRole("button")).toHaveLength(1);
    expect(screen.getByText("Double-tap to like")).toBeTruthy();
    expect(document.activeElement).toBe(controls().surface);
    tap();
    expect(burst()).toBeNull();
    tap();
    endAnimation("double-tap-like-flight");
    expect(onLikedChange.mock.calls).toEqual([[true], [false], [true]]);
    tap();
    tap();
    expect(burst()).not.toBeNull();
    fireEvent.click(heart());
    expect(burst()).toBeNull();
    expect(onLikedChange).toHaveBeenLastCalledWith(false);
    expect(screen.getAllByRole("button")).toHaveLength(1);
  });

  it("pairs nearby taps, commits only on landing and replays without unliking", () => {
    const onLikedChange = vi.fn();
    render(<DoubleTapLike onLikedChange={onLikedChange}>Photo</DoubleTapLike>);
    const { tap, burst } = controls();
    tap();
    tap(130);
    expect(burst()).toBeNull();
    tap(132);
    expect(screen.getAllByRole("button")).toHaveLength(1);
    endAnimation("double-tap-like-ring");
    expect(screen.getAllByRole("button")).toHaveLength(1);
    expect(onLikedChange).not.toHaveBeenCalled();
    endAnimation("double-tap-like-flight");
    expect(heart().getAttribute("aria-pressed")).toBe("true");
    tap();
    tap();
    endAnimation("double-tap-like-flight");
    expect(onLikedChange.mock.calls).toEqual([[true]]);
  });

  it("keeps a single heart from takeoff through landing, including replays", () => {
    const { container } = render(<DoubleTapLike>Photo</DoubleTapLike>);
    const { tap, burst } = controls();
    for (let attempt = 0; attempt < 2; attempt++) {
      tap();
      tap();
      const flying = burst()?.querySelector("svg");
      expect(flying).toBeTruthy();
      expect(container.querySelectorAll("svg")).toHaveLength(1);
      endAnimation("double-tap-like-flight");
      expect(container.querySelector("svg")).toBe(flying);
      expect(container.querySelectorAll("svg")).toHaveLength(1);
    }
  });

  it("forwards the root ref and lets the parent own the state", () => {
    const ref = createRef<HTMLDivElement>();
    const onLikedChange = vi.fn();
    const { rerender } = render(
      <DoubleTapLike ref={ref} liked={false} onLikedChange={onLikedChange}>
        Photo
      </DoubleTapLike>,
    );
    expect(ref.current?.dataset.slot).toBe("double-tap-like");
    const { surface, burst } = controls();
    fireEvent.click(surface, { detail: 0 });
    endAnimation("double-tap-like-flight");
    expect(onLikedChange).toHaveBeenCalledWith(true);
    expect(screen.getAllByRole("button")).toHaveLength(1);
    fireEvent.click(surface, { detail: 0 });
    expect(burst()).not.toBeNull();
    rerender(<DoubleTapLike liked>Photo</DoubleTapLike>);
    expect(burst()).toBeNull();
    expect(heart().getAttribute("aria-pressed")).toBe("true");
    rerender(<DoubleTapLike liked={false}>Photo</DoubleTapLike>);
    expect(screen.getAllByRole("button")).toHaveLength(1);
  });

  it("supports keyboard activation and reduced motion without waiting for animation events", () => {
    vi.stubGlobal("matchMedia", () => ({ matches: true }));
    render(<DoubleTapLike>Photo</DoubleTapLike>);
    const { surface, burst } = controls();
    fireEvent.click(surface, { detail: 0 });
    expect(heart().getAttribute("aria-pressed")).toBe("true");
    expect(burst()).toBeNull();
  });

  it("can unlike a saved post immediately without replaying the gesture", () => {
    const onLikedChange = vi.fn();
    render(
      <DoubleTapLike defaultLiked onLikedChange={onLikedChange}>
        Photo
      </DoubleTapLike>,
    );
    expect(screen.queryByText("Double-tap to like")).toBeNull();
    fireEvent.click(heart());
    expect(onLikedChange.mock.calls).toEqual([[false]]);
    expect(screen.getByText("Double-tap to like")).toBeTruthy();
  });

  it("leaves a disabled post unchanged", () => {
    const onLikedChange = vi.fn();
    render(
      <DoubleTapLike defaultLiked disabled onLikedChange={onLikedChange}>
        Photo
      </DoubleTapLike>,
    );
    const { surface, burst } = controls();
    fireEvent.click(surface);
    expect(burst()).toBeNull();
    expect(onLikedChange).not.toHaveBeenCalled();
    expect(heart().hasAttribute("disabled")).toBe(true);
    fireEvent.click(heart());
    expect(onLikedChange).not.toHaveBeenCalled();
  });
});
