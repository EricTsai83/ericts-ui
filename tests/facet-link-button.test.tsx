// @vitest-environment jsdom
import type { ComponentProps, MouseEvent } from "react";
import { act, cleanup, fireEvent, render } from "@testing-library/react";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";

import { FacetLinkButton } from "@/components/facet-link-button";

const navigation = vi.hoisted(() => ({ pathname: "/facet" }));

vi.mock("next/navigation", () => ({
  usePathname: () => navigation.pathname,
}));

vi.mock("next/link", async () => {
  const { createElement } = await import("react");

  return {
    // The router takes the click over; jsdom must not try to navigate.
    default: ({ onClick, ...props }: ComponentProps<"a">) =>
      createElement("a", {
        ...props,
        onClick: (event: MouseEvent<HTMLAnchorElement>) => {
          onClick?.(event);
          event.preventDefault();
        },
      }),
  };
});

beforeAll(() => {
  // jsdom has no PointerEvent; React reads isPrimary and button off it.
  class PointerEventPolyfill extends MouseEvent {
    isPrimary: boolean;
    pointerType: string;

    constructor(type: string, init: PointerEventInit = {}) {
      super(type, init);
      this.isPrimary = init.isPrimary ?? true;
      this.pointerType = init.pointerType ?? "mouse";
    }
  }

  vi.stubGlobal("PointerEvent", PointerEventPolyfill);
});

afterEach(() => {
  cleanup();
  vi.useRealTimers();
  navigation.pathname = "/facet";
});

function renderButton() {
  const { getByRole, rerender } = render(
    <FacetLinkButton href="/facet/components">Browse</FacetLinkButton>,
  );

  return {
    link: getByRole("link"),
    rerender: () =>
      rerender(
        <FacetLinkButton href="/facet/components">Browse</FacetLinkButton>,
      ),
  };
}

const touch = { pointerType: "touch", isPrimary: true, button: 0 };

describe("FacetLinkButton", () => {
  it("stays down from the touch through Safari's late click to the new page", () => {
    const { link, rerender } = renderButton();

    fireEvent.pointerDown(link, touch);
    expect(link.hasAttribute("data-pressed")).toBe(true);

    // Safari lifts the finger, then sends mouse events and the click later.
    fireEvent.pointerUp(link, touch);
    expect(link.hasAttribute("data-pressed")).toBe(true);
    fireEvent.mouseDown(link);
    fireEvent.mouseUp(link);
    expect(link.hasAttribute("data-pressed")).toBe(true);

    fireEvent.click(link);
    expect(link.hasAttribute("data-pressed")).toBe(true);

    navigation.pathname = "/facet/components";
    rerender();
    expect(link.hasAttribute("data-pressed")).toBe(false);
  });

  it("rises when the press is cancelled, as a scroll does", () => {
    const { link } = renderButton();

    fireEvent.pointerDown(link, touch);
    fireEvent.pointerCancel(link, touch);
    expect(link.hasAttribute("data-pressed")).toBe(false);
  });

  it("rises after a modified click, which opens a tab instead", () => {
    const { link } = renderButton();

    fireEvent.pointerDown(link, { button: 0 });
    fireEvent.pointerUp(link, { button: 0 });
    fireEvent.click(link, { metaKey: true });
    expect(link.hasAttribute("data-pressed")).toBe(false);
  });

  it("lets go if no click follows the release", () => {
    vi.useFakeTimers();
    const { link } = renderButton();

    fireEvent.pointerDown(link, touch);
    fireEvent.pointerUp(link, touch);
    expect(link.hasAttribute("data-pressed")).toBe(true);

    act(() => vi.advanceTimersByTime(1000));
    expect(link.hasAttribute("data-pressed")).toBe(false);
  });

  it("ignores a secondary button", () => {
    const { link } = renderButton();

    fireEvent.pointerDown(link, { button: 2 });
    expect(link.hasAttribute("data-pressed")).toBe(false);
  });
});
