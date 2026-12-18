// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { Checkbox } from "@/registry/facet/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/registry/facet/ui/radio-group";
import { Switch } from "@/registry/facet/ui/switch";

afterEach(cleanup);

// Base UI renders these controls as a <span> with a role, not a <button>, so a
// global `button { cursor: pointer }` rule never reaches them: each carries its
// own pointer, and gives it up when it cannot be changed.
describe("Facet control cursor", () => {
  it.each([
    ["switch", () => <Switch aria-label="Wi-Fi" />],
    ["checkbox", () => <Checkbox aria-label="Accept" />],
    [
      "radio",
      () => (
        <RadioGroup aria-label="Plan">
          <RadioGroupItem value="pro" aria-label="Pro" />
        </RadioGroup>
      ),
    ],
  ] as const)("shows a pointer on a %s", (role, renderControl) => {
    render(renderControl());
    const control = screen.getByRole(role);

    expect(control.tagName).not.toBe("BUTTON");
    expect(control.className).toContain("cursor-pointer");
    expect(control.className).toContain("data-disabled:cursor-not-allowed");
    expect(control.className).toContain("data-readonly:cursor-default");
  });
});
