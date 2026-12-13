// @vitest-environment jsdom
import type { ComponentProps, MouseEvent } from "react";
import { cleanup, fireEvent, render } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import type { FacetNavGroup } from "@/lib/facet-site-nav.server";
import { FacetSidebar } from "@/components/facet-sidebar";

const navigation = vi.hoisted(() => ({
  pathname: "/facet/toggle",
  prefetch: vi.fn(),
  linkPrefetch: [] as unknown[],
}));

vi.mock("next/navigation", () => ({
  usePathname: () => navigation.pathname,
  useRouter: () => ({ prefetch: navigation.prefetch }),
}));

vi.mock("next/link", async () => {
  const { createElement } = await import("react");

  return {
    // The router takes the click over; jsdom must not try to navigate.
    default: ({
      onClick,
      prefetch,
      ...props
    }: ComponentProps<"a"> & { prefetch?: unknown }) => {
      navigation.linkPrefetch.push(prefetch);

      return createElement("a", {
        ...props,
        onClick: (event: MouseEvent<HTMLAnchorElement>) => {
          onClick?.(event);
          event.preventDefault();
        },
      });
    },
    useLinkStatus: () => ({ pending: false }),
  };
});

afterEach(() => {
  cleanup();
  navigation.pathname = "/facet/toggle";
  navigation.prefetch.mockReset();
  navigation.linkPrefetch = [];
});

const groups: FacetNavGroup[] = [
  {
    label: "Getting started",
    items: [
      { href: "/facet", label: "Introduction" },
      { href: "/facet/components", label: "Components" },
    ],
  },
  {
    label: "Form",
    items: [
      { href: "/facet/checkbox", label: "Checkbox" },
      { href: "/facet/input", label: "Input" },
      { href: "/facet/toggle", label: "Toggle" },
    ],
  },
];

function tiles(container: HTMLElement) {
  return [...container.querySelectorAll<HTMLElement>('li[aria-hidden="true"]')];
}

function tileIn(container: HTMLElement, groupLabel: string) {
  const group = [...container.querySelectorAll("p")].find(
    (p) => p.textContent === groupLabel,
  )?.parentElement;

  return group?.querySelector<HTMLElement>('li[aria-hidden="true"]') ?? null;
}

describe("FacetSidebar", () => {
  it("raises one tile, on the row of the page being read", () => {
    const { container, getByRole } = render(<FacetSidebar groups={groups} />);

    expect(tiles(container)).toHaveLength(1);
    expect(
      tileIn(container, "Form")?.style.getPropertyValue("--active-index"),
    ).toBe("2");
    expect(
      getByRole("link", { name: "Toggle" }).getAttribute("aria-current"),
    ).toBe("page");
  });

  it("moves the tile within a group on the click, before the page arrives", () => {
    const { container, getByRole } = render(<FacetSidebar groups={groups} />);

    fireEvent.click(getByRole("link", { name: "Checkbox" }));

    expect(
      tileIn(container, "Form")?.style.getPropertyValue("--active-index"),
    ).toBe("0");
  });

  it("moves the tile to the group of the page clicked", () => {
    const { container, getByRole } = render(<FacetSidebar groups={groups} />);

    fireEvent.click(getByRole("link", { name: "Components" }));

    expect(tiles(container)).toHaveLength(1);
    expect(tileIn(container, "Form")).toBeNull();
    expect(
      tileIn(container, "Getting started")?.style.getPropertyValue(
        "--active-index",
      ),
    ).toBe("1");
  });

  it("raises no tile when no link matches the page", () => {
    navigation.pathname = "/elsewhere";
    const { container } = render(<FacetSidebar groups={groups} />);

    expect(tiles(container)).toHaveLength(0);
  });

  it("prefetches a page when its row is pointed at, not when it is shown", () => {
    const { getByRole } = render(<FacetSidebar groups={groups} />);

    // In view, Next would prefetch every page of the section on each load.
    expect(navigation.linkPrefetch.length).toBeGreaterThan(0);
    expect(navigation.linkPrefetch.every((value) => value === false)).toBe(
      true,
    );
    expect(navigation.prefetch).not.toHaveBeenCalled();

    fireEvent.mouseEnter(getByRole("link", { name: "Input" }));

    expect(navigation.prefetch).toHaveBeenCalledWith("/facet/input");
  });
});
