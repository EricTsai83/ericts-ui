/**
 * `pnpm display:check`: holds `registry.json` and the site's display, style,
 * rename and preview data to the conventions in AGENTS.md.
 *
 * It imports the same modules the site runs on — `lib/registry` for kind and
 * style, `lib/registry-display` for the taxonomy, `lib/registry-renames` for
 * redirects, `lib/css-only-graph` for CSS-only variants — so it validates what
 * the site actually derives instead of a re-implementation of it. Facts the
 * typecheck already guarantees (no duplicate presentation entries, no
 * hand-written `kind`/`style`/`category` on one, preview map keys equal to
 * `registryPreviewNames`) are not re-checked here.
 *
 * Run with `tsx --conditions=react-server`, like `browse:check`.
 */
import fs from "node:fs";
import path from "node:path";
import process from "node:process";

import { collectCssOnlyGraph } from "@/lib/css-only-graph";
import {
  getRegistryItem,
  registryItems,
  type RegistryItem,
} from "@/lib/registry";
import {
  getRegistryDisplayItems,
  registryDisplayCategories,
  registryDisplayPresentation,
  type RegistryDisplayItem,
} from "@/lib/registry-display";
import {
  getRegistryKindFromCategory,
  getRegistryKindSegment,
  registryKindList,
  type RegistryKind,
} from "@/lib/registry-kind";
import { renamedRegistryItems } from "@/lib/registry-renames";
import {
  defaultRegistryStyle,
  getRegistryStyle,
  registryStyles,
} from "@/lib/registry-style";
import { canonicalSiteUrl } from "@/lib/site-url";
import { registryPreviewNames } from "@/components/registry-preview-names";
import registry from "@/registry.json";

type PublishedItem = {
  name?: unknown;
  registryDependencies?: unknown;
};

type PublishedRegistry = {
  homepage?: unknown;
  items?: PublishedItem[];
};

const root = process.cwd();
const canonicalRegistryHostname = new URL(canonicalSiteUrl).hostname;
const canonicalRegistryItemUrlPrefix = `${canonicalSiteUrl}/r/`;
const publicRDir = path.join(root, "public/r");
const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

/**
 * The shadcn `type` each display kind's items declare. `lib/registry` derives
 * an item's kind from where its files live; this is the independent statement
 * it is cross-checked against, so a hook filed under `ui/` (or a type that
 * derives no kind at all, leaving the item unlisted) is caught.
 */
const registryTypeByKind: Record<RegistryKind, string> = {
  component: "registry:ui",
  hook: "registry:hook",
  block: "registry:block",
};

const errors: string[] = [];

const registryNames = new Set(registryItems.map((item) => item.name));
const displayItems: RegistryDisplayItem[] = registryStyles.flatMap((style) =>
  getRegistryDisplayItems(undefined, style),
);
const displayNames = new Set(displayItems.map((item) => item.name));
const categorySlugsByKind = new Map<RegistryKind, Set<string>>(
  registryKindList.map((kind) => [
    kind,
    new Set(
      registryDisplayCategories
        .filter((category) => category.kind === kind)
        .map((category) => category.slug),
    ),
  ]),
);

async function main() {
  validateUniqueRegistryNames();
  validateCategorySlugs();
  validateKindsMatchTypes();
  validateDisplayPresentationNames();
  validateRegistryStyles();
  validateItemCategories();
  validateCategoriesAreOccupied();
  validateTitlesMatchNames();
  validatePreviews();
  validateRenames();
  validateRegistryFilesExist();
  await validateCssOnlyVariants();
  validatePublishedOutput();
  validateCanonicalRegistryUrls();

  if (errors.length > 0) {
    console.error("Registry display validation failed:");
    for (const error of errors) {
      console.error(`- ${error}`);
    }
    process.exit(1);
  }

  console.log("Registry display validation passed.");
}

function formatSlugs(slugs: Iterable<string>) {
  return [...slugs].join(", ") || "none";
}

/**
 * Display membership, renames and published payloads are all keyed by item
 * name, and `lib/registry` keeps only the last item of a repeated name.
 */
function validateUniqueRegistryNames() {
  const seen = new Set<string>();

  for (const item of registryItems) {
    if (seen.has(item.name)) {
      errors.push(
        `Duplicate registry item name in registry.json: ${item.name}`,
      );
    }

    seen.add(item.name);
  }
}

function validateCategorySlugs() {
  const seen = new Set<string>();

  for (const category of registryDisplayCategories) {
    if (!slugPattern.test(category.slug)) {
      errors.push(`Invalid category slug: ${category.slug}`);
    }

    const categoryKey = `${category.kind}:${category.slug}`;

    if (seen.has(categoryKey)) {
      errors.push(`Duplicate display category: ${categoryKey}`);
    }

    seen.add(categoryKey);
  }
}

/**
 * Every `registry:ui`/`registry:hook`/`registry:block` item is listed, under
 * the kind its type names. Membership itself is derived (`lib/registry-display`
 * lists every item of a display kind), so what can go wrong is the derivation
 * disagreeing with the item's declared type.
 */
function validateKindsMatchTypes() {
  const displayTypes = new Set(Object.values(registryTypeByKind));

  for (const item of registryItems) {
    const kind = getRegistryKindFromCategory(item.category);

    if (!kind) {
      if (displayTypes.has(item.type)) {
        errors.push(
          `Registry item "${item.name}" is ${item.type}, but no display kind is derived from its files, so the site never lists it — keep its files under registry/<style>/{ui,hooks,blocks}/.`,
        );
      }
      continue;
    }

    if (item.type !== registryTypeByKind[kind]) {
      errors.push(
        `Registry item "${item.name}" is ${item.type}, but its files list it as a ${kind} (/${getRegistryKindSegment(kind)}/) — expected ${registryTypeByKind[kind]}; move its files or fix its type.`,
      );
    }
  }
}

/**
 * A presentation entry for a name that is not listed would be silently
 * ignored, which is how one outlives the item it was written for.
 */
function validateDisplayPresentationNames() {
  for (const name of Object.keys(registryDisplayPresentation)) {
    if (!displayNames.has(name)) {
      errors.push(
        `registryDisplayPresentation has an entry for "${name}", which is not a listed registry item (${registryNames.has(name) ? "it has no display kind" : "no such item"}) — drop or rename the entry.`,
      );
    }
  }
}

/**
 * An item's style is read from its source directory, so every file must agree
 * on one. A non-base style's items also carry its name as a prefix, which
 * keeps the install names of two styles' versions of a component apart.
 *
 * `getRegistryStyle` reads only the first file and falls back to base for an
 * unknown directory; this check is what makes those shortcuts safe.
 */
function validateRegistryStyles() {
  const listedStyles: readonly string[] = registryStyles;

  for (const item of registryItems) {
    const styles = new Set(
      (item.files ?? []).map((file) => file.path.split("/")[1]),
    );
    const prefixedStyle = registryStyles.find(
      (candidate) =>
        candidate !== defaultRegistryStyle &&
        item.name.startsWith(`${candidate}-`),
    );

    // A theme ships tokens and CSS but no files, so its name carries the style.
    if (styles.size === 0 && item.type === "registry:theme") {
      if (!prefixedStyle) {
        errors.push(
          `Theme "${item.name}" has no files, so its name must start with a style's prefix ("<style>-").`,
        );
      }
      continue;
    }

    if (styles.size !== 1) {
      errors.push(
        `Registry item "${item.name}" has files in ${styles.size === 0 ? "no" : "more than one"} registry/<style>/ directory.`,
      );
      continue;
    }

    const [style] = styles;

    if (!listedStyles.includes(style)) {
      errors.push(
        `Registry item "${item.name}" lives in registry/${style}/, which is not a style listed in lib/registry-style.ts.`,
      );
      continue;
    }

    if (getRegistryStyle(item) !== style) {
      errors.push(
        `Registry item "${item.name}" lives in registry/${style}/ but lib/registry-style reads it as ${getRegistryStyle(item)}.`,
      );
    }

    if (style !== defaultRegistryStyle && prefixedStyle !== style) {
      errors.push(
        `Registry item "${item.name}" is in the ${style} style, so its name must start with "${style}-".`,
      );
    }

    if (style === defaultRegistryStyle && prefixedStyle) {
      errors.push(
        `Registry item "${item.name}" starts with "${prefixedStyle}-" but lives in registry/${style}/ — move it to registry/${prefixedStyle}/ or rename it.`,
      );
    }
  }
}

/**
 * The published `registry.json` categories and this site's information
 * architecture are one taxonomy: an item's `categories[0]` *is* its display
 * category, so it must be one of its own kind's slugs. They used to be two
 * uncoordinated vocabularies — 31 slugs against 22, with nothing comparing
 * them — which is how a card labeled "drawer" came to sit under an "Overlays"
 * heading, and how 26 of 42 items drifted apart unnoticed.
 *
 * Extra entries stay legal for genuine cross-filing, but only from the same
 * kind's vocabulary; anything more specific belongs in `meta.tags`.
 */
function validateItemCategories() {
  for (const item of displayItems) {
    const kindSlugs = categorySlugsByKind.get(item.kind) ?? new Set<string>();
    const categories = getRegistryItem(item.name)?.categories ?? [];

    if (categories.length === 0) {
      errors.push(
        `Registry item "${item.name}" declares no categories; categories[0] is its display category, one of the ${item.kind} categories: ${formatSlugs(kindSlugs)}.`,
      );
      continue;
    }

    const [primary, ...extras] = categories;

    if (!kindSlugs.has(primary)) {
      errors.push(
        `Registry item "${item.name}" lists categories[0] "${primary}", which is not a ${item.kind} category — categories[0] is its display category, one of: ${formatSlugs(kindSlugs)}.`,
      );
    }

    for (const extra of extras) {
      if (!kindSlugs.has(extra)) {
        errors.push(
          `Registry item "${item.name}" lists category "${extra}", which is not a ${item.kind} category — move it to meta.tags.`,
        );
      }
    }
  }
}

/**
 * A category may only exist once something occupies it. The taxonomy had
 * accumulated ten empty buckets copied from a generic app-blocks template
 * (auth, dashboard, commerce, settings…), each advertising a scope this registry
 * never had; they stayed invisible because the navigation drops empty groups, so
 * nothing surfaced the rot. Occupancy counts browsable items only — a category
 * reachable from no page is just as dead as one with no items at all.
 */
function validateCategoriesAreOccupied() {
  const occupied = new Set(
    displayItems
      .filter((item) => item.browsable !== false)
      .map((item) => `${item.kind}:${item.category}`),
  );

  for (const category of registryDisplayCategories) {
    if (!occupied.has(`${category.kind}:${category.slug}`)) {
      errors.push(
        `Display category ${category.kind}:${category.slug} has no browsable items — remove it instead of shipping an empty bucket.`,
      );
    }
  }
}

/**
 * An item's title must open with its own name, so the two can never describe
 * different components — `text-morph` titled "Morphing Text" and
 * `staggered-entrance` titled "Staggered List" (which also implied it only worked
 * on lists) both drifted this way, and `expandable-modal` titled "Expandable
 * Dialog" disagreed with its own file name.
 *
 * Comparison ignores case and punctuation, so "Multi-Step Flow" satisfies
 * `multi-step` and "useScrollProgress" satisfies `use-scroll-progress`. Trailing
 * words stay legal: a title may qualify the name ("Ripple Scene Gallery"), it
 * just may not contradict it.
 */
function validateTitlesMatchNames() {
  const normalize = (value: string) =>
    value.toLowerCase().replace(/[^a-z0-9]/g, "");

  for (const item of registryItems) {
    if (typeof item.title !== "string") {
      continue;
    }

    if (!normalize(item.title).startsWith(normalize(item.name))) {
      errors.push(
        `Registry item "${item.name}" is titled "${item.title}", which does not open with its name — rename one so they agree.`,
      );
    }
  }
}

/**
 * Every browsable item has a live preview, and every preview belongs to a
 * listed item — a preview left behind by a rename renders for no page.
 */
function validatePreviews() {
  const previewNames = new Set<string>(registryPreviewNames);

  for (const item of displayItems) {
    if (item.browsable !== false && !previewNames.has(item.name)) {
      errors.push(
        `Browsable display item is missing RegistryPreview: ${item.name} (add it to components/registry-preview-names.ts and components/registry-preview.tsx).`,
      );
    }
  }

  for (const name of previewNames) {
    if (!displayNames.has(name)) {
      errors.push(
        `RegistryPreview has an entry for "${name}", which is not a listed registry item — drop it, or rename it with the item.`,
      );
    }
  }
}

/**
 * Each rename becomes redirects from the old name's item page, fullscreen view
 * and `/r/<old>.json` to the new name's (next.config.ts). A redirect only works
 * if its target exists, a redirect from a live name would hide that item's own
 * pages, and one target that is itself an old name sends users through two
 * hops (or a loop).
 */
function validateRenames() {
  const sources = new Set<string>();

  for (const [from, to] of renamedRegistryItems) {
    if (sources.has(from)) {
      errors.push(`lib/registry-renames.ts renames "${from}" more than once.`);
    }

    sources.add(from);

    if (!slugPattern.test(from)) {
      errors.push(
        `lib/registry-renames.ts has an invalid old name: "${from}".`,
      );
    }

    if (registryNames.has(from)) {
      errors.push(
        `lib/registry-renames.ts redirects "${from}" to "${to}", but "${from}" is a live registry item — its own pages and /r/${from}.json would be unreachable. Drop the rename or rename the item.`,
      );
    }

    if (!registryNames.has(to)) {
      errors.push(
        `lib/registry-renames.ts redirects "${from}" to "${to}", which is not a registry item — point it at the item's current name.`,
      );
    }
  }

  for (const [from, to] of renamedRegistryItems) {
    if (sources.has(to)) {
      errors.push(
        `lib/registry-renames.ts chains "${from}" -> "${to}", which is itself renamed — point "${from}" straight at the final name.`,
      );
    }
  }
}

function validateRegistryFilesExist() {
  for (const item of registryItems) {
    for (const file of item.files ?? []) {
      if (!fs.existsSync(path.join(root, file.path))) {
        errors.push(
          `Registry item "${item.name}" declares missing file: ${file.path}`,
        );
      }
    }
  }
}

/**
 * Walks the same import graph the site renders (lib/registry-code.tsx), via
 * the shared collector, so a variant this validator accepts is exactly the
 * one shown in the CSS-only code panel.
 */
async function validateCssOnlyVariants() {
  const cssOnlyDirectory = path.join(root, "registry/base/css-only");
  const readCssOnlySource = (fileName: string) => {
    const filePath = path.join(cssOnlyDirectory, fileName);

    return fs.existsSync(filePath) ? fs.readFileSync(filePath, "utf8") : null;
  };

  for (const item of registryItems) {
    if (!item.hasCssOnly) {
      continue;
    }

    const graph = await collectCssOnlyGraph(item.name, readCssOnlySource);

    if (!graph.has(`${item.name}.tsx`)) {
      errors.push(
        `Registry item "${item.name}" sets meta.cssOnly but registry/base/css-only/${item.name}.tsx is missing.`,
      );
      continue;
    }

    if (![...graph.keys()].some((fileName) => fileName.endsWith(".css"))) {
      errors.push(
        `Registry item "${item.name}" sets meta.cssOnly but its CSS-only source does not import a reachable CSS file.`,
      );
    }
  }
}

function listPublishedItemFiles() {
  return fs
    .readdirSync(publicRDir)
    .filter((file) => file.endsWith(".json") && file !== "registry.json");
}

function validatePublishedOutput() {
  for (const name of registryNames) {
    if (!fs.existsSync(path.join(publicRDir, `${name}.json`))) {
      errors.push(
        `Registry item "${name}" has no published payload in public/r — run pnpm registry:build.`,
      );
    }
  }

  for (const file of listPublishedItemFiles()) {
    const name = file.slice(0, -".json".length);

    if (!registryNames.has(name)) {
      errors.push(
        `public/r/${file} does not match any registry item — stale artifact from a rename?`,
      );
    }
  }
}

function readPublishedJson(file: string): PublishedRegistry & PublishedItem {
  return JSON.parse(fs.readFileSync(path.join(publicRDir, file), "utf8"));
}

function validateCanonicalRegistryUrls() {
  const publishedRegistry: PublishedRegistry =
    readPublishedJson("registry.json");

  if (registry.homepage !== canonicalSiteUrl) {
    errors.push(`registry.json homepage must be ${canonicalSiteUrl}.`);
  }

  if (publishedRegistry.homepage !== canonicalSiteUrl) {
    errors.push(
      `public/r/registry.json homepage must be ${canonicalSiteUrl} - run pnpm registry:build.`,
    );
  }

  validateRegistryDependencyUrls(registryItems);
  validateRegistryDependencyUrls(publishedRegistry.items ?? []);

  for (const file of listPublishedItemFiles()) {
    validateRegistryDependencyUrls([readPublishedJson(file)]);
  }
}

function validateRegistryDependencyUrls(
  items: ReadonlyArray<PublishedItem | RegistryItem>,
) {
  for (const item of items) {
    const dependencies = Array.isArray(item.registryDependencies)
      ? item.registryDependencies
      : [];

    for (const dependency of dependencies) {
      if (
        typeof dependency === "string" &&
        isRegistryAbsoluteUrl(dependency) &&
        !dependency.startsWith(canonicalRegistryItemUrlPrefix)
      ) {
        errors.push(
          `Registry dependency for "${String(item.name)}" must use ${canonicalRegistryItemUrlPrefix}.`,
        );
      }
    }
  }
}

function isRegistryAbsoluteUrl(value: string) {
  if (!value.startsWith("http://") && !value.startsWith("https://")) {
    return false;
  }

  try {
    return new URL(value).hostname === canonicalRegistryHostname;
  } catch {
    return false;
  }
}

main().catch((error: unknown) => {
  console.error(error);
  process.exit(1);
});
