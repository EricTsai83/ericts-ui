// @vitest-environment jsdom
import { createRef } from "react";
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { FacetButton } from "@/registry/facet/ui/facet-button";
import { FacetPlate } from "@/registry/facet/ui/facet-plate";

const reducedMotion = vi.hoisted(() => ({ value: false }));

// Motion reads the media query once per page, so the preference is mocked at
// the hook rather than through matchMedia.
vi.mock("motion/react", async (importOriginal) => ({
  ...(await importOriginal<typeof import("motion/react")>()),
  useReducedMotion: () => reducedMotion.value,
}));

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  reducedMotion.value = false;
});

describe("FacetButton", () => {
  it("forwards ref to the button and defaults to a non-submitting button", () => {
    const ref = createRef<HTMLButtonElement>();

    render(<FacetButton ref={ref}>Download</FacetButton>);

    const button = screen.getByRole("button", { name: "Download" });

    expect(ref.current).toBe(button);
    expect(button.getAttribute("type")).toBe("button");
    expect(button.getAttribute("data-variant")).toBe("default");
  });

  it("draws its solid as decoration outside the accessible name", () => {
    const { container } = render(
      <FacetButton variant="secondary">Settings</FacetButton>,
    );
    const solid = container.querySelector("[data-slot='facet-solid']");

    expect(solid?.getAttribute("aria-hidden")).toBe("true");
    expect(solid?.getAttribute("data-tone")).toBe("neutral");
    expect(screen.getByRole("button").textContent).toBe("Settings");
  });

  it("closes filled keys with a wedge and gives unfilled ones a face", () => {
    const wedge = "[data-slot='facet-button-wedge']";
    const fill = "[data-slot='facet-button-fill']";
    const { container: filled } = render(<FacetButton>Save</FacetButton>);
    const { container: outline } = render(
      <FacetButton variant="outline">Share</FacetButton>,
    );
    const { container: link } = render(
      <FacetButton variant="link">Docs</FacetButton>,
    );

    expect(filled.querySelector(wedge)).toBeTruthy();
    expect(outline.querySelector(wedge)).toBeNull();
    expect(outline.querySelector(fill)).toBeTruthy();
    expect(link.querySelector("[data-slot='facet-solid']")).toBeNull();
  });
});

describe("FacetPlate", () => {
  it("forwards ref to its root node", () => {
    const ref = createRef<HTMLDivElement>();
    const { container } = render(<FacetPlate ref={ref}>Body</FacetPlate>);

    expect(ref.current).toBe(container.firstElementChild);
  });

  it("renders open, with no clip, when it does not unfold", () => {
    const { container } = render(<FacetPlate>Body</FacetPlate>);
    const root = container.firstElementChild as HTMLElement;

    expect(root.style.clipPath).toBe("");
    expect(root.style.opacity).toBe("");
  });

  it("starts folded at its lit corner when it unfolds", () => {
    const { container } = render(<FacetPlate unfold="mount">Body</FacetPlate>);
    const root = container.firstElementChild as HTMLElement;
    const reveal = root.querySelector<HTMLElement>(
      "[data-slot='facet-plate-reveal']",
    );

    expect(root.style.opacity).toBe("0");
    expect(reveal?.style.clipPath).toContain("polygon(0% 0%, 0% 0%, 0% 0%)");
  });

  it("never clips the plate itself, so it can be observed into view", () => {
    const observe = vi.fn();

    vi.stubGlobal(
      "IntersectionObserver",
      class {
        observe = observe;
        unobserve = vi.fn();
        disconnect = vi.fn();
      },
    );

    const { container } = render(
      <FacetPlate unfold="in-view">Body</FacetPlate>,
    );
    const root = container.firstElementChild as HTMLElement;

    expect(observe).toHaveBeenCalledWith(root);
    expect(root.style.clipPath).toBe("");
  });

  it("shows the plate as it is under reduced motion", () => {
    reducedMotion.value = true;

    const { container } = render(
      <FacetPlate unfold="in-view">Body</FacetPlate>,
    );
    const root = container.firstElementChild as HTMLElement;
    const reveal = root.querySelector<HTMLElement>(
      "[data-slot='facet-plate-reveal']",
    );

    expect(root.style.opacity).toBe("");
    expect(reveal?.style.clipPath).toBe("");
  });
});
