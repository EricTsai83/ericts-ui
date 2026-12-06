import {
  getRegistryStylePathPrefix,
  type RegistryStyle,
} from "@/lib/registry-style";

export const primaryNavItems = [
  { href: "/docs", label: "Docs" },
  { href: "/components", label: "Components" },
  { href: "/hooks", label: "Hooks" },
  { href: "/blocks", label: "Blocks" },
] as const;

/**
 * The header's Styles menu: every style but `base`, which is the site itself.
 * Keyed by style so a new style fails to typecheck until it has an entry.
 */
const styleNavEntries = {
  facet: {
    label: "Facet",
    description: "shadcn components as bevelled tiles",
  },
} satisfies Record<
  Exclude<RegistryStyle, "base">,
  { label: string; description: string }
>;

export const styleNavItems = Object.entries(styleNavEntries).map(
  ([style, entry]) => ({
    ...entry,
    href: getRegistryStylePathPrefix(style as RegistryStyle),
  }),
);
