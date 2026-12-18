// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { DemoPreloadLink } from "@/components/demo-preload-link";

const preloadRegistryPreview = vi.hoisted(() => vi.fn());

vi.mock("@/components/registry-preview", () => ({ preloadRegistryPreview }));

afterEach(() => {
  cleanup();
  preloadRegistryPreview.mockClear();
});

describe("DemoPreloadLink", () => {
  it("loads nothing until the reader shows intent", () => {
    render(
      <DemoPreloadLink name="copy-button" href="/components/copy-button">
        Copy Button
      </DemoPreloadLink>,
    );

    expect(preloadRegistryPreview).not.toHaveBeenCalled();
  });

  it.each([
    ["a pointer over it", fireEvent.pointerEnter],
    ["focus", fireEvent.focus],
  ])("starts loading the item's demo on %s", (_, fire) => {
    render(
      <DemoPreloadLink name="copy-button" href="/components/copy-button">
        Copy Button
      </DemoPreloadLink>,
    );

    fire(screen.getByRole("link", { name: "Copy Button" }));

    expect(preloadRegistryPreview).toHaveBeenCalledWith("copy-button");
  });
});
