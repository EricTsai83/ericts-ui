import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";

import { getRegistryItem } from "@/lib/registry";
import { getStaticRegistryBrowseModel } from "@/lib/registry-browse.server";
import { getRegistryDisplayItems } from "@/lib/registry-display";
import { getRegistryNamespaceTarget } from "@/lib/registry-install";
import { getRegistryInstallCommand } from "@/lib/registry-install-command";
import {
  getRegistryKindFromSegment,
  getRegistryKindSegment,
  registryKindSegments,
  type RegistryKind,
} from "@/lib/registry-kind";
import { RegistryPreview } from "@/components/registry-preview";
import { FacetPlate } from "@/registry/facet/ui/facet-plate";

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
    <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-4 pt-32 pb-28 sm:px-8">
      <p className="font-mono text-xs tracking-[0.2em] text-facet-muted-foreground uppercase">
        Facet
      </p>
      <h1 className="mt-4 text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">
        {kindTitles[kind]}
      </h1>
      <p className="mt-4 max-w-xl text-base text-pretty text-facet-muted-foreground sm:text-lg">
        Every surface a low-poly solid, lit from the upper left. Each one
        installs on its own and brings the Facet material with it.
      </p>

      <ul className="mt-14 grid gap-4 md:grid-cols-2">
        {items.map(({ item, categoryLabel }) => (
          <li key={item.name} className="flex">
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
    <FacetPlate className="flex w-full flex-col gap-6 p-6">
      <div className="flex min-h-48 items-center justify-center">
        <RegistryPreview name={name} />
      </div>
      <div className="mt-auto flex flex-col gap-2">
        <span className="font-mono text-xs tracking-[0.2em] text-facet-muted-foreground uppercase">
          {categoryLabel}
        </span>
        <Link
          href={href}
          className="inline-flex w-fit items-center gap-2 text-lg font-semibold tracking-tight outline-none hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-facet-accent"
        >
          {title}
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
        {description ? (
          <p className="text-sm text-facet-muted-foreground">{description}</p>
        ) : null}
        <code className="mt-2 font-mono text-xs break-all text-facet-muted-foreground/80">
          {getRegistryInstallCommand(getRegistryNamespaceTarget(name))}
        </code>
      </div>
    </FacetPlate>
  );
}
