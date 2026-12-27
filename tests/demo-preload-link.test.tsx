// @vitest-environment jsdom
import type { ComponentProps } from "react";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { DemoPreloadLink } from "@/components/demo-preload-link";
import { IntentLink } from "@/components/intent-link";
import { PreviewFullscreenAction } from "@/components/showcase/preview-card";

const preloadRegistryPreview = vi.hoisted(() => vi.fn());

vi.mock("@/components/registry-preview", () => ({ preloadRegistryPreview }));

// Next only schedules viewport prefetches in production. Observe the switch
// at the Link boundary rather than relying on network requests in jsdom.
vi.mock("next/link", () => ({
  default: ({
    prefetch,
    ...props
  }: ComponentProps<"a"> & { prefetch?: boolean | null }) => (
    <a {...props} data-prefetch={prefetch === false ? "off" : "auto"} />
  ),
}));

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

    expect(screen.getByRole("link").dataset.prefetch).toBe("off");
    expect(preloadRegistryPreview).not.toHaveBeenCalled();
  });

  it.each([
    ["a pointer over it", fireEvent.pointerEnter],
    ["focus", fireEvent.focus],
  ])("starts loading only the chosen page and its demo on %s", (_, fire) => {
    render(
      <>
        <DemoPreloadLink
          name="copy-button"
          href="/components/copy-button#order=category"
        >
          Copy Button
        </DemoPreloadLink>
        <DemoPreloadLink name="timer" href="/components/timer">
          Timer
        </DemoPreloadLink>
      </>,
    );

    const link = screen.getByRole("link", { name: "Copy Button" });
    fire(link);

    expect(link.dataset.prefetch).toBe("auto");
    expect(link.getAttribute("href")).toBe(
      "/components/copy-button#order=category",
    );
    expect(screen.getByRole("link", { name: "Timer" }).dataset.prefetch).toBe(
      "off",
    );
    expect(preloadRegistryPreview).toHaveBeenCalledTimes(1);
    expect(preloadRegistryPreview).toHaveBeenCalledWith("copy-button");
  });
});

describe("IntentLink", () => {
  it("keeps the fullscreen shortcut on automatic prefetch", () => {
    render(<PreviewFullscreenAction href="/view/base/timer" />);
    expect(screen.getByRole("link").dataset.prefetch).toBe("auto");
  });

  it("does not transfer intent to a replacement link", () => {
    const { rerender } = render(
      <IntentLink href="/components/timer">Item</IntentLink>,
    );
    fireEvent.pointerEnter(screen.getByRole("link"));
    expect(screen.getByRole("link").dataset.prefetch).toBe("auto");

    rerender(<IntentLink href="/components/copy-button">Item</IntentLink>);
    expect(screen.getByRole("link").dataset.prefetch).toBe("off");
  });
});
