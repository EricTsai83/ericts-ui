import {
  getRegistryStylePathPrefix,
  type RegistryStyle,
} from "@/lib/registry-style";

/**
 * The site offers two lines, both built on shadcn/ui and neither under the
 * other: Motion adds animated components, hooks and blocks to a project, and
 * Styles gives the shadcn/ui components it already has a new look. The
 * header names both, so a visitor can tell what each one is before choosing.
 */
export const docsNavItem = { href: "/docs", label: "Docs" } as const;

export const motionNav = {
  label: "Motion",
  description: "Animated components, hooks and blocks to add to shadcn/ui.",
  items: [
    {
      href: "/components",
      label: "Components",
      description: "Interface pieces and motion primitives",
    },
    {
      href: "/hooks",
      label: "Hooks",
      description: "Render-free behavior and motion utilities",
    },
    {
      href: "/blocks",
      label: "Blocks",
      description: "Patterns composed from several pieces",
    },
  ],
} as const;

/**
 * Every style but `base`, which is not a style anyone browses: its items are
 * the Motion line. Keyed by style so a new style fails to typecheck until it
 * has an entry.
 */
const styleNavEntries = {
  facet: {
    label: "Facet",
    description: "Beveled tiles in graphite, crimson and cream",
  },
} satisfies Record<
  Exclude<RegistryStyle, "base">,
  { label: string; description: string }
>;

export const styleNavItems = (
  Object.keys(styleNavEntries) as (keyof typeof styleNavEntries)[]
).map((style) => ({
  ...styleNavEntries[style],
  style,
  href: getRegistryStylePathPrefix(style),
}));

export const stylesNav = {
  label: "Styles",
  description: "New looks for the shadcn/ui components you already use.",
  items: styleNavItems,
} as const;

/** The site's top-level pages, for search: Docs and the Motion sections. */
export const primaryNavItems = [docsNavItem, ...motionNav.items] as const;

/** The two lines as the mobile menu lists them, each under its own name. */
export const mobileNavGroups = [motionNav, stylesNav].map(
  ({ label, items }) => ({ label, items }),
);
