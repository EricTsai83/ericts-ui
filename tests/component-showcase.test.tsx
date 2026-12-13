// @vitest-environment jsdom
import {
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { ComponentShowcase } from "@/components/component-showcase";

vi.mock("next/dynamic", () => ({
  default: () => {
    function DynamicPreview() {
      return null;
    }

    return DynamicPreview;
  },
}));

afterEach(() => {
  cleanup();
  window.localStorage.clear();
  window.history.replaceState(null, "", "/");
});

describe("ComponentShowcase manual installation", () => {
  it("carries the list arrangement from the detail URL into fullscreen", () => {
    window.history.replaceState(
      null,
      "",
      "/components/example-item#order=category",
    );
    render(
      <ComponentShowcase
        name="example-item"
        codeVariants={[]}
        targetPath="components/ui/example-item.tsx"
        fullscreenHref="/view/base/example-item"
      />,
    );
    const links = screen.getAllByRole("link", { name: "Open fullscreen demo" });
    expect(links.length).toBeGreaterThan(0);
    for (const link of links)
      expect(link.getAttribute("href")).toBe(
        "/view/base/example-item#order=category",
      );
  });

  it("keeps the package manager picker attached to manual command blocks", () => {
    render(
      <ComponentShowcase
        name="example-item"
        codeVariants={[]}
        targetPath="components/ui/example-item.tsx"
        registryDependencies={["button"]}
        dependencies={["motion"]}
      />,
    );

    fireEvent.click(screen.getByRole("tab", { name: "Manual" }));

    const packageManagerTabLists = screen.getAllByRole("tablist", {
      name: "Manual install package manager",
    });

    expect(packageManagerTabLists).toHaveLength(2);

    fireEvent.click(
      within(packageManagerTabLists[0]).getByRole("tab", { name: "npm" }),
    );

    expect(
      within(packageManagerTabLists[0])
        .getByRole("tab", { name: "npm" })
        .getAttribute("aria-selected"),
    ).toBe("true");
    expect(
      within(packageManagerTabLists[1])
        .getByRole("tab", { name: "npm" })
        .getAttribute("aria-selected"),
    ).toBe("true");
    expect(screen.getByText("npx shadcn@latest add button")).toBeTruthy();
    expect(screen.getByText("npm install motion")).toBeTruthy();
  });

  it("guides CSS-only installs through manual copy steps", () => {
    render(
      <ComponentShowcase
        name="example-item"
        codeVariants={[
          {
            value: "motion",
            label: "Motion",
            files: [
              {
                name: "example-item.tsx",
                language: "tsx",
                source: "export function ExampleItem() { return null; }",
              },
              {
                name: "icon-swap.tsx",
                language: "tsx",
                source: "export function IconSwap() { return null; }",
              },
            ],
          },
          {
            value: "css-only",
            label: "CSS only",
            files: [
              {
                name: "example-item.css",
                language: "css",
                source: ".example-item {}",
              },
              {
                name: "example-item.tsx",
                language: "tsx",
                source: "import './example-item.css';",
              },
            ],
          },
        ]}
        targetPath="components/ui/example-item.tsx"
        registryDependencies={[
          "button",
          "https://ui.ericts.com/r/icon-swap.json",
        ]}
        dependencies={["motion", "lucide-react"]}
      />,
    );

    expect(
      screen.getByText(
        "This command installs the Motion version. For CSS-only, use Manual and select the CSS only code variant.",
      ),
    ).toBeTruthy();

    fireEvent.click(screen.getByRole("tab", { name: "Manual" }));

    // Linked registry items ship Motion files, so the CSS-only path gets its
    // own filtered command that skips them.
    expect(
      screen.getByText(
        "The command below installs the Motion version of the linked registry items. For CSS-only, their files are created by hand in step 3 instead.",
      ),
    ).toBeTruthy();
    expect(
      screen.getByText(
        "pnpm dlx shadcn@latest add button https://ui.ericts.com/r/icon-swap.json",
      ),
    ).toBeTruthy();
    expect(screen.getByText("pnpm dlx shadcn@latest add button")).toBeTruthy();

    expect(screen.getByText("Copy the source files")).toBeTruthy();
    // The Motion list carries every file in the variant, including linked
    // registry dependency files.
    expect(
      screen.getByText(
        "For the Motion version, create these files and paste in the Motion source.",
      ),
    ).toBeTruthy();
    expect(screen.getByText("components/ui/icon-swap.tsx")).toBeTruthy();
    expect(screen.getAllByText("components/ui/example-item.tsx")).toHaveLength(
      2,
    );
    expect(screen.getByText("components/ui/example-item.css")).toBeTruthy();
    expect(
      screen.getByText("For CSS-only, create these files instead."),
    ).toBeTruthy();
    // Every destination copies its own variant's source, so a file both
    // variants name gets one action in each list.
    expect(
      screen.getAllByRole("button", { name: "Copy example-item.tsx source" }),
    ).toHaveLength(2);
    expect(
      screen.getByRole("button", { name: "Copy example-item.css source" }),
    ).toBeTruthy();
    expect(screen.getByText("pnpm add motion lucide-react")).toBeTruthy();
    expect(screen.getByText("pnpm add lucide-react")).toBeTruthy();
  });

  it("states a dependency step with nothing to run instead of numbering it", () => {
    render(
      <ComponentShowcase
        name="example-item"
        codeVariants={[]}
        targetPath="components/ui/example-item.tsx"
      />,
    );

    fireEvent.click(screen.getByRole("tab", { name: "Manual" }));

    expect(
      screen.getByText("No shadcn/ui primitives or runtime packages to add."),
    ).toBeTruthy();
    expect(screen.queryByText("Install shadcn/ui dependencies")).toBeNull();
    expect(screen.queryByText("Install package dependencies")).toBeNull();
    const steps = screen.getAllByRole("listitem");
    expect(steps[0]?.textContent).toMatch(/^1Copy the source file/);
  });

  it("adds a CSS variables step only for items that need theme variables", () => {
    const source = ":root {\n  --ericts-example: oklch(0.6 0.2 20);\n}\n";
    const { rerender } = render(
      <ComponentShowcase
        name="example-item"
        codeVariants={[]}
        targetPath="components/ui/example-item.tsx"
        cssVariables={{
          name: "globals.css",
          language: "css",
          source,
          highlighted: <pre data-testid="css-variables">{source}</pre>,
        }}
      />,
    );

    fireEvent.click(screen.getByRole("tab", { name: "Manual" }));

    expect(screen.getByText("Add the CSS variables")).toBeTruthy();
    expect(screen.getByTestId("css-variables").textContent).toContain(
      "--ericts-example: oklch(0.6 0.2 20);",
    );

    rerender(
      <ComponentShowcase
        name="example-item"
        codeVariants={[]}
        targetPath="components/ui/example-item.tsx"
      />,
    );

    expect(screen.queryByText("Add the CSS variables")).toBeNull();
    expect(screen.getByText("Copy the source file")).toBeTruthy();
  });
});

describe("ComponentShowcase component guides", () => {
  const navLinkSnippets = [
    {
      name: "sidebar-nav.tsx",
      language: "tsx" as const,
      source: "<NavLink />",
      highlighted: <pre>Sidebar example</pre>,
    },
    {
      name: "match-modes.tsx",
      language: "tsx" as const,
      source: '<NavLink match="prefix" />',
      highlighted: <pre>Match modes example</pre>,
    },
    {
      name: "pending-link.tsx",
      language: "tsx" as const,
      source: "<NavLink>{({ isPending }) => null}</NavLink>",
      highlighted: <pre>Pending example</pre>,
    },
    {
      name: "app/layout.tsx",
      language: "tsx" as const,
      source: "<NavLinkScript />",
      highlighted: <pre>First paint example</pre>,
    },
  ];

  it("renders no guide for an item without one", () => {
    render(
      <ComponentShowcase
        name="example-item"
        codeVariants={[]}
        targetPath="components/ui/example-item.tsx"
      />,
    );

    expect(screen.queryByText("Why not just next/link?")).toBeNull();
  });

  it("frames NavLink as three navigation-state pain points", () => {
    render(
      <ComponentShowcase
        name="nav-link"
        codeVariants={[]}
        targetPath="components/ui/nav-link.tsx"
        guideSnippets={navLinkSnippets}
      />,
    );

    for (const heading of [
      "Why not just next/link?",
      "Link does not know if it is the current location",
      "The current page can also belong to a parent section",
      "A slow navigation gives no feedback",
      "State it exposes",
      "Design notes",
    ]) {
      expect(screen.getByRole("heading", { name: heading })).toBeTruthy();
    }

    // The sections the earlier draft padded the page with.
    expect(
      screen.queryByText("How the code maps to those problems"),
    ).toBeNull();
    expect(screen.queryByText("Performance and boundaries")).toBeNull();
    expect(screen.queryByRole("table")).toBeNull();
  });

  it("places each guide snippet by name, not by array order", () => {
    render(
      <ComponentShowcase
        name="nav-link"
        codeVariants={[]}
        targetPath="components/ui/nav-link.tsx"
        guideSnippets={[...navLinkSnippets].reverse()}
      />,
    );

    const sections = [
      ["Link does not know if it is the current location", "Sidebar example"],
      [
        "The current page can also belong to a parent section",
        "Match modes example",
      ],
      ["A slow navigation gives no feedback", "Pending example"],
      ["Design notes", "First paint example"],
    ] as const;

    for (const [heading, snippet] of sections) {
      const article = screen
        .getByRole("heading", { name: heading })
        .closest("article");

      expect(article).not.toBeNull();
      expect(within(article!).getByText(snippet)).toBeTruthy();
    }
  });

  it("keeps guide prose at full contrast and inline code on a muted chip", () => {
    render(
      <ComponentShowcase
        name="nav-link"
        codeVariants={[]}
        targetPath="components/ui/nav-link.tsx"
        guideSnippets={navLinkSnippets}
      />,
    );

    const prose = screen.getByText(/never reports a wait/);

    expect(prose.className).toContain("text-foreground");
    expect(prose.className).not.toContain("text-muted-foreground");
    expect(
      screen
        .getAllByText("usePathname()")
        .every((term) => term.className.includes("bg-muted")),
    ).toBe(true);
  });
});

describe("ComponentShowcase Facet source bar", () => {
  // The well watches its scroller's size for its Wrap key; jsdom has no
  // ResizeObserver.
  beforeEach(() => {
    vi.stubGlobal(
      "ResizeObserver",
      class {
        observe() {}
        unobserve() {}
        disconnect() {}
      },
    );
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("shows the source in the Facet well the page tokenized, not a second highlighting", () => {
    const source = 'export function Example() {\n  return "facet";\n}';
    render(
      <ComponentShowcase
        name="facet-example"
        style="facet"
        codeVariants={[
          {
            value: "motion",
            label: "Motion",
            files: [
              {
                name: "example.tsx",
                language: "tsx",
                source,
                highlighted: <pre data-testid="highlighted">{source}</pre>,
                facetCode: {
                  pre: { className: "shiki", style: {}, tabIndex: 0 },
                  html: '<span class="line" data-testid="well-line">export function Example() {</span>\n<span class="line">  return "facet";</span>\n<span class="line">}</span>',
                },
              },
            ],
          },
        ]}
        targetPath="components/ui/example.tsx"
      />,
    );

    const viewSource = screen.getByRole("button", { name: "View source" });
    expect(viewSource.getAttribute("aria-controls")).toBeNull();

    fireEvent.click(viewSource);

    const sourceId = viewSource.getAttribute("aria-controls");
    expect(sourceId).toBeTruthy();
    const panel = document.getElementById(sourceId ?? "");
    expect(panel).not.toBeNull();
    expect(panel?.querySelector('[data-testid="well-line"]')).not.toBeNull();
    expect(screen.queryByTestId("highlighted")).toBeNull();
    expect(
      within(panel as HTMLElement).getByRole("button", {
        name: "Copy example.tsx",
      }),
    ).toBeTruthy();
  });
});
