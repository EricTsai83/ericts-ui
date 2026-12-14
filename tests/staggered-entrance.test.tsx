// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { StaggeredEntrance } from "@/registry/base/ui/staggered-entrance";

// Stub the component's own stylesheet import: Vitest/Vite's default CSS
// pipeline resolves this project's `postcss` config, which is only valid
// inside the Next.js build; the stylesheet's contents are irrelevant here.
vi.mock("@/registry/base/ui/staggered-entrance.css", () => ({}));

afterEach(cleanup);

describe("StaggeredEntrance", () => {
  it.each([
    ["fallback keys", undefined],
    ["a function getItemKey", (item: string) => item],
  ])("renders every item with %s and no key warning", (_label, getItemKey) => {
    const consoleErrorSpy = vi
      .spyOn(console, "error")
      .mockImplementation(() => {});

    render(
      <StaggeredEntrance
        items={["a", "b", "c"]}
        renderItem={(item) => <span>{item}</span>}
        getItemKey={getItemKey}
      />,
    );

    expect(screen.getByText("a")).toBeTruthy();
    expect(screen.getByText("b")).toBeTruthy();
    expect(screen.getByText("c")).toBeTruthy();
    expect(consoleErrorSpy).not.toHaveBeenCalled();

    consoleErrorSpy.mockRestore();
  });
});
