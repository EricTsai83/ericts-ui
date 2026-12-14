export type RegistryKind = "component" | "hook" | "block";

type RegistryKindDefinition = {
  kind: RegistryKind;
  /** URL segment this kind's routes live under: `/components/otp-input`. */
  segment: string;
  /** The `category` `lib/registry` derives for this kind's registry items. */
  registryCategory: string;
  /** One of the kind, in a sentence or a label: "Component page". */
  label: string;
  /** Many of the kind, as a heading or a nav entry. */
  groupLabel: string;
  /** What the kind holds, under its nav entry. */
  navDescription: string;
};

/**
 * What each kind is called, where it lives, and the order kinds rank in. Every
 * other mapping between the three vocabularies — display kind, URL segment,
 * registry category — is derived from this table, because they used to be
 * spelled out separately in `getHref`, in the item page's back-link map, and in
 * three copied route directories, so adding a kind meant finding all of them.
 *
 * Declaration order is rank order: components lead search results, then hooks,
 * then blocks.
 */
const registryKinds = [
  {
    kind: "component",
    segment: "components",
    registryCategory: "ui",
    label: "Component",
    groupLabel: "Components",
    navDescription: "Interface pieces and motion primitives",
  },
  {
    kind: "hook",
    segment: "hooks",
    registryCategory: "hooks",
    label: "Hook",
    groupLabel: "Hooks",
    navDescription: "Render-free behavior and motion utilities",
  },
  {
    kind: "block",
    segment: "blocks",
    registryCategory: "blocks",
    label: "Block",
    groupLabel: "Blocks",
    navDescription: "Patterns composed from several pieces",
  },
] as const satisfies readonly RegistryKindDefinition[];

const registryKindsByKind = Object.fromEntries(
  registryKinds.map((definition) => [definition.kind, definition]),
) as Record<RegistryKind, RegistryKindDefinition>;

/** Every kind, in rank order. */
export const registryKindList: readonly RegistryKind[] = registryKinds.map(
  (definition) => definition.kind,
);

export const registryKindSegments = registryKinds.map(
  (definition) => definition.segment,
);

export const registryKindRank = Object.fromEntries(
  registryKinds.map((definition, index) => [definition.kind, index]),
) as Record<RegistryKind, number>;

export function getRegistryKindFromCategory(
  category: string,
): RegistryKind | null {
  return (
    registryKinds.find((definition) => definition.registryCategory === category)
      ?.kind ?? null
  );
}

export function getRegistryKindFromSegment(
  segment: string,
): RegistryKind | null {
  return (
    registryKinds.find((definition) => definition.segment === segment)?.kind ??
    null
  );
}

export function getRegistryKindFromSearchId(id: string): RegistryKind | null {
  return (
    registryKinds.find((definition) => id.startsWith(`${definition.kind}-`))
      ?.kind ?? null
  );
}

export function getRegistryKindSearchId(kind: RegistryKind, name: string) {
  return `${kind}-${name}`;
}

export function getRegistryKindSegment(kind: RegistryKind) {
  return registryKindsByKind[kind].segment;
}

export function getRegistryKindRegistryCategory(kind: RegistryKind) {
  return registryKindsByKind[kind].registryCategory;
}

export function getRegistryKindGroupLabel(kind: RegistryKind) {
  return registryKindsByKind[kind].groupLabel;
}

export function getRegistryKindLabel(kind: RegistryKind) {
  return registryKindsByKind[kind].label;
}

export function getRegistryKindNavDescription(kind: RegistryKind) {
  return registryKindsByKind[kind].navDescription;
}
