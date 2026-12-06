import { describe, expect, it, vi } from "vitest";

import { getRegistryItem, getRegistryItemsByCategory } from "@/lib/registry";
import { getStaticRegistryBrowseModel } from "@/lib/registry-browse.server";
import { getRegistryDisplayItems } from "@/lib/registry-display";
import { generateRegistryItemStaticParams } from "@/lib/registry-item-page";
import {
  getRegistryStyleFromFiles,
  getRegistryStylePathPrefix,
} from "@/lib/registry-style";

vi.mock("server-only", () => ({}));

const facetComponents = ["facet-button", "facet-plate"];

describe("registry styles", () => {
  it("reads an item's style from its source directory", () => {
    expect(
      getRegistryStyleFromFiles([
        { path: "registry/facet/ui/facet-button.tsx" },
      ]),
    ).toBe("facet");
    expect(
      getRegistryStyleFromFiles([{ path: "registry/base/ui/timer.tsx" }]),
    ).toBe("base");
    expect(getRegistryStyleFromFiles(undefined)).toBe("base");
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
