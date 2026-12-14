import { readFile } from "node:fs/promises";
import path from "node:path";

import type { ComponentCodeFile, ComponentCodeVariant } from "@/lib/code-model";
import { CompactCodeBlock } from "@/lib/compact-code-block";
import { collectCssOnlyGraph } from "@/lib/css-only-graph";
import {
  getLocalRegistryDependencyName,
  getRegistryItem,
  getRegistryThemeDependencies,
  type RegistryItem,
} from "@/lib/registry";
import { getRegistryCssVariablesSource } from "@/lib/registry-css-vars";
import { getRegistryInstallTarget } from "@/lib/registry-install-command";
import { defaultRegistryStyle } from "@/lib/registry-style";

export type RegistryCodeModel = {
  variants: ComponentCodeVariant[];
  installTarget: string;
  targetPath: string;
  dependencies: string[];
  hasCssOnlyVariant: boolean;
  /**
   * Every style but `base` restyles shadcn's own components under shadcn's
   * file names, so its items install over the copies a project already has.
   */
  replacesShadcnFile: boolean;
  /** Themes the install command names before the item, so their values apply. */
  installWith: string[];
  /** Theme variables a manual install must add; absent when there are none. */
  cssVariables?: ComponentCodeFile;
};

export async function getRegistryCodeModel(
  item: RegistryItem,
): Promise<RegistryCodeModel> {
  // One read per file: the primary file's source comes out of the same read
  // that lists the item's files, and the independent reads run together.
  const [primaryFiles, cssOnlyFiles] = await Promise.all([
    getRegistryItemCodeFiles(item),
    getCssOnlyFiles(item),
  ]);
  const primarySource = getPrimaryRegistrySource(item, primaryFiles);
  const cssVariablesSource = getRegistryCssVariablesSource(item);
  // A Facet item's code is set only in Facet code wells, which its page
  // tokenizes for itself (`highlightFacetWell`), so it is not highlighted
  // here: a second highlighting of the same file would ship in the page's
  // payload and never be shown.
  const highlight = item.style !== "facet";
  const codeFiles = (
    files: ComponentCodeFile[],
    keepCodeBlockStyle: boolean,
  ) => (highlight ? highlightCodeFiles(files, keepCodeBlockStyle) : files);
  const hookUsageFiles =
    item.type === "registry:hook" ? getHookUsageSnippets(item.name) : [];
  const [motionFiles, usageFiles, cssOnlyCodeFiles, cssVariablesFiles] =
    await Promise.all([
      codeFiles(primaryFiles, item.type === "registry:hook"),
      hookUsageFiles.length > 0 ? codeFiles(hookUsageFiles, true) : [],
      cssOnlyFiles.length > 0 ? codeFiles(cssOnlyFiles, false) : [],
      cssVariablesSource
        ? codeFiles(
            [
              {
                name: "globals.css",
                language: "css",
                source: cssVariablesSource,
              },
            ],
            true,
          )
        : [],
    ]);
  const variants: ComponentCodeVariant[] = [
    {
      value: "motion",
      label: getPrimaryVariantLabel(item, primarySource),
      files: motionFiles,
    },
  ];

  if (usageFiles.length > 0) {
    variants.push({ value: "usage", label: "Usage", files: usageFiles });
  }

  if (cssOnlyCodeFiles.length > 0) {
    variants.push({
      value: "css-only",
      label: "CSS only",
      files: cssOnlyCodeFiles,
    });
  }

  return {
    variants,
    installTarget: getRegistryInstallTarget(item.name),
    targetPath: getRegistryItemTargetPath(item),
    dependencies: item.dependencies ?? [],
    hasCssOnlyVariant: cssOnlyFiles.length > 0,
    replacesShadcnFile:
      item.style !== defaultRegistryStyle && (item.files?.length ?? 0) > 0,
    installWith: getRegistryThemeDependencies(item),
    cssVariables: cssVariablesFiles[0],
  };
}

export async function getRegistryMotionApiSnippets(name: string) {
  if (name !== "use-reduced-motion") {
    return [];
  }

  return highlightCodeFiles(motionApiReducedMotionSnippets, true);
}

export async function getRegistryGuideSnippets(name: string) {
  return highlightCodeFiles(registryGuideSnippets[name] ?? [], true);
}

function getCodeLanguage(filePath: string): ComponentCodeFile["language"] {
  if (filePath.endsWith(".css")) {
    return "css";
  }

  if (filePath.endsWith(".ts")) {
    return "ts";
  }

  return "tsx";
}

/**
 * The primary file's source, from the files `getRegistryItemCodeFiles` already
 * read: its own files come first, named by their target, so the file is not
 * read a second time.
 */
function getPrimaryRegistrySource(
  item: RegistryItem,
  files: ComponentCodeFile[],
) {
  const file = getPrimaryRegistryFile(item);

  if (!file || !file.path.startsWith("registry/")) {
    return "";
  }

  const fileName = path.basename(file.target ?? file.path);

  return files.find((entry) => entry.name === fileName)?.source ?? "";
}

async function getRegistryItemCodeFiles(
  item: RegistryItem,
  visited: Set<string> = new Set([item.name]),
): Promise<ComponentCodeVariant["files"]> {
  const ownFiles = await Promise.all(
    (item.files ?? []).map(async (file) => {
      const registryPath = file.path.replace(/^registry\//, "");

      if (registryPath === file.path) {
        return undefined;
      }

      const source = await readOptionalFile(
        path.join(process.cwd(), "registry", registryPath),
      );

      if (!source) {
        return undefined;
      }

      const fileName = path.basename(file.target ?? file.path);

      return {
        name: fileName,
        language: getCodeLanguage(fileName),
        source,
      };
    }),
  );

  // Items linked through registryDependencies URLs are part of this item's
  // source (their files are imported as siblings), so the code panel and the
  // manual install steps must show them too.
  const dependencyFiles: ComponentCodeFile[] = [];

  for (const dependency of item.registryDependencies ?? []) {
    const dependencyName = getLocalRegistryDependencyName(dependency);

    if (!dependencyName || visited.has(dependencyName)) continue;

    visited.add(dependencyName);
    const dependencyItem = getRegistryItem(dependencyName);

    if (dependencyItem) {
      dependencyFiles.push(
        ...(await getRegistryItemCodeFiles(dependencyItem, visited)),
      );
    }
  }

  const files = [
    ...ownFiles.filter((file): file is ComponentCodeFile => Boolean(file)),
    ...dependencyFiles,
  ];

  return files.filter(
    (file, index) =>
      files.findIndex((other) => other.name === file.name) === index,
  );
}

async function getCssOnlyFiles(
  item: RegistryItem,
): Promise<ComponentCodeVariant["files"]> {
  const cssOnlyPath = path.join(process.cwd(), "registry/base/css-only");
  const graph = await collectCssOnlyGraph(item.name, (fileName: string) =>
    readOptionalFile(path.join(cssOnlyPath, fileName)),
  );
  const files = [...graph].map(([name, source]): ComponentCodeFile => ({
    name,
    language: getCodeLanguage(name),
    source,
  }));

  if (
    !graph.has(`${item.name}.tsx`) ||
    !files.some((file) => file.language === "css")
  ) {
    return [];
  }

  return files;
}

async function highlightCodeFiles(
  files: ComponentCodeFile[],
  keepCodeBlockStyle = false,
): Promise<ComponentCodeFile[]> {
  return Promise.all(
    files.map(async (file) => ({
      ...file,
      highlighted: await CompactCodeBlock({
        code: file.source.trimEnd(),
        lang: file.language,
        codeblock: keepCodeBlockStyle
          ? {
              title: file.name,
              "data-line-numbers": true,
            }
          : {
              allowCopy: false,
              className: "rounded-none border-0 bg-transparent shadow-none",
              "data-line-numbers": true,
              viewportProps: {
                className: "max-h-72 py-4",
              },
            },
      }),
    })),
  );
}

async function readOptionalFile(filePath: string) {
  try {
    return await readFile(filePath, "utf8");
  } catch {
    return "";
  }
}

function getRegistryItemTargetPath(item: RegistryItem) {
  const file = getPrimaryRegistryFile(item);

  return toDefaultAliasPath(file?.target ?? `@ui/${item.name}.tsx`);
}

/**
 * Registry targets use shadcn alias prefixes (`@ui/`, `@hooks/`) so the CLI
 * honors each project's `components.json` aliases. Manual install copy shows
 * the default location those aliases resolve to.
 */
const defaultAliasPaths: Record<string, string> = {
  "@components/": "components/",
  "@hooks/": "hooks/",
  "@lib/": "lib/",
  "@ui/": "components/ui/",
};

function toDefaultAliasPath(target: string) {
  for (const [alias, directory] of Object.entries(defaultAliasPaths)) {
    if (target.startsWith(alias)) {
      return `${directory}${target.slice(alias.length)}`;
    }
  }

  return target;
}

function getPrimaryVariantLabel(item: RegistryItem, source: string) {
  if (item.type === "registry:hook") {
    return "Custom hook";
  }

  if (
    source.includes("motion/react") ||
    item.dependencies?.includes("motion")
  ) {
    return "Motion";
  }

  if (item.files?.some((file) => file.target?.endsWith(".css"))) {
    return "CSS";
  }

  return "React";
}

function getPrimaryRegistryFile(item: RegistryItem) {
  return item.files?.find((entry) =>
    ["registry:ui", "registry:hook", "registry:block"].includes(entry.type),
  );
}

function getHookUsageSnippets(name: string) {
  return hookUsageSnippets[name] ?? [];
}

const hookUsageSnippets: Record<string, ComponentCodeFile[]> = {
  "use-swipe-navigation": [
    {
      name: "swipe-pages.tsx",
      language: "tsx",
      source: `"use client";

import { useCallback, useRef, useState } from "react";

import {
  type SwipeNavigationProgress,
  useSwipeNavigation,
} from "@/hooks/use-swipe-navigation";

const pages = ["Overview", "Activity", "Settings"];

export function SwipePages() {
  const [activeIndex, setActiveIndex] = useState(0);
  const swipeProgressRef = useRef<HTMLOutputElement>(null);

  const previous = useCallback(() => {
    setActiveIndex((index) => Math.max(0, index - 1));
  }, []);

  const next = useCallback(() => {
    setActiveIndex((index) => Math.min(pages.length - 1, index + 1));
  }, []);

  const reportSwipeProgress = useCallback(
    (swipe: SwipeNavigationProgress | null) => {
      if (!swipeProgressRef.current) return;

      swipeProgressRef.current.textContent = swipe
        ? "Swipe " + Math.round(swipe.progress * 100) + "%"
        : "Ready";
    },
    [],
  );

  const swipeRef = useSwipeNavigation<HTMLDivElement>({
    onPrevious: previous,
    onNext: next,
    hasPrevious: activeIndex > 0,
    hasNext: activeIndex < pages.length - 1,
    ignoreOwnedGestures: true,
    // Tune how far the surface follows the finger.
    feedback: {
      distance: 40,
      resistance: 0.45,
    },
    onSwipeProgress: reportSwipeProgress,
  });

  return (
    <section>
      <div className="flex items-center justify-between">
        <button onClick={previous} disabled={activeIndex === 0}>
          Previous
        </button>
        <span>{activeIndex + 1} of {pages.length}</span>
        <button
          onClick={next}
          disabled={activeIndex === pages.length - 1}
        >
          Next
        </button>
      </div>

      <output ref={swipeProgressRef} aria-live="polite">
        Ready
      </output>

      <div ref={swipeRef} className="min-h-64 p-6">
        <h2>{pages[activeIndex]}</h2>

        {/* Inputs, sliders, horizontal scrollers, and explicitly marked
            regions keep their own horizontal gestures. */}
        <input type="range" aria-label="Volume" />
        <div data-swipe-navigation="ignore">Your draggable control</div>
      </div>
    </section>
  );
}`,
    },
  ],
  "use-scroll-progress": [
    {
      name: "scroll-progress-meter.tsx",
      language: "tsx",
      source: `"use client";

import { useCallback, useRef } from "react";

import { useScrollProgress } from "@/hooks/use-scroll-progress";

export function ScrollProgressMeter() {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const meterRef = useRef<HTMLDivElement>(null);

  const updateProgress = useCallback((progress: number) => {
    meterRef.current?.style.setProperty("--progress", String(progress));
  }, []);

  useScrollProgress({
    containerRef,
    trackRef,
    distance: 2,
    smoothing: 0.08,
    onProgress: updateProgress,
  });

  return (
    <div ref={containerRef} className="h-80 overflow-y-auto">
      <div ref={trackRef} className="relative h-[960px]">
        <div className="sticky top-0 h-80 p-8">
          <div className="h-1 overflow-hidden rounded-full bg-muted">
            <div
              ref={meterRef}
              className="h-full origin-left scale-x-(--progress) bg-primary"
              style={{ "--progress": 0 } as React.CSSProperties}
            />
          </div>
        </div>
      </div>
    </div>
  );
}`,
    },
  ],
  "use-element-height": [
    {
      name: "auto-height-panel.tsx",
      language: "tsx",
      source: `"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

import { useElementHeight } from "@/hooks/use-element-height";

export function AutoHeightPanel({ children }: { children: ReactNode }) {
  const [measureRef, height] = useElementHeight<HTMLDivElement>();

  return (
    <motion.div
      animate={{ height: height ?? "auto" }}
      transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
      className="overflow-hidden"
    >
      <div ref={measureRef}>{children}</div>
    </motion.div>
  );
}`,
    },
  ],
  "use-element-size-map": [
    {
      name: "morphing-panel.tsx",
      language: "tsx",
      source: `"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

import { useElementSizeMap } from "@/hooks/use-element-size-map";

type Panel = {
  id: string;
  content: ReactNode;
};

export function MorphingPanel({
  panels,
  activeId,
}: {
  panels: Panel[];
  activeId: string;
}) {
  const { setMeasureRef, sizes } = useElementSizeMap<HTMLDivElement>();
  const activePanel = panels.find((panel) => panel.id === activeId);
  const activeSize = activePanel ? sizes[activePanel.id] : undefined;
  const targetSize = activeSize ?? { width: 320, height: 180 };

  if (!activePanel) return null;

  return (
    <div className="relative">
      <div
        aria-hidden
        className="pointer-events-none invisible absolute left-0 top-0"
      >
        {panels.map((panel) => (
          <div key={panel.id} ref={setMeasureRef(panel.id)} className="w-max">
            {panel.content}
          </div>
        ))}
      </div>

      <motion.div
        animate={{ width: targetSize.width, height: targetSize.height }}
        transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
        className="overflow-hidden"
      >
        {activePanel.content}
      </motion.div>
    </div>
  );
}`,
    },
  ],
};

const registryGuideSnippets: Record<string, ComponentCodeFile[]> = {
  "scan-reveal": [
    {
      name: "example.tsx",
      language: "tsx",
      source: `"use client";

import { useState } from "react";
import { ScanReveal } from "@/components/ui/scan-reveal";

export function Example() {
  const [run, setRun] = useState(0);
  return (
    <div className="flex flex-col items-start gap-4">
      <ScanReveal
        key={run}
        direction="vertical" // "horizontal" scans left to right
        duration={1400}
        before={<div className="bg-muted p-6">Receipt text</div>}
        className="overflow-hidden rounded-xl border"
      >
        <div className="bg-background p-6">Extracted fields</div>
      </ScanReveal>
      <button type="button" onClick={() => setRun((value) => value + 1)}>
        Scan again
      </button>
    </div>
  );
}`,
    },
  ],
  "text-decode": [
    {
      name: "example.tsx",
      language: "tsx",
      source: `"use client";

import { useState } from "react";
import { TextDecode } from "@/components/ui/text-decode";

export function Example() {
  const [run, setRun] = useState(0);
  return (
    <div className="flex flex-col items-start gap-4">
      <TextDecode replayKey={run} duration={1100} className="font-mono text-2xl">
        Hello, human.
      </TextDecode>
      <button type="button" onClick={() => setRun((value) => value + 1)}>
        Decode again
      </button>
    </div>
  );
}`,
    },
  ],
  "stroke-trace": [
    {
      name: "example.tsx",
      language: "tsx",
      source: `"use client";

import { useState } from "react";
import { StrokeTrace, StrokeTraceBorder } from "@/components/ui/stroke-trace";

export function Example() {
  const [focused, setFocused] = useState(false);
  return (
    <div className="flex flex-col items-start gap-6">
      {/* Any SVG shape: path, circle, rect, line, polyline, polygon. */}
      <StrokeTrace mode="loop" track viewBox="0 0 24 24" className="size-8">
        <circle cx="12" cy="12" r="9" />
      </StrokeTrace>

      {/* Traces the parent's border; the parent must be positioned. */}
      <div className="relative rounded-[8px]">
        <input
          className="h-9 rounded-[8px] border px-3"
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
        />
        <StrokeTraceBorder
          active={focused}
          radius={8}
          duration={600}
          exitDuration={250}
          exitDirection="reverse"
          className="text-sky-500"
        />
      </div>
    </div>
  );
}`,
    },
  ],
  "change-highlight": [
    {
      name: "example.tsx",
      language: "tsx",
      source: `"use client";

import { useState } from "react";
import { ChangeHighlight } from "@/components/ui/change-highlight";

export function Example() {
  const [price, setPrice] = useState(24);
  return (
    <div className="flex flex-col items-start gap-4">
      <div aria-live="polite" aria-atomic="true">
        <ChangeHighlight value={price} duration={600} holdDuration={180}>
          <span className="text-3xl tabular-nums">\${price.toFixed(2)}</span>
        </ChangeHighlight>
      </div>
      <button type="button" onClick={() => setPrice((value) => value + 3)}>
        Update estimate
      </button>
    </div>
  );
}`,
    },
  ],
  "nav-link": [
    {
      name: "sidebar-nav.tsx",
      language: "tsx",
      source: `import { NavLink } from "@/components/ui/nav-link";

const link =
  "block rounded-md px-3 py-2 text-muted-foreground data-active:bg-muted data-active:font-medium data-active:text-foreground";

export function SidebarNav() {
  return (
    <nav aria-label="Dashboard">
      {/* Leaf pages. Active only on their own route. */}
      <NavLink href="/dashboard" className={link}>
        Overview
      </NavLink>
      <NavLink href="/dashboard/settings" className={link}>
        Settings
      </NavLink>

      {/* Section. Opts in to staying active on /dashboard/projects/[id]. */}
      <NavLink href="/dashboard/projects" match="prefix" className={link}>
        Projects
      </NavLink>
    </nav>
  );
}`,
    },
    {
      name: "match-modes.tsx",
      language: "tsx",
      source: `// Default. Active only on its own route.
<NavLink href="/dashboard/projects">Projects</NavLink>

//   /dashboard/projects          isActive, isExact
//   /dashboard/projects/acme     inactive
//   /dashboard/projects-archive  inactive

// Opt in to prefix for a section link.
<NavLink href="/dashboard/projects" match="prefix">
  {({ isActive, isExact }) => (
    <>
      Projects
      {isActive && !isExact ? <ChevronRight /> : null}
    </>
  )}
</NavLink>

//   /dashboard/projects          isActive, isExact   aria-current="page"
//   /dashboard/projects/acme     isActive            aria-current="location"
//   /dashboard/projects-archive  inactive (whole segments only)`,
    },
    {
      name: "pending-link.tsx",
      language: "tsx",
      source: `"use client";

import { LoaderCircle } from "lucide-react";

import { NavLink } from "@/components/ui/nav-link";
import { cn } from "@/lib/utils";

export function ReportsLink() {
  return (
    <NavLink href="/reports" prefetch={false}>
      {({ isPending }) => (
        <>
          <span>Reports</span>
          <LoaderCircle
            aria-hidden="true"
            className={cn(
              "size-4 opacity-0 transition-opacity duration-150",
              isPending &&
                "animate-spin opacity-100 delay-150 motion-reduce:animate-none motion-reduce:transition-none",
            )}
          />
        </>
      )}
    </NavLink>
  );
}`,
    },
    {
      name: "app/layout.tsx",
      language: "tsx",
      source: `import { NavLinkScript } from "@/components/ui/nav-link";

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        {children}
        <NavLinkScript />
      </body>
    </html>
  );
}`,
    },
  ],
};

const motionApiReducedMotionSnippets: ComponentCodeFile[] = [
  {
    name: "sidebar.tsx",
    language: "tsx",
    source: `import { useReducedMotion, motion } from "motion/react"

export function Sidebar({ isOpen }) {
  const shouldReduceMotion = useReducedMotion();
  const closedX = shouldReduceMotion ? 0 : "-100%";

  return (
    <motion.div animate={{
      opacity: isOpen ? 1 : 0,
      x: isOpen ? 0 : closedX
    }} />
  )
}`,
  },
  {
    name: "motion-config.tsx",
    language: "tsx",
    source: `import { MotionConfig } from "motion/react";

// ...

<MotionConfig reducedMotion="user">{children}</MotionConfig>`,
  },
];
