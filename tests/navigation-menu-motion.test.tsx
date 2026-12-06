// @vitest-environment jsdom
import { cleanup, render } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/registry/base/ui/navigation-menu";

afterEach(cleanup);

function renderOpenMenu() {
  render(
    <NavigationMenu defaultValue="styles">
      <NavigationMenuList>
        <NavigationMenuItem value="styles">
          <NavigationMenuTrigger>Styles</NavigationMenuTrigger>
          <NavigationMenuContent>
            <NavigationMenuLink href="/facet">Facet</NavigationMenuLink>
          </NavigationMenuContent>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>,
  );

  const slot = (name: string) => {
    const element = document.querySelector<HTMLElement>(
      `[data-slot="navigation-menu-${name}"]`,
    );

    if (!element) {
      throw new Error(`navigation-menu-${name} did not render`);
    }

    return element.className.split(/\s+/);
  };

  return { popup: slot("popup"), content: slot("content") };
}

/** The `transition-[…]` property list, e.g. ["opacity", "scale"]. */
function transitioned(classes: string[]) {
  const list = classes.find((name) => name.startsWith("transition-["));

  return list?.slice("transition-[".length, -1).split(",") ?? [];
}

/** The utilities a starting or ending style sets, without their variants. */
function animatedUtilities(classes: string[]) {
  return classes
    .filter((name) => /data-(starting|ending)-style:/.test(name))
    .map((name) => name.split(":").at(-1) ?? "");
}

describe("NavigationMenu motion", () => {
  it("fades the popup in on open, without a second fade on the content", () => {
    const { content } = renderOpenMenu();
    const entering = content.filter((name) =>
      name.includes("data-starting-style:"),
    );

    expect(entering.length).toBeGreaterThan(0);
    for (const name of entering) {
      expect(name).toContain("data-activation-direction:");
    }
  });

  it("keeps the content's exit fade, so it stays mounted while the popup fades out", () => {
    const { content } = renderOpenMenu();

    expect(content).toContain("motion-safe:data-ending-style:opacity-0");
  });

  it("transitions every property its starting and ending styles set", () => {
    const { popup, content } = renderOpenMenu();

    for (const classes of [popup, content]) {
      const properties = transitioned(classes);

      for (const utility of animatedUtilities(classes)) {
        const property = utility.split("-")[0];
        expect(properties, utility).toContain(property);
      }
    }
  });

  it("only animates when the reader allows motion", () => {
    const { popup, content } = renderOpenMenu();

    for (const name of [...popup, ...content]) {
      if (/data-(starting|ending)-style:/.test(name)) {
        expect(name.startsWith("motion-safe:"), name).toBe(true);
      }
    }
    expect(popup).toContain("motion-reduce:transition-none");
    expect(content).toContain("motion-reduce:transition-none");
  });
});
