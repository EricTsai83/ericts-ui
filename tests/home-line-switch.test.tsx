// @vitest-environment jsdom
import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { HomeLineSwitch } from "@/components/home-line-switch";

vi.mock("@/components/home-styles-page", () => ({
  HomeStylesPage: () => <p>Styles page</p>,
  loadHomeStylesFaces: () => Promise.resolve([]),
}));

function renderSwitch() {
  return render(<HomeLineSwitch motion={<p>Motion page</p>} />);
}

function panel(name: "Motion" | "Styles") {
  const element = document.getElementById(
    `home-line-${name.toLowerCase()}-panel`,
  );
  if (!element) throw new Error(`No ${name} panel`);
  expect(element.getAttribute("role")).toBe("tabpanel");

  return element;
}

beforeEach(() => {
  // jsdom lays nothing out, so every turn looks scrolled past the header.
  vi.spyOn(window, "scrollBy").mockImplementation(() => {});
});

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  window.history.replaceState(null, "", "/");
});

describe("HomeLineSwitch", () => {
  it("opens on Motion and leaves the Styles page unloaded", () => {
    renderSwitch();

    expect(
      screen.getByRole("tab", { name: "Motion" }).getAttribute("aria-selected"),
    ).toBe("true");
    expect(panel("Motion").hidden).toBe(false);
    expect(panel("Styles").hidden).toBe(true);
    expect(screen.queryByText(/Styles page/)).toBeNull();
  });

  it("turns to Styles once its page has loaded, and writes the hash", async () => {
    renderSwitch();

    fireEvent.click(screen.getByRole("tab", { name: "Styles" }));

    await screen.findByText("Styles page");
    expect(panel("Styles").hidden).toBe(false);
    expect(panel("Motion").hidden).toBe(true);
    expect(window.location.hash).toBe("#styles");

    fireEvent.click(screen.getByRole("tab", { name: "Motion" }));

    await waitFor(() => expect(panel("Motion").hidden).toBe(false));
    expect(window.location.hash).toBe("");
  });

  it("selects the tab on the press, before the page has turned", async () => {
    renderSwitch();

    fireEvent.click(screen.getByRole("tab", { name: "Styles" }));

    // The page is still waiting on its chunk; the tab is not.
    expect(
      screen.getByRole("tab", { name: "Styles" }).getAttribute("aria-selected"),
    ).toBe("true");
    expect(panel("Motion").hidden).toBe(false);

    await waitFor(() => expect(panel("Styles").hidden).toBe(false));
  });

  it("stays on the page showing when a press is taken back mid-turn", async () => {
    renderSwitch();

    fireEvent.click(screen.getByRole("tab", { name: "Styles" }));
    fireEvent.click(screen.getByRole("tab", { name: "Motion" }));

    // Let the Styles chunk settle; the turn it was loading for is over.
    await act(() => new Promise((resolve) => setTimeout(resolve, 20)));
    expect(
      screen.getByRole("tab", { name: "Motion" }).getAttribute("aria-selected"),
    ).toBe("true");
    expect(panel("Motion").hidden).toBe(false);
    expect(panel("Styles").hidden).toBe(true);
    expect(window.location.hash).toBe("");
  });

  it("opens on Styles from a #styles link", async () => {
    window.history.replaceState(null, "", "/#styles");

    renderSwitch();

    expect(panel("Styles").hidden).toBe(false);
    expect(panel("Motion").hidden).toBe(true);
    await screen.findByText("Styles page");
  });

  it("moves between pages with the arrow keys", async () => {
    renderSwitch();

    fireEvent.keyDown(screen.getByRole("tab", { name: "Motion" }), {
      key: "ArrowRight",
    });

    await waitFor(() => expect(panel("Styles").hidden).toBe(false));
    expect(document.activeElement).toBe(
      screen.getByRole("tab", { name: "Styles" }),
    );
  });

  it("ties each tab to the panel it shows", () => {
    renderSwitch();

    for (const name of ["Motion", "Styles"] as const) {
      const tab = screen.getByRole("tab", { name });

      expect(tab.getAttribute("aria-controls")).toBe(panel(name).id);
    }
  });
});
