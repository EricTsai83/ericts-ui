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
const previews: Record<RegistryPreviewName, PreviewComponent> = {
  "scan-reveal": dynamic(() => import("@/components/previews/scan-reveal")),
  "text-decode": dynamic(() => import("@/components/previews/text-decode")),
  "change-highlight": dynamic(
    () => import("@/components/previews/change-highlight"),
  ),
  "stroke-trace": dynamic(() => import("@/components/previews/stroke-trace")),
  "ring-hud": dynamic(() => import("@/components/previews/ring-hud")),
  "download-button": dynamic(
    () => import("@/components/previews/download-button"),
  ),
  "expandable-subscribe": dynamic(
    () => import("@/components/previews/expandable-subscribe"),
  ),
  "smooth-height": dynamic(() => import("@/components/previews/smooth-height")),
  timer: dynamic(() => import("@/components/previews/timer")),
  "copy-button": dynamic(() => import("@/components/previews/copy-button")),
  "icon-swap": dynamic(() => import("@/components/previews/icon-swap")),
  like: dynamic(() => import("@/components/previews/like")),
  "like-button": dynamic(() => import("@/components/previews/like-button")),
  "like-burst": dynamic(() => import("@/components/previews/like-burst")),
  "check-mark": dynamic(() => import("@/components/previews/check-mark")),
  "shy-heart": dynamic(() => import("@/components/previews/shy-heart")),
  jitter: dynamic(() => import("@/components/previews/jitter")),
  squeeze: dynamic(() => import("@/components/previews/squeeze")),
  "playful-bounce": dynamic(
    () => import("@/components/previews/playful-bounce"),
  ),
  heartbeat: dynamic(() => import("@/components/previews/heartbeat")),
  "projected-shadow": dynamic(
    () => import("@/components/previews/projected-shadow"),
  ),
  "status-badge": dynamic(() => import("@/components/previews/status-badge")),
  "status-button": dynamic(() => import("@/components/previews/status-button")),
  "facet-button": dynamic(() => import("@/components/previews/facet-button")),
  "facet-badge": dynamic(() => import("@/components/previews/facet-badge")),
  "facet-input": dynamic(() => import("@/components/previews/facet-input")),
  "facet-textarea": dynamic(
    () => import("@/components/previews/facet-textarea"),
  ),
  "facet-tabs": dynamic(() => import("@/components/previews/facet-tabs")),
  "facet-toggle": dynamic(() => import("@/components/previews/facet-toggle")),
  "facet-toggle-group": dynamic(
    () => import("@/components/previews/facet-toggle-group"),
  ),
  "facet-kbd": dynamic(() => import("@/components/previews/facet-kbd")),
  "facet-card": dynamic(() => import("@/components/previews/facet-card")),
  "facet-checkbox": dynamic(
    () => import("@/components/previews/facet-checkbox"),
  ),
  "facet-switch": dynamic(() => import("@/components/previews/facet-switch")),
  "facet-radio-group": dynamic(
    () => import("@/components/previews/facet-radio-group"),
  ),
  "facet-select": dynamic(() => import("@/components/previews/facet-select")),
  "facet-dialog": dynamic(() => import("@/components/previews/facet-dialog")),
  "facet-tooltip": dynamic(() => import("@/components/previews/facet-tooltip")),
  "facet-popover": dynamic(() => import("@/components/previews/facet-popover")),
  "facet-dropdown-menu": dynamic(
    () => import("@/components/previews/facet-dropdown-menu"),
  ),
  "facet-sonner": dynamic(() => import("@/components/previews/facet-sonner")),
  "facet-alert": dynamic(() => import("@/components/previews/facet-alert")),
  "facet-separator": dynamic(
    () => import("@/components/previews/facet-separator"),
  ),
  "expandable-toggle-button": dynamic(
    () => import("@/components/previews/expandable-toggle-button"),
  ),
  "floating-shortcut-button": dynamic(
    () => import("@/components/previews/floating-shortcut-button"),
  ),
  "arc-menu": dynamic(() => import("@/components/previews/arc-menu")),
  "play-button": dynamic(() => import("@/components/previews/play-button")),
  "sliding-play-button": dynamic(
    () => import("@/components/previews/sliding-play-button"),
  ),
  "seek-button": dynamic(() => import("@/components/previews/seek-button")),
  "floating-select": dynamic(
    () => import("@/components/previews/floating-select"),
  ),
  "adaptive-switch": dynamic(
    () => import("@/components/previews/adaptive-switch"),
  ),
  "expandable-slider": dynamic(
    () => import("@/components/previews/expandable-slider"),
  ),
  "expandable-toolbar": dynamic(
    () => import("@/components/previews/expandable-toolbar"),
  ),
  "otp-input": dynamic(() => import("@/components/previews/otp-input")),
  "nav-link": dynamic(() => import("@/components/previews/nav-link")),
  "highlight-tabs": dynamic(
    () => import("@/components/previews/highlight-tabs"),
  ),
  "filter-tags": dynamic(() => import("@/components/previews/filter-tags")),
  "sliding-list": dynamic(() => import("@/components/previews/sliding-list")),
  "rail-list": dynamic(() => import("@/components/previews/rail-list")),
  "rail-stage": dynamic(() => import("@/components/previews/rail-stage")),
  "mermaid-diagram": dynamic(
    () => import("@/components/previews/mermaid-diagram"),
  ),
  "expandable-segmented-tabs": dynamic(
    () => import("@/components/previews/expandable-segmented-tabs"),
  ),
  "expandable-tabs": dynamic(
    () => import("@/components/previews/expandable-tabs"),
  ),
  "expandable-panel": dynamic(
    () => import("@/components/previews/expandable-panel"),
  ),
  "navigation-menu": dynamic(
    () => import("@/components/previews/navigation-menu"),
  ),
  "text-morph": dynamic(() => import("@/components/previews/text-morph")),
  "expandable-dialog": dynamic(
    () => import("@/components/previews/expandable-dialog"),
  ),
  "context-cursor": dynamic(
    () => import("@/components/previews/context-cursor"),
  ),
  "feedback-popover": dynamic(
    () => import("@/components/previews/feedback-popover"),
  ),
  "multi-step": dynamic(() => import("@/components/previews/multi-step")),
  "adaptive-drawer": dynamic(
    () => import("@/components/previews/adaptive-drawer"),
  ),
  "staggered-entrance": dynamic(
    () => import("@/components/previews/staggered-entrance"),
  ),
  "use-reduced-motion": dynamic(
    () => import("@/components/previews/use-reduced-motion"),
  ),
  "use-element-height": dynamic(
    () => import("@/components/previews/use-element-height"),
  ),
  "use-element-size-map": dynamic(
    () => import("@/components/previews/use-element-size-map"),
  ),
  "use-scroll-anchor": dynamic(
    () => import("@/components/previews/use-scroll-anchor"),
  ),
  "use-scroll-progress": dynamic(
    () => import("@/components/previews/use-scroll-progress"),
  ),
  "use-swipe-navigation": dynamic(
    () => import("@/components/previews/use-swipe-navigation"),
  ),
  "use-sequence-player": dynamic(
    () => import("@/components/previews/use-sequence-player"),
  ),
  "deck-lift": dynamic(() => import("@/components/previews/deck-lift")),
  "scroll-expand": dynamic(() => import("@/components/previews/scroll-expand")),
  "ripple-scene": dynamic(() => import("@/components/previews/ripple-scene")),
  "demo-tabs": dynamic(() => import("@/components/previews/demo-tabs")),
  "vertical-scene": dynamic(
    () => import("@/components/previews/vertical-scene"),
  ),
};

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
