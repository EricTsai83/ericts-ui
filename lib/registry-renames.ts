/**
 * Old item name -> current name. Each pair keeps three URLs alive: the item page,
 * the fullscreen view, and `/r/<name>.json`, which is the install command users
 * have already pasted into their own projects.
 *
 * `next.config.ts` turns these into redirects, so this module stays plain data
 * with relative imports only. `pnpm display:check` holds the list to what a
 * redirect needs: every target is a live item, no old name is one (a live item
 * would be shadowed by its own redirect), and no target is itself an old name
 * (a chain would take two hops). When renaming an item that was already renamed,
 * point the earlier entries straight at the newest name.
 */
export const renamedRegistryItems = [
  ["morph", "text-morph"],
  ["animated-modal", "expandable-dialog"],
  ["feedback", "feedback-popover"],
  ["orchestration", "staggered-entrance"],
  // Dropped the `-animation` suffix: the category (Motion Primitives, Display)
  // already says these animate, and two of them exported
  // `Heartbeat`/`ProjectedShadow` anyway.
  ["check-animation", "check-mark"],
  ["jitter-animation", "jitter"],
  ["squeeze-animation", "squeeze"],
  ["heartbeat-animation", "heartbeat"],
  ["projected-shadow-animation", "projected-shadow"],
  // Settled the expanding-/expandable- split on the capability form, matching
  // Collapsible/Resizable in the surrounding shadcn vocabulary.
  ["expanding-toggle-button", "expandable-toggle-button"],
  ["expanding-slider", "expandable-slider"],
  ["expanding-segmented-tabs", "expandable-segmented-tabs"],
  ["expanding-panel", "expandable-panel"],
  ["expandable-modal", "expandable-dialog"],
  // Named for the move rather than for what the deck holds: it is a deck of any
  // cards, not a wallet's.
  ["card-lift", "deck-lift"],
] as const satisfies ReadonlyArray<readonly [from: string, to: string]>;
