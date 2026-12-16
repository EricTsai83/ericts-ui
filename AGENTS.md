# AGENTS.md

## Project Snapshot

ericts/ui is a shadcn-compatible component registry for polished, motion-focused UI components, hooks, and blocks. The public site documents the registry, lets developers browse previews, and provides a predictable path to install registry items.

## Package Manager

- Use `pnpm`; the project declares `packageManager` as pnpm.
- Do not use `bun`, `npm`, or `yarn` commands unless the user explicitly asks.
- Do not run production builds unless explicitly asked, except `pnpm registry:build` when validating registry output.

## Task Completion Requirements

- Run `pnpm format`, then `pnpm lint`, `pnpm typecheck`, `pnpm display:check`, and `pnpm test` before considering code changes complete. CI runs `pnpm format:check`.
- Run `pnpm registry:build` when changing files under `registry/`, `registry.json`, install snippets, or registry metadata. It formats `registry/` and `registry.json` with Prettier first, so `public/r` always embeds formatted source.
- Run `pnpm display:check` whenever registry metadata or display config changes.
- Formatting is Prettier (`prettier.config.mjs`), set up like shadcn/ui: sorted imports and sorted Tailwind classes, keeping this repo's semicolons. Tests run via `pnpm test` (vitest).
- Node.js: development and CI run 26 (`.node-version`); production runs 24, the newest major Vercel deploys. `engines` admits both, and `@types/node` tracks 24 so code stays within the production runtime.
- If a validation command cannot run or fails for an unrelated existing issue, report that clearly with the relevant error.

## TypeScript & React

- Never use `any` unless 100% necessary or specifically instructed.

## Registry Conventions

Naming and categories are enforced by `pnpm display:check`; read the JSDoc in
`lib/registry-display.ts` and `scripts/validate-registry-display.ts` before
adding an item. The rules that a validator cannot check:

- **Renaming items is allowed.** Consumers copy source into their own repo, so
  there is no semver contract. Update in-repo callers and add the old name to
  `renamedRegistryItems` in `lib/registry-renames.ts`, which keeps
  `/r/<name>.json` — the install command people have already pasted — resolving.
- **Categories describe what an item is, never that it animates.** Every item
  animates, so an "animation" category sorts nothing. Add a category only when an
  item occupies it.
- **Styles are directories.** An item's style is read from `registry/<style>/`
  (listed in `lib/registry-style.ts`), never declared; a file-less
  `registry:theme` item takes it from its `<style>-` name prefix instead. `base`
  owns the site's root sections; every other style is prefixed (`facet-*`),
  listed only under `/<style>`, and kept out of base lists, the homepage, and
  the fullscreen tour.
- **Facet components are the shadcn ones plus bevels, and replace them.**
  Each copies the Base UI shadcn component's file name, exports, variants and
  sizes, adds the bevel utilities, and depends on `facet-theme`. It installs
  over shadcn's copy (`registry/facet/ui/button.tsx` → `@ui/button.tsx`, with
  `--overwrite` on its page), so code that already imports `Button` changes
  without an edit; never prefix, rename, or drop one of shadcn's exports. Site
  code alias-imports one only where a base component has the same name. Theme
  values live only in `lib/facet-theme.ts`; `tests/facet-theme.test.ts` keeps
  the registry item and the utilities in `app/globals.css` identical to it.
- **A raised Facet key never changes color under a press; a key in a groove
  may.** The light is the same above a key standing free on the page whether it
  is up or down, so a Button, Select trigger or link Badge uses
  `bevel-pressed`: smaller, shadow gone, face and facets unchanged. A Toggle's
  key stands up out of its own socket, so it too only steps smaller and lights
  its legend. A key sunk in a tray it shares with others (a joined Toggle
  Group, Tabs) loses some of that light, so it uses `bevel-down`, which softens
  its facets. Flat parts (a ghost
  button, a sidebar row) keep their hover tint under a press and add no darker
  one; a flat Toggle still fills, since the fill is its on state.
- **`ref` points at a DOM node**, matching React 19 ref-as-prop. Imperative
  handles go on a separate prop (`controlsRef`, `inputRef`). Guarded by
  `tests/registry-ref-forwarding.test.tsx`; components whose root ref is also used
  internally must merge via callback ref rather than spreading, and return a
  cleanup that runs the consumer's own (the file-local `assignRef`).
- **Time props**: `<state>Duration` for how long a transient state shows,
  `duration` (ms) for CSS-driven animation, `transition` (Motion object) for
  Motion-driven.
- **Slot classes use two shapes on purpose**: a `classNames` object for
  many-slot components, flat `*ClassName` props for few-slot ones. Do not
  unify them.
- **Invariants for every new component**: controlled/uncontrolled must be
  non-latching; animated components must honor `prefers-reduced-motion`; every
  effect, observer, and timer must clean up.
- Deliberate local exceptions, so they are not "fixed" later: `RailList` and
  `SlidingList` accept arrow keys on both axes (`vertical-scene` depends on it),
  and the two `CopyButton` variants use different state attributes
  (`data-copied` vs `data-state`), each self-consistent.

## Maintainability

1. Performance first.
2. Reliability first.

If a tradeoff is required, choose correctness and robustness over short-term convenience.

## Design Review

When a UI change is judged by AI design reviewers, use two independent judges
per round, and count the round as passing only when both score 9.5 or higher:

- Claude: `claude-opus-5-5`, effort `high`.
- GPT (Codex): `gpt-6.1-sol`, reasoning effort `high`.

Name these models explicitly rather than relying on a provider default. If one
is unavailable, say so; do not switch to another model unless asked.

Every round after the first is a verification round. Each judge's brief lists
the previous round's findings and what was done about each. A judge then holds
the score under 9.5 only for a prior finding left unresolved or made worse, or
for a new material defect: something a user would notice as broken, misaligned
or inconsistent. Nudges under about 4px, caption wording, matters of taste and
decisions already settled in the brief do not count against the score.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
