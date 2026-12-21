"use client";

import type { ComponentType } from "react";
import dynamic from "next/dynamic";

import {
  isRegistryPreviewName,
  type RegistryPreviewName,
} from "@/components/registry-preview-names";

type PreviewPresentation = "inline" | "fullscreen";

type PreviewComponent = ComponentType<{
  variant: string;
  presentation?: PreviewPresentation;
}>;

// Live previews for registry items, keyed by registry name. Each entry is
// lazily loaded so a route only downloads the demos it actually renders —
// the landing page, a component detail page, and a fullscreen /view page
// each need a different slice of this gallery. Items without an entry
// render nothing (the card still shows their metadata). The keys are exactly
// `registryPreviewNames`, which is what server code and the validator read.
// A demo already loading (`preloadRegistryPreview`, or an earlier render)
// renders from that load; otherwise its own load is recorded for the next.
// The inline `import()` stays, as it is what preloads the demo with the
// server render.
const previews: Record<RegistryPreviewName, PreviewComponent> = {
  "scan-reveal": dynamic(
    () =>
      startedPreviewLoad("scan-reveal") ??
      trackPreviewLoad(
        "scan-reveal",
        import("@/components/previews/scan-reveal"),
      ),
  ),
  "text-decode": dynamic(
    () =>
      startedPreviewLoad("text-decode") ??
      trackPreviewLoad(
        "text-decode",
        import("@/components/previews/text-decode"),
      ),
  ),
  "change-highlight": dynamic(
    () =>
      startedPreviewLoad("change-highlight") ??
      trackPreviewLoad(
        "change-highlight",
        import("@/components/previews/change-highlight"),
      ),
  ),
  "stroke-trace": dynamic(
    () =>
      startedPreviewLoad("stroke-trace") ??
      trackPreviewLoad(
        "stroke-trace",
        import("@/components/previews/stroke-trace"),
      ),
  ),
  "ring-hud": dynamic(
    () =>
      startedPreviewLoad("ring-hud") ??
      trackPreviewLoad("ring-hud", import("@/components/previews/ring-hud")),
  ),
  "download-button": dynamic(
    () =>
      startedPreviewLoad("download-button") ??
      trackPreviewLoad(
        "download-button",
        import("@/components/previews/download-button"),
      ),
  ),
  "expandable-subscribe": dynamic(
    () =>
      startedPreviewLoad("expandable-subscribe") ??
      trackPreviewLoad(
        "expandable-subscribe",
        import("@/components/previews/expandable-subscribe"),
      ),
  ),
  "smooth-height": dynamic(
    () =>
      startedPreviewLoad("smooth-height") ??
      trackPreviewLoad(
        "smooth-height",
        import("@/components/previews/smooth-height"),
      ),
  ),
  timer: dynamic(
    () =>
      startedPreviewLoad("timer") ??
      trackPreviewLoad("timer", import("@/components/previews/timer")),
  ),
  "copy-button": dynamic(
    () =>
      startedPreviewLoad("copy-button") ??
      trackPreviewLoad(
        "copy-button",
        import("@/components/previews/copy-button"),
      ),
  ),
  "icon-swap": dynamic(
    () =>
      startedPreviewLoad("icon-swap") ??
      trackPreviewLoad("icon-swap", import("@/components/previews/icon-swap")),
  ),
  like: dynamic(
    () =>
      startedPreviewLoad("like") ??
      trackPreviewLoad("like", import("@/components/previews/like")),
  ),
  "like-button": dynamic(
    () =>
      startedPreviewLoad("like-button") ??
      trackPreviewLoad(
        "like-button",
        import("@/components/previews/like-button"),
      ),
  ),
  "like-burst": dynamic(
    () =>
      startedPreviewLoad("like-burst") ??
      trackPreviewLoad(
        "like-burst",
        import("@/components/previews/like-burst"),
      ),
  ),
  "check-mark": dynamic(
    () =>
      startedPreviewLoad("check-mark") ??
      trackPreviewLoad(
        "check-mark",
        import("@/components/previews/check-mark"),
      ),
  ),
  "shy-heart": dynamic(
    () =>
      startedPreviewLoad("shy-heart") ??
      trackPreviewLoad("shy-heart", import("@/components/previews/shy-heart")),
  ),
  jitter: dynamic(
    () =>
      startedPreviewLoad("jitter") ??
      trackPreviewLoad("jitter", import("@/components/previews/jitter")),
  ),
  squeeze: dynamic(
    () =>
      startedPreviewLoad("squeeze") ??
      trackPreviewLoad("squeeze", import("@/components/previews/squeeze")),
  ),
  "animated-underline": dynamic(
    () =>
      startedPreviewLoad("animated-underline") ??
      trackPreviewLoad(
        "animated-underline",
        import("@/components/previews/animated-underline"),
      ),
  ),
  "playful-bounce": dynamic(
    () =>
      startedPreviewLoad("playful-bounce") ??
      trackPreviewLoad(
        "playful-bounce",
        import("@/components/previews/playful-bounce"),
      ),
  ),
  heartbeat: dynamic(
    () =>
      startedPreviewLoad("heartbeat") ??
      trackPreviewLoad("heartbeat", import("@/components/previews/heartbeat")),
  ),
  "projected-shadow": dynamic(
    () =>
      startedPreviewLoad("projected-shadow") ??
      trackPreviewLoad(
        "projected-shadow",
        import("@/components/previews/projected-shadow"),
      ),
  ),
  "status-badge": dynamic(
    () =>
      startedPreviewLoad("status-badge") ??
      trackPreviewLoad(
        "status-badge",
        import("@/components/previews/status-badge"),
      ),
  ),
  "status-button": dynamic(
    () =>
      startedPreviewLoad("status-button") ??
      trackPreviewLoad(
        "status-button",
        import("@/components/previews/status-button"),
      ),
  ),
  "facet-button": dynamic(
    () =>
      startedPreviewLoad("facet-button") ??
      trackPreviewLoad(
        "facet-button",
        import("@/components/previews/facet-button"),
      ),
  ),
  "facet-badge": dynamic(
    () =>
      startedPreviewLoad("facet-badge") ??
      trackPreviewLoad(
        "facet-badge",
        import("@/components/previews/facet-badge"),
      ),
  ),
  "facet-input": dynamic(
    () =>
      startedPreviewLoad("facet-input") ??
      trackPreviewLoad(
        "facet-input",
        import("@/components/previews/facet-input"),
      ),
  ),
  "facet-textarea": dynamic(
    () =>
      startedPreviewLoad("facet-textarea") ??
      trackPreviewLoad(
        "facet-textarea",
        import("@/components/previews/facet-textarea"),
      ),
  ),
  "facet-tabs": dynamic(
    () =>
      startedPreviewLoad("facet-tabs") ??
      trackPreviewLoad(
        "facet-tabs",
        import("@/components/previews/facet-tabs"),
      ),
  ),
  "facet-toggle": dynamic(
    () =>
      startedPreviewLoad("facet-toggle") ??
      trackPreviewLoad(
        "facet-toggle",
        import("@/components/previews/facet-toggle"),
      ),
  ),
  "facet-toggle-group": dynamic(
    () =>
      startedPreviewLoad("facet-toggle-group") ??
      trackPreviewLoad(
        "facet-toggle-group",
        import("@/components/previews/facet-toggle-group"),
      ),
  ),
  "facet-kbd": dynamic(
    () =>
      startedPreviewLoad("facet-kbd") ??
      trackPreviewLoad("facet-kbd", import("@/components/previews/facet-kbd")),
  ),
  "facet-card": dynamic(
    () =>
      startedPreviewLoad("facet-card") ??
      trackPreviewLoad(
        "facet-card",
        import("@/components/previews/facet-card"),
      ),
  ),
  "facet-checkbox": dynamic(
    () =>
      startedPreviewLoad("facet-checkbox") ??
      trackPreviewLoad(
        "facet-checkbox",
        import("@/components/previews/facet-checkbox"),
      ),
  ),
  "facet-switch": dynamic(
    () =>
      startedPreviewLoad("facet-switch") ??
      trackPreviewLoad(
        "facet-switch",
        import("@/components/previews/facet-switch"),
      ),
  ),
  "facet-radio-group": dynamic(
    () =>
      startedPreviewLoad("facet-radio-group") ??
      trackPreviewLoad(
        "facet-radio-group",
        import("@/components/previews/facet-radio-group"),
      ),
  ),
  "facet-select": dynamic(
    () =>
      startedPreviewLoad("facet-select") ??
      trackPreviewLoad(
        "facet-select",
        import("@/components/previews/facet-select"),
      ),
  ),
  "facet-dialog": dynamic(
    () =>
      startedPreviewLoad("facet-dialog") ??
      trackPreviewLoad(
        "facet-dialog",
        import("@/components/previews/facet-dialog"),
      ),
  ),
  "facet-tooltip": dynamic(
    () =>
      startedPreviewLoad("facet-tooltip") ??
      trackPreviewLoad(
        "facet-tooltip",
        import("@/components/previews/facet-tooltip"),
      ),
  ),
  "facet-popover": dynamic(
    () =>
      startedPreviewLoad("facet-popover") ??
      trackPreviewLoad(
        "facet-popover",
        import("@/components/previews/facet-popover"),
      ),
  ),
  "facet-dropdown-menu": dynamic(
    () =>
      startedPreviewLoad("facet-dropdown-menu") ??
      trackPreviewLoad(
        "facet-dropdown-menu",
        import("@/components/previews/facet-dropdown-menu"),
      ),
  ),
  "facet-sonner": dynamic(
    () =>
      startedPreviewLoad("facet-sonner") ??
      trackPreviewLoad(
        "facet-sonner",
        import("@/components/previews/facet-sonner"),
      ),
  ),
  "facet-alert": dynamic(
    () =>
      startedPreviewLoad("facet-alert") ??
      trackPreviewLoad(
        "facet-alert",
        import("@/components/previews/facet-alert"),
      ),
  ),
  "facet-separator": dynamic(
    () =>
      startedPreviewLoad("facet-separator") ??
      trackPreviewLoad(
        "facet-separator",
        import("@/components/previews/facet-separator"),
      ),
  ),
  "expandable-toggle-button": dynamic(
    () =>
      startedPreviewLoad("expandable-toggle-button") ??
      trackPreviewLoad(
        "expandable-toggle-button",
        import("@/components/previews/expandable-toggle-button"),
      ),
  ),
  "floating-shortcut-button": dynamic(
    () =>
      startedPreviewLoad("floating-shortcut-button") ??
      trackPreviewLoad(
        "floating-shortcut-button",
        import("@/components/previews/floating-shortcut-button"),
      ),
  ),
  "arc-menu": dynamic(
    () =>
      startedPreviewLoad("arc-menu") ??
      trackPreviewLoad("arc-menu", import("@/components/previews/arc-menu")),
  ),
  "play-button": dynamic(
    () =>
      startedPreviewLoad("play-button") ??
      trackPreviewLoad(
        "play-button",
        import("@/components/previews/play-button"),
      ),
  ),
  "sliding-play-button": dynamic(
    () =>
      startedPreviewLoad("sliding-play-button") ??
      trackPreviewLoad(
        "sliding-play-button",
        import("@/components/previews/sliding-play-button"),
      ),
  ),
  "seek-button": dynamic(
    () =>
      startedPreviewLoad("seek-button") ??
      trackPreviewLoad(
        "seek-button",
        import("@/components/previews/seek-button"),
      ),
  ),
  "floating-select": dynamic(
    () =>
      startedPreviewLoad("floating-select") ??
      trackPreviewLoad(
        "floating-select",
        import("@/components/previews/floating-select"),
      ),
  ),
  "adaptive-switch": dynamic(
    () =>
      startedPreviewLoad("adaptive-switch") ??
      trackPreviewLoad(
        "adaptive-switch",
        import("@/components/previews/adaptive-switch"),
      ),
  ),
  "expandable-slider": dynamic(
    () =>
      startedPreviewLoad("expandable-slider") ??
      trackPreviewLoad(
        "expandable-slider",
        import("@/components/previews/expandable-slider"),
      ),
  ),
  "expandable-toolbar": dynamic(
    () =>
      startedPreviewLoad("expandable-toolbar") ??
      trackPreviewLoad(
        "expandable-toolbar",
        import("@/components/previews/expandable-toolbar"),
      ),
  ),
  "otp-input": dynamic(
    () =>
      startedPreviewLoad("otp-input") ??
      trackPreviewLoad("otp-input", import("@/components/previews/otp-input")),
  ),
  "nav-link": dynamic(
    () =>
      startedPreviewLoad("nav-link") ??
      trackPreviewLoad("nav-link", import("@/components/previews/nav-link")),
  ),
  "highlight-tabs": dynamic(
    () =>
      startedPreviewLoad("highlight-tabs") ??
      trackPreviewLoad(
        "highlight-tabs",
        import("@/components/previews/highlight-tabs"),
      ),
  ),
  "filter-tags": dynamic(
    () =>
      startedPreviewLoad("filter-tags") ??
      trackPreviewLoad(
        "filter-tags",
        import("@/components/previews/filter-tags"),
      ),
  ),
  "sliding-list": dynamic(
    () =>
      startedPreviewLoad("sliding-list") ??
      trackPreviewLoad(
        "sliding-list",
        import("@/components/previews/sliding-list"),
      ),
  ),
  "rail-list": dynamic(
    () =>
      startedPreviewLoad("rail-list") ??
      trackPreviewLoad("rail-list", import("@/components/previews/rail-list")),
  ),
  timeline: dynamic(
    () =>
      startedPreviewLoad("timeline") ??
      trackPreviewLoad("timeline", import("@/components/previews/timeline")),
  ),
  "double-tap-like": dynamic(
    () =>
      startedPreviewLoad("double-tap-like") ??
      trackPreviewLoad(
        "double-tap-like",
        import("@/components/previews/double-tap-like"),
      ),
  ),
  "rail-stage": dynamic(
    () =>
      startedPreviewLoad("rail-stage") ??
      trackPreviewLoad(
        "rail-stage",
        import("@/components/previews/rail-stage"),
      ),
  ),
  "mermaid-diagram": dynamic(
    () =>
      startedPreviewLoad("mermaid-diagram") ??
      trackPreviewLoad(
        "mermaid-diagram",
        import("@/components/previews/mermaid-diagram"),
      ),
  ),
  "expandable-segmented-tabs": dynamic(
    () =>
      startedPreviewLoad("expandable-segmented-tabs") ??
      trackPreviewLoad(
        "expandable-segmented-tabs",
        import("@/components/previews/expandable-segmented-tabs"),
      ),
  ),
  "expandable-tabs": dynamic(
    () =>
      startedPreviewLoad("expandable-tabs") ??
      trackPreviewLoad(
        "expandable-tabs",
        import("@/components/previews/expandable-tabs"),
      ),
  ),
  "expandable-panel": dynamic(
    () =>
      startedPreviewLoad("expandable-panel") ??
      trackPreviewLoad(
        "expandable-panel",
        import("@/components/previews/expandable-panel"),
      ),
  ),
  "navigation-menu": dynamic(
    () =>
      startedPreviewLoad("navigation-menu") ??
      trackPreviewLoad(
        "navigation-menu",
        import("@/components/previews/navigation-menu"),
      ),
  ),
  "text-morph": dynamic(
    () =>
      startedPreviewLoad("text-morph") ??
      trackPreviewLoad(
        "text-morph",
        import("@/components/previews/text-morph"),
      ),
  ),
  "expandable-dialog": dynamic(
    () =>
      startedPreviewLoad("expandable-dialog") ??
      trackPreviewLoad(
        "expandable-dialog",
        import("@/components/previews/expandable-dialog"),
      ),
  ),
  "context-cursor": dynamic(
    () =>
      startedPreviewLoad("context-cursor") ??
      trackPreviewLoad(
        "context-cursor",
        import("@/components/previews/context-cursor"),
      ),
  ),
  "feedback-popover": dynamic(
    () =>
      startedPreviewLoad("feedback-popover") ??
      trackPreviewLoad(
        "feedback-popover",
        import("@/components/previews/feedback-popover"),
      ),
  ),
  "multi-step": dynamic(
    () =>
      startedPreviewLoad("multi-step") ??
      trackPreviewLoad(
        "multi-step",
        import("@/components/previews/multi-step"),
      ),
  ),
  "adaptive-drawer": dynamic(
    () =>
      startedPreviewLoad("adaptive-drawer") ??
      trackPreviewLoad(
        "adaptive-drawer",
        import("@/components/previews/adaptive-drawer"),
      ),
  ),
  "staggered-entrance": dynamic(
    () =>
      startedPreviewLoad("staggered-entrance") ??
      trackPreviewLoad(
        "staggered-entrance",
        import("@/components/previews/staggered-entrance"),
      ),
  ),
  "use-reduced-motion": dynamic(
    () =>
      startedPreviewLoad("use-reduced-motion") ??
      trackPreviewLoad(
        "use-reduced-motion",
        import("@/components/previews/use-reduced-motion"),
      ),
  ),
  "use-element-height": dynamic(
    () =>
      startedPreviewLoad("use-element-height") ??
      trackPreviewLoad(
        "use-element-height",
        import("@/components/previews/use-element-height"),
      ),
  ),
  "use-element-size-map": dynamic(
    () =>
      startedPreviewLoad("use-element-size-map") ??
      trackPreviewLoad(
        "use-element-size-map",
        import("@/components/previews/use-element-size-map"),
      ),
  ),
  "use-scroll-anchor": dynamic(
    () =>
      startedPreviewLoad("use-scroll-anchor") ??
      trackPreviewLoad(
        "use-scroll-anchor",
        import("@/components/previews/use-scroll-anchor"),
      ),
  ),
  "use-scroll-progress": dynamic(
    () =>
      startedPreviewLoad("use-scroll-progress") ??
      trackPreviewLoad(
        "use-scroll-progress",
        import("@/components/previews/use-scroll-progress"),
      ),
  ),
  "use-swipe-navigation": dynamic(
    () =>
      startedPreviewLoad("use-swipe-navigation") ??
      trackPreviewLoad(
        "use-swipe-navigation",
        import("@/components/previews/use-swipe-navigation"),
      ),
  ),
  "use-sequence-player": dynamic(
    () =>
      startedPreviewLoad("use-sequence-player") ??
      trackPreviewLoad(
        "use-sequence-player",
        import("@/components/previews/use-sequence-player"),
      ),
  ),
  "deck-lift": dynamic(
    () =>
      startedPreviewLoad("deck-lift") ??
      trackPreviewLoad("deck-lift", import("@/components/previews/deck-lift")),
  ),
  "scroll-expand": dynamic(
    () =>
      startedPreviewLoad("scroll-expand") ??
      trackPreviewLoad(
        "scroll-expand",
        import("@/components/previews/scroll-expand"),
      ),
  ),
  "ripple-scene": dynamic(
    () =>
      startedPreviewLoad("ripple-scene") ??
      trackPreviewLoad(
        "ripple-scene",
        import("@/components/previews/ripple-scene"),
      ),
  ),
  "demo-tabs": dynamic(
    () =>
      startedPreviewLoad("demo-tabs") ??
      trackPreviewLoad("demo-tabs", import("@/components/previews/demo-tabs")),
  ),
  "vertical-scene": dynamic(
    () =>
      startedPreviewLoad("vertical-scene") ??
      trackPreviewLoad(
        "vertical-scene",
        import("@/components/previews/vertical-scene"),
      ),
  ),
};

/**
 * The same imports again, for preloading a demo before its page renders.
 *
 * Listed twice on purpose: `next/dynamic` preloads a demo's chunk and
 * stylesheet with the server render only when its `import()` is written in
 * the call itself, and a shared loader passed to it loses both. Both maps are
 * keyed by every `registryPreviewNames` entry, so their keys cannot drift, and
 * `tests/registry-preview.test.ts` checks each pair imports the same file.
 */
const previewLoaders = {
  "scan-reveal": () => import("@/components/previews/scan-reveal"),
  "text-decode": () => import("@/components/previews/text-decode"),
  "change-highlight": () => import("@/components/previews/change-highlight"),
  "stroke-trace": () => import("@/components/previews/stroke-trace"),
  "ring-hud": () => import("@/components/previews/ring-hud"),
  "download-button": () => import("@/components/previews/download-button"),
  "expandable-subscribe": () =>
    import("@/components/previews/expandable-subscribe"),
  "smooth-height": () => import("@/components/previews/smooth-height"),
  timer: () => import("@/components/previews/timer"),
  "copy-button": () => import("@/components/previews/copy-button"),
  "icon-swap": () => import("@/components/previews/icon-swap"),
  like: () => import("@/components/previews/like"),
  "like-button": () => import("@/components/previews/like-button"),
  "like-burst": () => import("@/components/previews/like-burst"),
  "check-mark": () => import("@/components/previews/check-mark"),
  "shy-heart": () => import("@/components/previews/shy-heart"),
  jitter: () => import("@/components/previews/jitter"),
  squeeze: () => import("@/components/previews/squeeze"),
  "animated-underline": () =>
    import("@/components/previews/animated-underline"),
  "playful-bounce": () => import("@/components/previews/playful-bounce"),
  heartbeat: () => import("@/components/previews/heartbeat"),
  "projected-shadow": () => import("@/components/previews/projected-shadow"),
  "status-badge": () => import("@/components/previews/status-badge"),
  "status-button": () => import("@/components/previews/status-button"),
  "facet-button": () => import("@/components/previews/facet-button"),
  "facet-badge": () => import("@/components/previews/facet-badge"),
  "facet-input": () => import("@/components/previews/facet-input"),
  "facet-textarea": () => import("@/components/previews/facet-textarea"),
  "facet-tabs": () => import("@/components/previews/facet-tabs"),
  "facet-toggle": () => import("@/components/previews/facet-toggle"),
  "facet-toggle-group": () =>
    import("@/components/previews/facet-toggle-group"),
  "facet-kbd": () => import("@/components/previews/facet-kbd"),
  "facet-card": () => import("@/components/previews/facet-card"),
  "facet-checkbox": () => import("@/components/previews/facet-checkbox"),
  "facet-switch": () => import("@/components/previews/facet-switch"),
  "facet-radio-group": () => import("@/components/previews/facet-radio-group"),
  "facet-select": () => import("@/components/previews/facet-select"),
  "facet-dialog": () => import("@/components/previews/facet-dialog"),
  "facet-tooltip": () => import("@/components/previews/facet-tooltip"),
  "facet-popover": () => import("@/components/previews/facet-popover"),
  "facet-dropdown-menu": () =>
    import("@/components/previews/facet-dropdown-menu"),
  "facet-sonner": () => import("@/components/previews/facet-sonner"),
  "facet-alert": () => import("@/components/previews/facet-alert"),
  "facet-separator": () => import("@/components/previews/facet-separator"),
  "expandable-toggle-button": () =>
    import("@/components/previews/expandable-toggle-button"),
  "floating-shortcut-button": () =>
    import("@/components/previews/floating-shortcut-button"),
  "arc-menu": () => import("@/components/previews/arc-menu"),
  "play-button": () => import("@/components/previews/play-button"),
  "sliding-play-button": () =>
    import("@/components/previews/sliding-play-button"),
  "seek-button": () => import("@/components/previews/seek-button"),
  "floating-select": () => import("@/components/previews/floating-select"),
  "adaptive-switch": () => import("@/components/previews/adaptive-switch"),
  "expandable-slider": () => import("@/components/previews/expandable-slider"),
  "expandable-toolbar": () =>
    import("@/components/previews/expandable-toolbar"),
  "otp-input": () => import("@/components/previews/otp-input"),
  "nav-link": () => import("@/components/previews/nav-link"),
  "highlight-tabs": () => import("@/components/previews/highlight-tabs"),
  "filter-tags": () => import("@/components/previews/filter-tags"),
  "sliding-list": () => import("@/components/previews/sliding-list"),
  "rail-list": () => import("@/components/previews/rail-list"),
  timeline: () => import("@/components/previews/timeline"),
  "double-tap-like": () => import("@/components/previews/double-tap-like"),
  "rail-stage": () => import("@/components/previews/rail-stage"),
  "mermaid-diagram": () => import("@/components/previews/mermaid-diagram"),
  "expandable-segmented-tabs": () =>
    import("@/components/previews/expandable-segmented-tabs"),
  "expandable-tabs": () => import("@/components/previews/expandable-tabs"),
  "expandable-panel": () => import("@/components/previews/expandable-panel"),
  "navigation-menu": () => import("@/components/previews/navigation-menu"),
  "text-morph": () => import("@/components/previews/text-morph"),
  "expandable-dialog": () => import("@/components/previews/expandable-dialog"),
  "context-cursor": () => import("@/components/previews/context-cursor"),
  "feedback-popover": () => import("@/components/previews/feedback-popover"),
  "multi-step": () => import("@/components/previews/multi-step"),
  "adaptive-drawer": () => import("@/components/previews/adaptive-drawer"),
  "staggered-entrance": () =>
    import("@/components/previews/staggered-entrance"),
  "use-reduced-motion": () =>
    import("@/components/previews/use-reduced-motion"),
  "use-element-height": () =>
    import("@/components/previews/use-element-height"),
  "use-element-size-map": () =>
    import("@/components/previews/use-element-size-map"),
  "use-scroll-anchor": () => import("@/components/previews/use-scroll-anchor"),
  "use-scroll-progress": () =>
    import("@/components/previews/use-scroll-progress"),
  "use-swipe-navigation": () =>
    import("@/components/previews/use-swipe-navigation"),
  "use-sequence-player": () =>
    import("@/components/previews/use-sequence-player"),
  "deck-lift": () => import("@/components/previews/deck-lift"),
  "scroll-expand": () => import("@/components/previews/scroll-expand"),
  "ripple-scene": () => import("@/components/previews/ripple-scene"),
  "demo-tabs": () => import("@/components/previews/demo-tabs"),
  "vertical-scene": () => import("@/components/previews/vertical-scene"),
} satisfies Record<RegistryPreviewName, () => Promise<unknown>>;

type PreviewModule = { default: PreviewComponent };

/**
 * Every demo load started on this page, by name, whether a preload or a
 * render started it, so no demo is fetched twice: Turbopack builds a
 * preload's `import()` and the demo's own into different chunks of the same
 * file.
 */
const previewLoads = new Map<RegistryPreviewName, Promise<PreviewModule>>();

/** Records a load, and forgets it if it fails, so a later one tries again. */
function trackPreviewLoad<T extends PreviewModule>(
  name: RegistryPreviewName,
  load: Promise<T>,
): Promise<T> {
  previewLoads.set(name, load);
  load.catch(() => {
    if (previewLoads.get(name) === load) {
      previewLoads.delete(name);
    }
  });

  return load;
}

/**
 * Starts loading an item's demo, so a navigation to its page does not wait on
 * the chunk: a demo loads with its page's render, which a route prefetch does
 * not reach, and the navigation holds the old page until it arrives. Called
 * on a link's hover or focus, and for the fullscreen tour's neighbours. A
 * demo already loading or loaded is left alone.
 */
export function preloadRegistryPreview(name: string) {
  if (isRegistryPreviewName(name) && !previewLoads.has(name)) {
    trackPreviewLoad(name, previewLoaders[name]());
  }
}

/**
 * The load already started for a demo, which its `next/dynamic` loader takes
 * over rather than fetching the demo again. If that load fails, the demo
 * loads afresh instead: `next/dynamic` keeps whatever its loader settles
 * with, so a failed preload it took over would otherwise fail the render.
 */
function startedPreviewLoad(name: RegistryPreviewName) {
  return previewLoads
    .get(name)
    ?.catch(() => trackPreviewLoad(name, previewLoaders[name]()));
}

export function RegistryPreview({
  name,
  variant = "motion",
  presentation = "inline",
}: {
  name: string;
  variant?: string;
  presentation?: PreviewPresentation;
}) {
  const Preview = isRegistryPreviewName(name) ? previews[name] : undefined;
  return Preview ? (
    <Preview variant={variant} presentation={presentation} />
  ) : null;
}

export { PreviewCornerSlotProvider } from "@/components/previews/replayable-preview";
