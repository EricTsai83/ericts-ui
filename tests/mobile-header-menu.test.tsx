// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { MobileHeaderMenu } from "@/components/mobile-header-menu";

const navigation = vi.hoisted(() => ({ pathname: "/" }));

vi.mock("next/navigation", () => ({ usePathname: () => navigation.pathname }));

const items = [{ href: "/docs", label: "Docs" }] as const;

const groups = [
  {
    label: "Motion",
    items: [{ href: "/components", label: "Components" }],
  },
  { label: "Styles", items: [{ href: "/facet", label: "Facet" }] },
] as const;

function openMenu(pathname: string) {
  navigation.pathname = pathname;
  render(<MobileHeaderMenu items={items} groups={groups} />);
  fireEvent.click(screen.getByRole("button"));
}

afterEach(() => {
  cleanup();
  navigation.pathname = "/";
});

describe("MobileHeaderMenu", () => {
  it("keeps a top-level section highlighted on its child routes", () => {
    openMenu("/components/button");

    expect(
      screen
        .getByRole("link", { name: "Components" })
        .getAttribute("aria-current"),
    ).toBe("location");
    expect(
      screen.getByRole("link", { name: "Docs" }).hasAttribute("aria-current"),
    ).toBe(false);
  });

  it("keeps Home exact so it does not match every route", () => {
    openMenu("/components/button");

    expect(
      screen.getByRole("link", { name: "Home" }).hasAttribute("aria-current"),
    ).toBe(false);
  });

  it("keeps document articles out of the top-level menu", () => {
    openMenu("/docs/installation");

    expect(screen.queryByRole("link", { name: "Installation" })).toBeNull();
    expect(
      screen.getByRole("link", { name: "Docs" }).getAttribute("aria-current"),
    ).toBe("location");
  });

  it("lists each line under its own heading", () => {
    openMenu("/hooks");

    expect(screen.getByText("Motion")).toBeTruthy();
    expect(screen.getByText("Styles")).toBeTruthy();
  });

  it("lists the styles under their own heading, current on their routes", () => {
    openMenu("/facet/components");

    expect(screen.getByText("Styles")).toBeTruthy();
    expect(
      screen.getByRole("link", { name: "Facet" }).getAttribute("aria-current"),
    ).toBe("location");
  });

  it("lists a section's pages under their headings, each matched exactly", () => {
    navigation.pathname = "/facet/components";
    render(
      <MobileHeaderMenu
        items={[]}
        groups={groups.slice(1)}
        sections={[
          {
            label: "Getting started",
            items: [
              { href: "/facet", label: "Introduction" },
              { href: "/facet/components", label: "Components" },
            ],
          },
          {
            label: "Actions",
            items: [
              { href: "/facet/components/facet-button", label: "Button" },
            ],
          },
        ]}
      />,
    );
    fireEvent.click(screen.getByRole("button"));

    expect(screen.getByText("Getting started")).toBeTruthy();
    expect(screen.getByText("Actions")).toBeTruthy();
    expect(
      screen
        .getByRole("link", { name: "Components" })
        .getAttribute("aria-current"),
    ).toBe("page");
    // Exact matching: the section's root is not current on its child pages.
    expect(
      screen
        .getByRole("link", { name: "Introduction" })
        .hasAttribute("aria-current"),
    ).toBe(false);
  });
});
