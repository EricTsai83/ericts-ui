// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import {
  ExpandableTabs,
  type ExpandableTabItem,
} from "@/registry/base/ui/expandable-tabs";

class ResizeObserverMock implements ResizeObserver {
  static instances: ResizeObserverMock[] = [];

  readonly observe = vi.fn<(target: Element) => void>();
  readonly unobserve = vi.fn<(target: Element) => void>();
  readonly disconnect = vi.fn<() => void>();

  constructor() {
    ResizeObserverMock.instances.push(this);
  }

  takeRecords() {
    return [];
  }
}

const originalResizeObserver = globalThis.ResizeObserver;

beforeEach(() => {
  ResizeObserverMock.instances = [];
  globalThis.ResizeObserver = ResizeObserverMock;
});

afterEach(() => {
  cleanup();
  globalThis.ResizeObserver = originalResizeObserver;
  vi.restoreAllMocks();
});

const items: ExpandableTabItem[] = [
  {
    id: "create",
    label: "Create",
    icon: <span aria-hidden="true">+</span>,
    items: [
      { id: "file", label: "New file" },
      { id: "folder", label: "New folder" },
    ],
  },
  {
    id: "settings",
    label: "Settings",
    icon: <span aria-hidden="true">S</span>,
    content: <div>Settings panel</div>,
  },
];

describe("ExpandableTabs", () => {
  it("shares measurement observers without changing panel interaction", () => {
    render(<ExpandableTabs items={items} aria-label="Quick actions" />);

    expect(ResizeObserverMock.instances).toHaveLength(2);
    expect(
      ResizeObserverMock.instances.reduce(
        (count, observer) => count + observer.observe.mock.calls.length,
        0,
      ),
    ).toBe(6);

    const createTab = screen.getByRole("button", { name: "Create" });

    expect(createTab.getAttribute("aria-expanded")).toBe("false");

    fireEvent.click(createTab);

    expect(createTab.getAttribute("aria-expanded")).toBe("true");
    expect(screen.getByRole("menu", { name: "Create" })).toBeTruthy();
    expect(screen.getByRole("menuitem", { name: "New file" })).toBeTruthy();
    expect(screen.getByRole("menuitem", { name: "New folder" })).toBeTruthy();
  });

  it("keeps a controlled value on a disabled tab closed", () => {
    render(
      <ExpandableTabs
        value="settings"
        items={[items[0], { ...items[1], disabled: true }]}
      />,
    );

    expect(screen.queryByRole("group", { name: "Settings" })).toBeNull();
    expect(
      screen
        .getByRole("button", { name: "Settings" })
        .getAttribute("aria-expanded"),
    ).toBe("false");
  });

  it("announces content tabs as disclosures of a group, not dialogs", () => {
    render(<ExpandableTabs items={items} />);
    const settings = screen.getByRole("button", { name: "Settings" });

    expect(settings.hasAttribute("aria-haspopup")).toBe(false);
    fireEvent.click(settings);
    expect(settings.getAttribute("aria-expanded")).toBe("true");
    expect(screen.getByRole("group", { name: "Settings" })).toBeTruthy();
  });

  it("attaches the outside-click listener once per open, not per render", () => {
    const addEventListener = vi.spyOn(document, "addEventListener");
    const renderTabs = () => (
      <ExpandableTabs items={[...items]} value="create" />
    );
    const view = render(renderTabs());
    const pointerdownCount = () =>
      addEventListener.mock.calls.filter(([type]) => type === "pointerdown")
        .length;
    const initial = pointerdownCount();

    view.rerender(renderTabs());
    view.rerender(renderTabs());

    expect(initial).toBe(1);
    expect(pointerdownCount()).toBe(1);
  });

  it("keeps the measuring copies inert and hidden from assistive tech", () => {
    render(<ExpandableTabs items={items} aria-label="Quick actions" />);

    const layer = screen.getByText("Settings panel").closest("[inert]");

    expect(layer).not.toBeNull();
    expect(layer?.getAttribute("aria-hidden")).toBe("true");
    // Only the measuring copy exists while closed; it must not be exposed.
    expect(screen.queryByRole("group", { name: "Settings" })).toBeNull();
  });
});
