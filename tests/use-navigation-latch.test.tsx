// @vitest-environment jsdom
import type { MouseEvent } from "react";
import { act, renderHook } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { useNavigationLatch } from "@/lib/use-navigation-latch";

const navigation = vi.hoisted(() => ({ pathname: "/facet" }));

vi.mock("next/navigation", () => ({
  usePathname: () => navigation.pathname,
}));

function click(init: Partial<MouseEvent<HTMLAnchorElement>> = {}) {
  return {
    defaultPrevented: false,
    button: 0,
    metaKey: false,
    ctrlKey: false,
    shiftKey: false,
    altKey: false,
    ...init,
  } as MouseEvent<HTMLAnchorElement>;
}

describe("useNavigationLatch", () => {
  it("latches a plain click until the pathname changes", () => {
    navigation.pathname = "/facet";
    const { result, rerender } = renderHook(() => useNavigationLatch());

    act(() => result.current.latchOnClick(click(), "/facet/components"));
    expect(result.current.latchedHref).toBe("/facet/components");

    navigation.pathname = "/facet/components";
    rerender();
    expect(result.current.latchedHref).toBeNull();
  });

  it("clears on any navigation, not only the one it asked for", () => {
    navigation.pathname = "/facet";
    const { result, rerender } = renderHook(() => useNavigationLatch());

    act(() => result.current.latchOnClick(click(), "/facet/components"));
    navigation.pathname = "/facet/components/facet-button";
    rerender();
    expect(result.current.latchedHref).toBeNull();
  });

  it.each([
    ["a modified click", click({ metaKey: true })],
    ["a middle click", click({ button: 1 })],
    ["a prevented click", click({ defaultPrevented: true })],
  ])("ignores %s", (_, event) => {
    navigation.pathname = "/facet";
    const { result } = renderHook(() => useNavigationLatch());

    act(() => result.current.latchOnClick(event, "/facet/components"));
    expect(result.current.latchedHref).toBeNull();
  });

  it.each(["/facet", "/facet/", "/facet#install", "#install", "https://x.dev"])(
    "does not latch %s, which never changes the pathname here",
    (href) => {
      navigation.pathname = "/facet";
      const { result } = renderHook(() => useNavigationLatch());

      act(() => result.current.latchOnClick(click(), href));
      expect(result.current.latchedHref).toBeNull();
    },
  );
});
