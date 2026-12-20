import type { PreviewDeviceId } from "@/lib/preview-device";
import { registryItems, type RegistryItem } from "@/lib/registry";
import {
  getRegistryKindFromCategory,
  type RegistryKind,
} from "@/lib/registry-kind";
import { defaultRegistryStyle, type RegistryStyle } from "@/lib/registry-style";

type RegistryDisplayViewport = "centered" | "wide" | "full";

/**
 * How an item's preview is presented — the only thing about a display item this
 * file states. Everything else is derived from the item's `registry.json` entry:
 * `kind` from where its files live (`lib/registry`), `style` from its
 * `registry/<style>/` directory, and `category` from its first `categories`
 * entry, because a hand-written copy of a fact `registry.json` already states
 * can only ever agree with it or be a bug.
 */
type RegistryDisplayPresentation = {
  /** `false` keeps the item in its list but out of the fullscreen tour. */
  browsable?: boolean;
  viewport?: RegistryDisplayViewport;
  defaultVariant?: string;
  /**
   * Preview this item inside a resizable device frame, opening at the named
   * device. Only for items whose layout is driven by their own box — a
   * `@container` block reacts to the frame exactly as it would to a real
   * viewport, while anything laid out with `sm:`/`md:` media queries or `dvh`
   * units cannot see the frame at all and would sit there unchanged while the
   * toolbar claims to be resizing it.
   */
  resizable?: PreviewDeviceId;
};

export type RegistryDisplayItem = RegistryDisplayPresentation & {
  name: string;
  /** The item's `categories[0]`: a slug from `registryDisplayCategories`. */
  category: string;
  kind: RegistryKind;
  /** Derived like `kind`, from where the item's source lives. */
  style: RegistryStyle;
  title: string;
  description?: string;
  href: string;
  viewHref: string;
  registryUrl: string;
  tags: string[];
  effects: string[];
};

type RegistryDisplayCategory = {
  slug: string;
  kind: RegistryKind;
  label: string;
  description: string;
};

/**
 * The registry's one taxonomy. An item's display category *is* its first
 * `registry.json` `categories` entry, so the published payload and this site's
 * information architecture cannot drift; `pnpm display:check` holds every
 * item's `categories` to this list, for the item's own kind.
 *
 * Two rules keep the list honest. Categories describe *what an item is*, never
 * *that it animates* — every item here animates, so an "animation" category
 * sorts nothing. And a category only exists once something occupies it: the
 * list previously carried ten empty buckets inherited from a generic app-blocks
 * template (auth, dashboard, commerce…), which advertised a scope this registry
 * never had.
 *
 * Ordered concrete → abstract, which is the order groups render on the homepage
 * and in the demo browser's category jumps.
 */
export const registryDisplayCategories = [
  {
    slug: "action",
    kind: "component",
    label: "Actions",
    description: "Buttons whose motion reports what the action is doing.",
  },
  {
    slug: "form",
    kind: "component",
    label: "Form",
    description: "Inputs and form controls for focused interaction states.",
  },
  {
    slug: "navigation",
    kind: "component",
    label: "Tabs & Navigation",
    description:
      "Tab lists, selectable rails, and menus with roving focus and a moving indicator.",
  },
  {
    slug: "overlay",
    kind: "component",
    label: "Overlays",
    description:
      "Dialogs, drawers, popovers, and panels that float above the page.",
  },
  {
    slug: "display",
    kind: "component",
    label: "Display",
    description:
      "Read-only output — status, text, and elapsed time — where motion carries the change.",
  },
  {
    slug: "layout",
    kind: "component",
    label: "Layout & Flow",
    description:
      "Structural primitives that measure, arrange, and transition changing content.",
  },
  {
    slug: "motion-primitive",
    kind: "component",
    label: "Motion Primitives",
    description:
      "Reusable motion behaviors that animate icons, elements, and nested content.",
  },
  {
    slug: "app-pattern",
    kind: "block",
    label: "App Patterns",
    description:
      "Composed product interfaces for navigation, rich content, and complete screen states.",
  },
  {
    slug: "marketing",
    kind: "block",
    label: "Marketing Scenes",
    description:
      "Immersive scroll heroes and scene galleries for marketing surfaces.",
  },
  {
    slug: "accessibility",
    kind: "hook",
    label: "Accessibility",
    description: "Hooks that adapt interfaces to user preferences.",
  },
  {
    slug: "measurement",
    kind: "hook",
    label: "Measurement",
    description: "Hooks for measuring rendered element dimensions.",
  },
  {
    slug: "motion",
    kind: "hook",
    label: "Motion",
    description:
      "Hooks that drive scroll-linked, gesture-linked, and eased movement.",
  },
] as const satisfies readonly RegistryDisplayCategory[];

/**
 * Presentation overrides, keyed by item name; an item without an entry takes
 * the defaults (centered viewport, browsable, `motion` variant, fixed frame).
 *
 * Membership is not declared: every registry item of a display kind (component,
 * hook, block) is listed, in its `categories[0]` group. Browsing sorts display
 * names; category browsing follows the taxonomy above and sorts names inside
 * each group, shared by the list, homepage, and fullscreen tour.
 * `pnpm display:check` rejects an entry for a name that is not a display item,
 * so a rename or removal cannot leave one behind.
 */
export const registryDisplayPresentation = {
  "filter-tags": { viewport: "wide" },
  "expandable-tabs": { viewport: "wide" },
  "navigation-menu": { viewport: "wide" },
  "expandable-panel": { viewport: "wide" },
  "smooth-height": { defaultVariant: "motion" },
  "expandable-toolbar": { viewport: "wide" },
  "scan-reveal": { viewport: "wide" },
  "stroke-trace": { viewport: "wide" },
  "context-cursor": { viewport: "wide" },
  "double-tap-like": { viewport: "wide" },
  timeline: { viewport: "wide" },
  "rail-stage": { viewport: "wide" },
  "mermaid-diagram": { viewport: "wide" },
  "use-element-size-map": { viewport: "wide" },
  "deck-lift": { viewport: "full", resizable: "mobile" },
  "scroll-expand": { viewport: "full" },
  "ripple-scene": { viewport: "full" },
  "demo-tabs": { viewport: "wide" },
  "vertical-scene": { viewport: "full" },
} as const satisfies Readonly<Record<string, RegistryDisplayPresentation>>;

const presentationByName: Readonly<
  Partial<Record<string, RegistryDisplayPresentation>>
> = registryDisplayPresentation;

const registryDisplayItems = registryItems.flatMap((item) => {
  const displayItem = createDisplayItem(item);

  return displayItem ? [displayItem] : [];
});

const registryDisplayItemByName = new Map(
  registryDisplayItems.map((item) => [item.name, item]),
);

/** The items one style lists, optionally of one kind. */
export function getRegistryDisplayItems(
  kind?: RegistryKind,
  style: RegistryStyle = defaultRegistryStyle,
): RegistryDisplayItem[] {
  return registryDisplayItems.filter(
    (item) => item.style === style && (!kind || item.kind === kind),
  );
}

export function getRegistryDisplayItem(name: string) {
  return registryDisplayItemByName.get(name);
}

export function getRegistryDisplayCategoryDetails(
  kind: RegistryKind,
): RegistryDisplayCategory[] {
  return registryDisplayCategories.filter((category) => category.kind === kind);
}

export function getRegistryDisplayItemsByCategory(
  kind: RegistryKind,
  category: string,
  style: RegistryStyle = defaultRegistryStyle,
) {
  return registryDisplayItems.filter(
    (item) =>
      item.style === style && item.kind === kind && item.category === category,
  );
}

/**
 * An item of no display kind (a theme) is not listed. An item whose
 * `categories[0]` is missing or unknown still is, under that slug: it then sits
 * in no category group, so the browse compiler rejects it as missing rather
 * than the site quietly dropping it, and `pnpm display:check` names the cause.
 */
function createDisplayItem(
  item: RegistryItem,
): RegistryDisplayItem | undefined {
  const kind = getRegistryKindFromCategory(item.category);

  if (!kind) {
    return undefined;
  }

  return {
    ...presentationByName[item.name],
    name: item.name,
    category: item.categories?.[0] ?? "",
    kind,
    style: item.style,
    title: item.title ?? item.name,
    description: item.description,
    href: item.href,
    // Only the base style has a fullscreen tour.
    viewHref:
      item.style === defaultRegistryStyle ? `/view/base/${item.name}` : "",
    registryUrl: item.registryUrl,
    tags: item.meta?.tags ?? [],
    effects: item.meta?.effects ?? [],
  };
}
