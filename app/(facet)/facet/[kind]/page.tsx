import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";

import { getRegistryItem } from "@/lib/registry";
import { getStaticRegistryBrowseModel } from "@/lib/registry-browse.server";
import { getRegistryDisplayItems } from "@/lib/registry-display";
import {
  getRegistryKindFromSegment,
  getRegistryKindSegment,
  registryKindSegments,
  type RegistryKind,
} from "@/lib/registry-kind";
import { cn } from "@/lib/utils";
import { RegistryPreview } from "@/components/registry-preview";
import { FacetCard } from "@/registry/facet/ui/facet-card";

type PageProps = {
  params: Promise<{
    kind: string;
  }>;
};

const kindTitles = {
  component: "Components",
  hook: "Hooks",
  block: "Blocks",
} as const satisfies Record<RegistryKind, string>;

/**
 * Items whose demo needs a wider well. Spanning two columns also squares the
 * grid off: sixteen items in three columns would leave one alone on the
 * last row.
 */
const wideItems = new Set(["facet-button", "facet-card"]);

export const dynamic = "error";
export const dynamicParams = false;

/** Only the kinds Facet has items of, so the rest stay 404s. */
export function generateStaticParams() {
  return registryKindSegments
    .filter((segment) => {
      const kind = getRegistryKindFromSegment(segment);

      return kind && getRegistryDisplayItems(kind, "facet").length > 0;
    })
    .map((segment) => ({ kind: segment }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { kind: segment } = await params;
  const kind = getRegistryKindFromSegment(segment);

  if (!kind) {
    return {};
  }

  return {
    title: `Facet ${kindTitles[kind]}`,
    description: `Every ${getRegistryKindSegment(kind).replace(/s$/, "")} in the Facet style.`,
  };
}

export default async function FacetKindPage({ params }: PageProps) {
  const { kind: segment } = await params;
  const kind = getRegistryKindFromSegment(segment);

  if (!kind) {
    notFound();
  }

  // In taxonomy order, but as one grid: a style this size has a card or two
  // per category, which would leave most of a grouped page empty.
  const items = getStaticRegistryBrowseModel(kind, "facet").groups.flatMap(
    (group) =>
      group.items.flatMap((entry) => {
        const item = getRegistryItem(entry.name);

        return item ? [{ item, categoryLabel: group.label }] : [];
      }),
  );

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-4 pt-16 pb-28 sm:px-8 sm:pt-20">
      <header className="flex flex-col gap-4">
        <p className="font-mono text-xs tracking-[0.2em] text-muted-foreground uppercase">
          Facet · {items.length} {kindTitles[kind].toLowerCase()}
        </p>
        <h1 className="text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">
          {kindTitles[kind]}
        </h1>
        <p className="max-w-xl text-base text-pretty text-muted-foreground sm:text-lg">
          The shadcn components you know, cut as Facet tiles. Same props, same
          parts; each installs on its own and brings the Facet theme with it.
        </p>
      </header>

      <ul className="mt-12 grid grid-flow-row-dense gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {items.map(({ item, categoryLabel }) => (
          <li
            key={item.name}
            className={cn("flex", wideItems.has(item.name) && "sm:col-span-2")}
          >
            <FacetItemCard
              name={item.name}
              title={item.title ?? item.name}
              description={item.description}
              href={item.href}
              categoryLabel={categoryLabel}
            />
          </li>
        ))}
      </ul>
    </main>
  );
}

function FacetItemCard({
  name,
  title,
  description,
  href,
  categoryLabel,
}: {
  name: string;
  title: string;
  description?: string;
  href: string;
  categoryLabel: string;
}) {
  return (
    <FacetCard className="w-full gap-0 p-2 sm:p-2">
      <div className="bevel-inset relative flex h-60 items-center justify-center overflow-hidden bg-muted p-5">
        <RegistryPreview name={name} />
      </div>
      <div className="flex flex-1 flex-col gap-1.5 px-3 pt-4 pb-3">
        <span className="font-mono text-[0.7rem] tracking-[0.18em] text-muted-foreground uppercase">
          {categoryLabel}
        </span>
        <Link
          href={href}
          className="inline-flex w-fit items-center gap-2 text-base font-semibold tracking-tight outline-none after:absolute after:inset-x-0 after:bottom-0 after:h-[calc(100%-15.5rem)] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring focus-visible:outline-solid"
        >
          {title.replace(/^Facet /, "")}
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
        {description ? (
          <p className="line-clamp-2 text-sm text-muted-foreground">
            {description}
          </p>
        ) : null}
      </div>
    </FacetCard>
  );
}
