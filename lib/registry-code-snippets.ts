import type { ComponentCodeFile } from "@/lib/code-model";

/**
 * Example code the item pages show beside an item's own source: a hook's
 * Usage variant, an item's guide, and the Motion API notes on
 * `use-reduced-motion`. `lib/registry-code.tsx` highlights them.
 */

export const hookUsageSnippets: Record<string, ComponentCodeFile[]> = {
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

export const registryGuideSnippets: Record<string, ComponentCodeFile[]> = {
  "double-tap-like": [
    {
      name: "example.tsx",
      language: "tsx",
      source: `import { DoubleTapLike } from "@/components/blocks/double-tap-like";

export function PhotoPost({ src, alt }: { src: string; alt: string }) {
  return (
    <DoubleTapLike className="max-w-xl" caption="Last light over Guandu Bridge.">
      <img src={src} alt={alt} />
    </DoubleTapLike>
  );
}`,
    },
  ],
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
  "animated-underline": [
    {
      name: "writing-link.tsx",
      language: "tsx",
      source: `import { AnimatedUnderline } from "@/components/ui/animated-underline";

export function WritingLink() {
  return (
    <a href="https://ericts.com" className="block py-4 hover:text-violet-600 focus-visible:text-violet-600">
      <h3 className="text-2xl font-medium">
        <AnimatedUnderline>Thoughts</AnimatedUnderline>
      </h3>
      <p className="mt-3">Notes on work, life, and the tools I use.</p>
    </a>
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

export const motionApiReducedMotionSnippets: ComponentCodeFile[] = [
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
