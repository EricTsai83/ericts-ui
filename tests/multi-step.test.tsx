// @vitest-environment jsdom
import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
} from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { MultiStep } from "@/registry/base/ui/multi-step";

afterEach(cleanup);

const steps = [
  { id: "one", content: <p>Step one</p> },
  { id: "two", content: <p>Step two</p> },
] as const;

describe("MultiStep", () => {
  it("keeps focus on an action that its own press disables", () => {
    render(<MultiStep steps={steps} defaultStep={1} />);

    const back = screen.getByRole("button", { name: "Back" });
    back.focus();
    act(() => {
      fireEvent.click(back);
    });

    expect(back.getAttribute("aria-disabled")).toBe("true");
    expect(back.hasAttribute("disabled")).toBe(false);
    expect(document.activeElement).toBe(back);

    // Still inert while reported disabled.
    act(() => {
      fireEvent.click(back);
    });
    expect(screen.getByText("Step one")).toBeTruthy();
  });
});
