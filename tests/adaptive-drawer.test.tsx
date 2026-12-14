// @vitest-environment jsdom
import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
} from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { AdaptiveDrawer } from "@/registry/base/ui/adaptive-drawer";

beforeEach(() => {
  vi.stubGlobal(
    "matchMedia",
    vi.fn(
      () =>
        ({
          matches: false,
          media: "",
          onchange: null,
          addEventListener: vi.fn(),
          removeEventListener: vi.fn(),
          addListener: vi.fn(),
          removeListener: vi.fn(),
          dispatchEvent: vi.fn(() => true),
        }) as MediaQueryList,
    ),
  );
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe("AdaptiveDrawer", () => {
  it("moves focus to the new panel's heading when a panel switches", () => {
    render(
      <AdaptiveDrawer
        defaultOpen
        trigger={null}
        panels={[
          {
            id: "start",
            title: "Start",
            content: ({ setPanel }) => (
              <button type="button" onClick={() => setPanel("next")}>
                Continue
              </button>
            ),
          },
          { id: "next", title: "Next step", content: <p>Done</p> },
        ]}
      />,
    );

    const button = screen.getByRole("button", { name: "Continue" });
    button.focus();
    act(() => {
      fireEvent.click(button);
    });

    const heading = screen.getByRole("heading", { name: "Next step" });
    expect(document.activeElement).toBe(heading);
    expect(heading.getAttribute("tabindex")).toBe("-1");
  });
});
