"use client";

import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type ComponentType,
  type KeyboardEvent,
  type ReactNode,
} from "react";

import { cn } from "@/lib/utils";
import { homeIndexInlinePaddingClassName } from "@/components/home-registry-group";

const lines = [
  { value: "motion", label: "Motion" },
  { value: "styles", label: "Styles" },
] as const;

type Line = (typeof lines)[number]["value"];

type StylesPage = ComponentType;

/**
 * How long the Styles page waits on its faces before it shows anyway, so a
 * slow or failed font never holds the turn.
 */
const facesWaitMs = 400;

/**
 * The Styles page is its own chunk, fetched the first time a reader reaches
 * for it, and its faces are fetched as it arrives (`loadHomeStylesFaces`),
 * so the page shows in its own type rather than swapping in from the
 * fallback. The bundler and the browser cache both, so calling this again
 * on every hover costs nothing after the first.
 */
function loadStylesPage(): Promise<StylesPage> {
  return import("@/components/home-styles-page").then(async (module) => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    await Promise.race([
      module.loadHomeStylesFaces().catch(() => {}),
      new Promise<void>((resolve) => {
        timer = setTimeout(resolve, facesWaitMs);
      }),
    ]);
    clearTimeout(timer);

    return module.HomeStylesPage;
  });
}

/** The page opens on Styles from `/#styles`, so the page can be linked. */
const stylesHash = "#styles";

function subscribeToHash(onChange: () => void) {
  window.addEventListener("hashchange", onChange);

  return () => window.removeEventListener("hashchange", onChange);
}

function getHashLine(): Line {
  return window.location.hash === stylesHash ? "styles" : "motion";
}

function getServerHashLine(): Line {
  return "motion";
}

const tabId = (line: Line) => `home-line-${line}-tab`;
const panelId = (line: Line) => `home-line-${line}-panel`;

/** The site header the index bar sticks under. */
const headerHeight = 56;

/**
 * A turn is a cross-fade over the one surface both pages share: the page
 * showing fades out quickly while the next fades in a beat behind it and
 * more slowly, so the column is never empty and the two pages barely
 * overlap. Only opacity moves, which the compositor runs on its own.
 */
const fade = {
  outMs: 160,
  inMs: 280,
  inDelayMs: 40,
  /** easeOutCubic: soft enough for a fade, still quick to respond. */
  easing: "cubic-bezier(0.33, 1, 0.68, 1)",
};

/** Where a page stands when a turn starts, so a reversed turn picks it up. */
type PanelStart = { opacity: number; transform: string };

type PendingTurn = {
  to: Line;
  /** The page leaving, or null when the turn is not animated. */
  from: Line | null;
  starts: Map<Line, PanelStart>;
};

function canAnimate(element: HTMLElement | undefined): element is HTMLElement {
  return (
    !!element &&
    typeof element.animate === "function" &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

function readStart(element: HTMLElement): PanelStart {
  const style = getComputedStyle(element);

  return { opacity: Number(style.opacity), transform: style.transform };
}

function joinTransforms(...transforms: (string | false)[]) {
  return (
    transforms.filter((value) => value && value !== "none").join(" ") || "none"
  );
}

/**
 * The home page's index, as two pages of one book: Motion, the registry's
 * components, hooks and blocks, and Styles, a style shown in its own look.
 *
 * Built to keep the home page light. Only the Motion page is in the first
 * load. The Styles page, with its theme, faces and buttons, is a separate
 * chunk fetched when a reader shows intent (hovering, focusing or pressing
 * the Styles tab), so by the time the click lands it is usually there.
 * The tabs are plain buttons with a CSS indicator, so the switch itself
 * adds no animation library.
 *
 * The bar stays under the site header while the index scrolls, so either
 * page is one press away from anywhere in the other.
 */
export function HomeLineSwitch({ motion }: { motion: ReactNode }) {
  const hashLine = useSyncExternalStore(
    subscribeToHash,
    getHashLine,
    getServerHashLine,
  );
  // The reader's choice wins over the hash it was opened with; the hash only
  // picks the first page. The tab follows a press at once, the page as soon
  // as it is ready, so the tabs never wait on the turn.
  const [selected, setSelected] = useState<Line | null>(null);
  const [view, setView] = useState<{
    shown: Line;
    leaving: Line | null;
  } | null>(null);
  const selectedLine = selected ?? hashLine;
  const line = view?.shown ?? hashLine;
  const leaving = view?.leaving ?? null;
  const [Styles, setStyles] = useState<StylesPage | null>(null);

  const rootRef = useRef<HTMLElement>(null);
  const tabRefs = useRef(new Map<Line, HTMLButtonElement>());
  const panelRefs = useRef(new Map<Line, HTMLDivElement>());
  // Set only by a turn the reader makes, so opening on `#styles` shows the
  // page without playing a turn nobody asked for.
  const pendingTurnRef = useRef<PendingTurn | null>(null);
  const turnRequestRef = useRef(0);

  // Leaving the home page mid-turn: let any turn still waiting on the
  // Styles chunk find itself superseded.
  useEffect(() => {
    const requests = turnRequestRef;

    return () => {
      requests.current += 1;
    };
  }, []);

  // Opened on `#styles`: fetch the page straight away.
  useEffect(() => {
    if (line !== "styles" || Styles) return;

    let cancelled = false;
    loadStylesPage().then(
      (page) => {
        if (!cancelled) setStyles(() => page);
      },
      () => {},
    );

    return () => {
      cancelled = true;
    };
  }, [line, Styles]);

  // Runs in the commit that shows the next page, before it is painted.
  useLayoutEffect(() => {
    const turn = pendingTurnRef.current;
    pendingTurnRef.current = null;
    if (!turn || turn.to !== line) return;

    // A turn opens the new page at its top. When the reader has scrolled
    // into the index, bring its top back under the header; the page that
    // is leaving is held where it was, so the jump is never seen.
    let offset = 0;
    const root = rootRef.current;
    if (root) {
      const top = root.getBoundingClientRect().top;
      if (top < headerHeight) {
        offset = headerHeight - top;
        window.scrollBy({ top: -offset, behavior: "instant" });
      }
    }

    // Reduced motion, or no Web Animations: the page simply changes.
    if (!turn.from) return;

    const animations: Animation[] = [];
    const entering = panelRefs.current.get(line);
    const leavingPanel = panelRefs.current.get(turn.from);

    if (leavingPanel) {
      const from = turn.starts.get(turn.from) ?? {
        opacity: 1,
        transform: "none",
      };
      const transform = joinTransforms(
        from.transform,
        offset > 0 && `translateY(${-offset}px)`,
      );
      const leaveTurn = turn.from;
      const animation = leavingPanel.animate(
        [
          { opacity: from.opacity, transform },
          { opacity: 0, transform },
        ],
        {
          // A page caught halfway leaves in the time its fade has left.
          duration: fade.outMs * from.opacity,
          easing: fade.easing,
          fill: "forwards",
        },
      );
      animations.push(animation);
      animation.finished.then(
        () =>
          setView((current) =>
            current?.shown === line && current.leaving === leaveTurn
              ? { shown: line, leaving: null }
              : current,
          ),
        () => {},
      );
    }

    if (entering) {
      const from = turn.starts.get(line) ?? { opacity: 0, transform: "none" };
      animations.push(
        entering.animate(
          [
            { opacity: from.opacity, transform: from.transform },
            { opacity: 1, transform: "none" },
          ],
          {
            duration: fade.inMs,
            // A page coming back from halfway starts at once.
            delay: from.opacity > 0 ? 0 : fade.inDelayMs,
            easing: fade.easing,
            fill: "backwards",
          },
        ),
      );
    }

    return () => {
      for (const animation of animations) animation.cancel();
    };
  }, [line]);

  function prefetchStyles() {
    if (!Styles) void loadStylesPage().catch(() => {});
  }

  async function turnTo(nextLine: Line) {
    const request = ++turnRequestRef.current;
    setSelected(nextLine);
    if (nextLine === line) return;

    // Wait for the Styles chunk, so the turn shows the page and not an
    // empty sheet; the tab has already moved. If it fails to load, turn
    // anyway: the panel links to the full Facet section.
    let page = Styles;
    if (nextLine === "styles" && !page) {
      page = await loadStylesPage().catch(() => null);
      if (request !== turnRequestRef.current) return;
    }

    // Read where each visible page stands before React touches them, so a
    // turn taken back halfway continues from there instead of jumping.
    const current = panelRefs.current.get(line);
    const animate = canAnimate(current);
    const starts = new Map<Line, PanelStart>();
    if (animate) {
      starts.set(line, readStart(current));
      const leavingPanel = leaving && panelRefs.current.get(leaving);
      if (leaving && leavingPanel) starts.set(leaving, readStart(leavingPanel));
    }

    pendingTurnRef.current = {
      to: nextLine,
      from: animate ? line : null,
      starts,
    };
    if (page && page !== Styles) setStyles(() => page);
    setView({ shown: nextLine, leaving: animate ? line : null });
    const { pathname, search } = window.location;
    window.history.replaceState(
      window.history.state,
      "",
      nextLine === "styles"
        ? `${pathname}${search}${stylesHash}`
        : `${pathname}${search}`,
    );
  }

  function handleTabKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    const index = lines.findIndex((entry) => entry.value === selectedLine);
    let nextIndex: number;

    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      nextIndex = (index + 1) % lines.length;
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      nextIndex = (index - 1 + lines.length) % lines.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = lines.length - 1;
    } else {
      return;
    }

    event.preventDefault();
    const next = lines[nextIndex].value;
    tabRefs.current.get(next)?.focus();
    void turnTo(next);
  }

  const lineIndex = lines.findIndex((entry) => entry.value === selectedLine);

  return (
    <section
      ref={rootRef}
      aria-label="Index"
      // One surface under both pages, so a turn moves only what stands on
      // it: the pages are transparent, and the grain never shifts.
      className="surface-grain relative min-w-0 overflow-x-clip bg-registry-surface"
    >
      <div
        className={cn(
          "sticky top-14 z-20 flex h-14 items-center justify-between gap-4 border-b border-border/60 bg-registry-surface/90 backdrop-blur supports-backdrop-filter:bg-registry-surface/75",
          homeIndexInlinePaddingClassName,
        )}
      >
        <div
          role="tablist"
          aria-label="Index pages"
          className="relative inline-grid grid-cols-2 rounded-lg bg-muted/70 p-1"
        >
          {/* One indicator that slides between two equal cells: a CSS
              transform, so the switch needs no animation library. It moves
              on the press, with a strong ease-out. */}
          <span
            aria-hidden="true"
            className="absolute inset-y-1 left-1 w-[calc(50%-0.25rem)] rounded-md bg-background shadow-sm transition-transform duration-180 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none"
            style={{ transform: `translateX(${lineIndex * 100}%)` }}
          />
          {lines.map((entry) => {
            const isSelected = entry.value === selectedLine;

            return (
              <button
                key={entry.value}
                ref={(element) => {
                  if (element) {
                    tabRefs.current.set(entry.value, element);
                  } else {
                    tabRefs.current.delete(entry.value);
                  }
                }}
                type="button"
                role="tab"
                id={tabId(entry.value)}
                aria-controls={panelId(entry.value)}
                aria-selected={isSelected}
                tabIndex={isSelected ? 0 : -1}
                onClick={() => void turnTo(entry.value)}
                onKeyDown={handleTabKeyDown}
                onPointerEnter={
                  entry.value === "styles" ? prefetchStyles : undefined
                }
                onFocus={entry.value === "styles" ? prefetchStyles : undefined}
                onPointerDown={
                  entry.value === "styles" ? prefetchStyles : undefined
                }
                className={cn(
                  "relative z-10 inline-flex h-8 min-w-18 items-center justify-center rounded-md px-3 text-sm font-medium text-muted-foreground transition-colors outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                  isSelected && "text-foreground",
                )}
              >
                {entry.label}
              </button>
            );
          })}
        </div>
        <p
          aria-hidden="true"
          className="font-mono text-[11px] tracking-[0.08em] text-muted-foreground tabular-nums"
        >
          {String(lineIndex + 1).padStart(2, "0")} /{" "}
          {String(lines.length).padStart(2, "0")}
        </p>
      </div>

      {/* Both pages share one grid cell, so during a turn the page leaving
          stays where it was under the one arriving. */}
      <div className="grid">
        {lines.map((entry) => {
          const isLeaving = entry.value === leaving;

          return (
            <div
              key={entry.value}
              ref={(element) => {
                if (element) {
                  panelRefs.current.set(entry.value, element);
                } else {
                  panelRefs.current.delete(entry.value);
                }
              }}
              role="tabpanel"
              id={panelId(entry.value)}
              aria-labelledby={tabId(entry.value)}
              hidden={entry.value !== line && !isLeaving}
              // A page on its way out is a picture of itself: no focus, no
              // clicks, and nothing for a screen reader.
              inert={isLeaving}
              aria-hidden={isLeaving || undefined}
              // Each page fills the column under the bar, so a short page
              // still reads as a whole page. `hidden` wins over the display.
              className="col-start-1 row-start-1 flex min-w-0 flex-col *:flex-1 lg:min-h-[calc(100vh-7rem)]"
            >
              {entry.value === "motion" ? (
                motion
              ) : Styles ? (
                <Styles />
              ) : (
                // Only seen when the page opens on `#styles` and the chunk
                // is still on its way.
                <div aria-busy="true" />
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
