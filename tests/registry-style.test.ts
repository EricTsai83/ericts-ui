import { describe, expect, it, vi } from "vitest";

import { getRegistryItem, getRegistryItemsByCategory } from "@/lib/registry";
import { getStaticRegistryBrowseModel } from "@/lib/registry-browse.server";
import { getRegistryDisplayItems } from "@/lib/registry-display";
import {
  getRegistryStyle,
  getRegistryStylePathPrefix,
  getStyleLocalTitle,
} from "@/lib/registry-style";
import { generateRegistryItemStaticParams } from "@/components/registry-item-page/data";

vi.mock("server-only", () => ({}));

const facetComponents = [
  "facet-alert",
  "facet-badge",
  "facet-button",
  "facet-card",
  "facet-checkbox",
  "facet-dialog",
  "facet-dropdown-menu",
  "facet-input",
  "facet-kbd",
  "facet-popover",
  "facet-radio-group",
  "facet-select",
  "facet-separator",
  "facet-sonner",
  "facet-switch",
  "facet-tabs",
  "facet-textarea",
  "facet-toggle",
  "facet-toggle-group",
  "facet-tooltip",
];

describe("registry styles", () => {
  it("reads an item's style from its source directory", () => {
    expect(
      getRegistryStyle({
        name: "facet-button",
        files: [{ path: "registry/facet/ui/button.tsx" }],
      }),
    ).toBe("facet");
    expect(
      getRegistryStyle({
        name: "timer",
        files: [{ path: "registry/base/ui/timer.tsx" }],
      }),
    ).toBe("base");
  });

  it("reads a file-less theme's style from its name", () => {
    expect(getRegistryStyle({ name: "facet-theme" })).toBe("facet");
    expect(getRegistryStyle({ name: "anything" })).toBe("base");
    expect(getRegistryItem("facet-theme")?.style).toBe("facet");
  });

  it("mounts every style but base under its own path", () => {
    expect(getRegistryStylePathPrefix("base")).toBe("");
    expect(getRegistryStylePathPrefix("facet")).toBe("/facet");
  });

  it("links Facet items into the Facet section", () => {
    for (const name of facetComponents) {
      const item = getRegistryItem(name);

      expect(item?.style).toBe("facet");
      expect(item?.href).toBe(`/facet/components/${name}`);
    }

    expect(getRegistryItem("timer")?.href).toBe("/components/timer");
  });

  it("keeps Facet items out of every base listing", () => {
    const baseNames = [
      ...getRegistryItemsByCategory("ui").map((item) => item.name),
      ...getRegistryDisplayItems().map((item) => item.name),
      ...generateRegistryItemStaticParams("component").map(({ name }) => name),
      ...getStaticRegistryBrowseModel("component").listPlan.sequences
        .alphabetical,
    ];

    for (const name of facetComponents) {
      expect(baseNames).not.toContain(name);
    }
  });

  it("lists only Facet items in the Facet section", () => {
    expect(
      getRegistryDisplayItems("component", "facet")
        .map((item) => item.name)
        .sort(),
    ).toEqual(facetComponents);
    expect(
      generateRegistryItemStaticParams("component", "facet")
        .map(({ name }) => name)
        .sort(),
    ).toEqual(facetComponents);
  });

  it("gives Facet items no fullscreen tour link", () => {
    for (const item of getRegistryDisplayItems(undefined, "facet")) {
      expect(item.viewHref).toBe("");
    }
  });
});

describe("getStyleLocalTitle", () => {
  it("drops the style's own prefix inside its section, and nothing else", () => {
    expect(getStyleLocalTitle("Facet Button", "facet")).toBe("Button");
    expect(getStyleLocalTitle("Faceted Grid", "facet")).toBe("Faceted Grid");
    expect(getStyleLocalTitle("Facet Button", "base")).toBe("Facet Button");
  });
});
