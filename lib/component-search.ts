import type { SortedResult } from "fumadocs-core/search";

import { registryItems } from "@/lib/registry";
import {
  getRegistryKindFromCategory,
  getRegistryKindGroupLabel,
  getRegistryKindSearchId,
  registryKindRank,
  type RegistryKind,
} from "@/lib/registry-kind";
import { normalizeSearchText } from "@/lib/text";

const REGISTRY_RESULT_LIMIT = 8;

type RegistrySearchEntry = {
  score: number;
  kind: RegistryKind;
  title: string;
  result: SortedResult;
};

/** Every item of a display kind, with what both searches read of it. */
const searchableRegistryItems = registryItems.flatMap((item) => {
  const kind = getRegistryKindFromCategory(item.category);

  return kind ? [{ item, kind, title: item.title ?? item.name }] : [];
});

export function searchRegistryItems(query: string): SortedResult[] {
  const normalizedQuery = normalizeSearchText(query);

  if (!normalizedQuery) {
    return [];
  }

  return searchableRegistryItems
    .flatMap(({ item, kind, title }): RegistrySearchEntry[] => {
      const score = getRegistryItemScore({
        query: normalizedQuery,
        title,
        name: item.name,
        category: item.category,
        searchTerms: item.searchTerms,
      });

      if (score === 0) {
        return [];
      }

      return [
        {
          score,
          kind,
          title,
          result: {
            id: getRegistryKindSearchId(kind, item.name),
            type: "page",
            content: highlightText(title, query),
            breadcrumbs: [getRegistryKindGroupLabel(kind)],
            url: item.href,
          },
        },
      ];
    })
    .sort(sortRegistrySearchEntries)
    .slice(0, REGISTRY_RESULT_LIMIT)
    .map((entry) => entry.result);
}

export function getDefaultRegistrySearchItems(): SortedResult[] {
  return [...searchableRegistryItems]
    .sort(
      (a, b) =>
        registryKindRank[a.kind] - registryKindRank[b.kind] ||
        a.title.localeCompare(b.title),
    )
    .map(({ item, kind, title }): SortedResult => ({
      id: getRegistryKindSearchId(kind, item.name),
      type: "page",
      content: escapeHtml(title),
      breadcrumbs: [getRegistryKindGroupLabel(kind)],
      url: item.href,
    }));
}

function sortRegistrySearchEntries(
  a: RegistrySearchEntry,
  b: RegistrySearchEntry,
) {
  return (
    b.score - a.score ||
    registryKindRank[a.kind] - registryKindRank[b.kind] ||
    a.title.localeCompare(b.title)
  );
}

export function getRegistryItemScore({
  query,
  title,
  name,
  category,
  searchTerms,
}: {
  query: string;
  title: string;
  name: string;
  category: string;
  searchTerms?: string[];
}) {
  const normalizedName = normalizeSearchText(name);
  const normalizedTitle = normalizeSearchText(title);
  const normalizedCategory = normalizeSearchText(category);
  const normalizedSearchTerms = (searchTerms ?? [])
    .map(normalizeSearchText)
    .filter(Boolean);
  const searchableText = [
    normalizedName,
    normalizedTitle,
    normalizedCategory,
    ...normalizedSearchTerms,
  ].join(" ");

  if (normalizedName === query || normalizedTitle === query) {
    return 100;
  }

  if (normalizedName.startsWith(query) || normalizedTitle.startsWith(query)) {
    return 80;
  }

  if (normalizedName.includes(query) || normalizedTitle.includes(query)) {
    return 60;
  }

  if (normalizedSearchTerms.some((term) => term === query)) {
    return 55;
  }

  if (normalizedSearchTerms.some((term) => term.startsWith(query))) {
    return 50;
  }

  if (normalizedSearchTerms.some((term) => term.includes(query))) {
    return 45;
  }

  if (normalizedCategory.includes(query)) {
    return 40;
  }

  if (query.split(" ").every((term) => searchableText.includes(term))) {
    return 20;
  }

  return 0;
}

function highlightText(value: string, query: string) {
  const escapedValue = escapeHtml(value);
  const terms = Array.from(
    new Set(
      normalizeSearchText(query).split(" ").filter(Boolean).map(escapeRegExp),
    ),
  );

  if (terms.length === 0) {
    return escapedValue;
  }

  return escapedValue.replace(
    new RegExp(`(${terms.join("|")})`, "gi"),
    "<mark>$1</mark>",
  );
}

function escapeRegExp(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
