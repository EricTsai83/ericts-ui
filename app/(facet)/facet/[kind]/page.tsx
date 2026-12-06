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
import {
  Cell,
  CellGrid,
  framedEyebrowClassName,
  FramedPageHeader,
  PagePager,
} from "@/components/framed-page";
import { RegistryPreview } from "@/components/registry-preview";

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
 * Items whose demo needs a full row. Keep the rest an even count, so no
 * half-width cell is left alone on the last row.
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

  const first = items[0]?.item;

  return (
    <main className="flex flex-1 flex-col">
      <FramedPageHeader
        eyebrow={`Facet · ${items.length} ${kindTitles[kind].toLowerCase()}`}
        title={kindTitles[kind]}
        description="The shadcn components you know, cut as Facet tiles. Same props, same parts; each installs on its own and brings the Facet theme with it."
      />

      <CellGrid
        className="border-b"
        listClassName="grid-flow-row-dense md:grid-cols-2"
      >
        {items.map(({ item, categoryLabel }) => (
          <FacetItemCell
            key={item.name}
            name={item.name}
            title={item.title ?? item.name}
            description={item.description}
            href={item.href}
            categoryLabel={categoryLabel}
            wide={wideItems.has(item.name)}
          />
        ))}
      </CellGrid>

      <PagePager
        label="Facet pages"
        previous={{ href: "/facet", label: "Introduction" }}
        next={
          first
            ? {
                href: first.href,
                label: stripStylePrefix(first.title ?? first.name),
              }
            : undefined
        }
      />
    </main>
  );
}

function stripStylePrefix(title: string) {
  return title.replace(/^Facet /, "");
}

/**
 * The demo sits straight on the page, the way it would in an app, with the
 * caption under it. Only the caption is the link: the demo stays usable, and
 * hovering the link lights the whole cell so the target still reads as one.
 */
function FacetItemCell({
  name,
  title,
  description,
  href,
  categoryLabel,
  wide,
}: {
  name: string;
  title: string;
  description?: string;
  href: string;
  categoryLabel: string;
  wide: boolean;
}) {
  return (
    <Cell
      className={cn(
        "transition-colors duration-100 ease-out has-[[data-cell-link]:hover]:bg-accent/40 has-[[data-cell-link]:hover]:duration-0 motion-reduce:transition-none",
        wide && "md:col-span-2",
      )}
    >
      <div className="flex h-60 items-center justify-center overflow-hidden p-4 sm:p-6">
        <RegistryPreview name={name} />
      </div>
      <div className="relative flex flex-1 flex-col gap-1.5 px-4 pb-6 sm:px-8 sm:pb-8">
        <span className={cn(framedEyebrowClassName, "text-[0.65rem]")}>
          {categoryLabel}
        </span>
        <Link
          href={href}
          data-cell-link=""
          className="inline-flex w-fit items-center gap-2 text-base font-medium tracking-tight outline-none after:absolute after:inset-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring focus-visible:outline-solid"
        >
          {stripStylePrefix(title)}
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
        {description ? (
          <p className="line-clamp-2 text-sm text-pretty text-muted-foreground">
            {description}
          </p>
        ) : null}
      </div>
    </Cell>
  );
}
