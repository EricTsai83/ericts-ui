import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, TriangleAlert } from "lucide-react";

import { highlightFacetCode } from "@/lib/facet-code";
import { facetDocs } from "@/lib/facet-docs";
import { styleNavItems } from "@/lib/navigation";
import {
  getRegistryItem,
  getRegistryItemBadges,
  getRegistryItemsByCategory,
} from "@/lib/registry";
import { getStaticRegistryBrowseModel } from "@/lib/registry-browse.server";
import {
  getRegistryCodeModel,
  getRegistryGuideSnippets,
  getRegistryMotionApiSnippets,
} from "@/lib/registry-code";
import {
  getRegistryDisplayCategoryDetails,
  getRegistryDisplayItem,
} from "@/lib/registry-display";
import {
  getRegistryKindRegistryCategory,
  getRegistryKindSegment,
  type RegistryKind,
} from "@/lib/registry-kind";
import {
  defaultRegistryStyle,
  getRegistryStylePathPrefix,
  type RegistryStyle,
} from "@/lib/registry-style";
import { cn } from "@/lib/utils";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { ComponentShowcase } from "@/components/component-showcase";
import { FacetApiReference, FacetUsage } from "@/components/facet-item-docs";
import { FacetPageLinks } from "@/components/facet-page-nav";
import { facetSpecimens } from "@/components/facet-specimens";
import {
  framedGutterClassName,
  FramedPageHeader,
  PagePager,
} from "@/components/framed-page";

/**
 * Facet stages whose live popup opens downward. A demo set beside its popup
 * frozen open hangs from the top of the stage, so the live popup opens into
 * the room the frozen one already takes; the popover, shown alone, hangs from
 * the top of a stage tall enough to hold it open clear of the code bar.
 */
const facetOverlayStages: Partial<Record<string, string>> = {
  "facet-dropdown-menu": "items-start",
  "facet-popover": "min-h-80 items-start",
  "facet-select": "items-start",
};

type RegistryItemPageOptions = {
  name: string;
  kind: RegistryKind;
  /** The style whose section the page is in; items of any other style 404. */
  style?: RegistryStyle;
};

export function generateRegistryItemStaticParams(
  kind: RegistryKind,
  style: RegistryStyle = defaultRegistryStyle,
) {
  return getRegistryItemsByCategory(
    getRegistryKindRegistryCategory(kind),
    style,
  ).map((item) => ({ name: item.name }));
}

export async function generateRegistryItemMetadata({
  name,
  kind,
  style = defaultRegistryStyle,
}: RegistryItemPageOptions): Promise<Metadata> {
  const item = getRegistryItemForKind(name, kind, style);

  if (!item) {
    return {};
  }

  return {
    title: item.title,
    description: item.description,
  };
}

export async function RegistryItemPage({
  name,
  kind,
  style = defaultRegistryStyle,
}: RegistryItemPageOptions) {
  const item = getRegistryItemForKind(name, kind, style);

  if (!item) {
    notFound();
  }

  const codeModel = await getRegistryCodeModel(item);
  const badges = getRegistryItemBadges(item);
  const guideSnippets = await getRegistryGuideSnippets(item.name);
  const motionApiSnippets = await getRegistryMotionApiSnippets(item.name);
  // A Facet page sets the stylesheet in its own code well, so the variables
  // are tokenized for that well rather than in the default code block.
  const cssVariables =
    style === "facet" && codeModel.cssVariables
      ? {
          ...codeModel.cssVariables,
          highlighted: await highlightFacetCode(
            codeModel.cssVariables.source,
            "css",
          ),
        }
      : codeModel.cssVariables;
  // The manual install sets each source file in the same well, so a Facet
  // page tokenizes the files for it too.
  const codeVariants =
    style === "facet"
      ? await Promise.all(
          codeModel.variants.map(async (variant) => ({
            ...variant,
            files: await Promise.all(
              variant.files.map(async (file) => {
                const lang = file.language === "css" ? "css" : "tsx";
                const source = file.source.trimEnd();
                // Folded, the well starts at the first import, so a file
                // that opens on a long note shows its code rather than
                // prose; the note is in the full file a click away, and a
                // muted line over the excerpt says which lines it folds.
                const lines = source.split("\n");
                const start = lines.findIndex((line) => /^import\s/.test(line));

                return {
                  ...file,
                  facetHighlighted: await highlightFacetCode(source, lang),
                  facetPreview:
                    start > 0
                      ? {
                          highlighted: await highlightFacetCode(
                            lines.slice(start).join("\n"),
                            lang,
                          ),
                          startLine: start + 1,
                          lineCount: lines.length - start,
                          note: `// lines 1–${start}: notes · copy takes all ${lines.length}`,
                        }
                      : undefined,
                };
              }),
            ),
          })),
        )
      : codeModel.variants;
  const displayItem = getRegistryDisplayItem(item.name);
  const segment = getRegistryKindSegment(kind);
  const isNextJsOnly = item.meta?.tags?.includes("nextjs-only") ?? false;
  const references = item.meta?.references ?? [];
  const categoryLabel = displayItem
    ? getRegistryDisplayCategoryDetails(kind).find(
        (category) => category.slug === displayItem.category,
      )?.label
    : undefined;

  const details = (
    <>
      {references.length > 0 ? (
        <div className="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-sm text-muted-foreground">
          <span>Designed with reference to</span>
          {references.map((reference) => (
            <a
              key={reference.href}
              href={reference.href}
              target="_blank"
              rel="noreferrer"
              className="font-medium text-foreground underline decoration-border underline-offset-4 transition-colors hover:decoration-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
            >
              {reference.label}
            </a>
          ))}
        </div>
      ) : null}
      {isNextJsOnly ? (
        <Alert variant="warning" className="mt-1">
          <TriangleAlert aria-hidden="true" />
          <AlertTitle>Next.js App Router only</AlertTitle>
          <AlertDescription>
            Built on <code>next/link</code> and <code>next/navigation</code>.
            Not compatible with the Pages Router or other frameworks.
          </AlertDescription>
        </Alert>
      ) : null}
    </>
  );

  const Specimens = style === "facet" ? facetSpecimens[item.name] : undefined;
  const facetDoc = style === "facet" ? facetDocs[item.name] : undefined;

  const showcase = (
    <ComponentShowcase
      name={item.name}
      type={item.type}
      codeVariants={codeVariants}
      targetPath={codeModel.targetPath}
      dependencies={codeModel.dependencies}
      registryDependencies={item.registryDependencies}
      cssVariables={cssVariables}
      replacesShadcnFile={codeModel.replacesShadcnFile}
      installWith={codeModel.installWith}
      guideSnippets={guideSnippets}
      motionApiSnippets={motionApiSnippets}
      fullscreenHref={displayItem?.viewHref || undefined}
      previewDevice={displayItem?.resizable}
      style={style}
      stageClassName={
        style === "facet" ? facetOverlayStages[item.name] : undefined
      }
      usage={facetDoc ? <FacetUsage name={item.name} /> : undefined}
      reference={facetDoc ? <FacetApiReference doc={facetDoc} /> : undefined}
      specimens={
        // The sheet's rows draw their own gutter, so it steps out of the
        // band's. It is set apart by space like Usage and API around it: a
        // rule 48px under the Usage well read as an empty band.
        Specimens ? (
          <div className="-mx-4 sm:-mx-8 lg:-mx-12">
            <Specimens />
          </div>
        ) : undefined
      }
    />
  );

  // A style's own section frames its pages: a ruled header band, the
  // showcase, and a pager, inside the column its layout draws beside the
  // sidebar. The sidebar is the way back, so there is no back link, and the
  // category its sidebar files the item under heads the page. The header's
  // foot and the showcase's head are tighter than the page's other breaks,
  // so the demo sits about 64px under the jump links: the first thing a
  // reader came to try is not held back by a blank band. On a page with jump
  // links they are the band's foot, outside the header so they can stick
  // under the site header, carrying the band's rule.
  if (style !== defaultRegistryStyle) {
    return (
      <main className="flex w-full min-w-0 flex-1 flex-col">
        <FramedPageHeader
          eyebrow={[
            styleNavItems.find((entry) => entry.style === style)?.label,
            categoryLabel,
          ]
            .filter(Boolean)
            .join(" · ")}
          title={(item.title ?? item.name).replace(/^Facet /, "")}
          description={item.description}
          className={Specimens ? "border-b-0 pb-3 sm:pb-3" : "pb-6 sm:pb-6"}
        >
          {details}
        </FramedPageHeader>
        {Specimens ? <FacetPageLinks docs={Boolean(facetDoc)} /> : null}
        <div
          className={cn(
            "flex min-w-0 flex-col gap-8 border-b pt-6 pb-8 sm:pt-7 sm:pb-10",
            framedGutterClassName,
          )}
        >
          {showcase}
        </div>
        <RegistryItemPager name={item.name} kind={kind} style={style} />
      </main>
    );
  }

  return (
    <main className="mx-auto flex w-full max-w-5xl min-w-0 flex-col gap-8 px-4 py-10 sm:px-8 lg:px-10">
      <header className="flex max-w-3xl flex-col gap-5">
        <Link
          href={`${getRegistryStylePathPrefix(style)}/${segment}`}
          className={buttonVariants({
            variant: "ghost",
            size: "sm",
            className: "extend-touch-target -ml-2.5 self-start",
          })}
        >
          <ArrowLeft data-icon="inline-start" aria-hidden="true" />
          Back to {segment}
        </Link>
        <div className="flex flex-col gap-3">
          <h1 className="text-4xl font-semibold tracking-tight">
            {item.title ?? item.name}
          </h1>
          {item.description ? (
            <p className="text-base leading-7 text-muted-foreground sm:text-lg">
              {item.description}
            </p>
          ) : null}
          {details}
          {!isNextJsOnly && badges.visible.length > 0 ? (
            <div className="flex flex-wrap gap-1.5 pt-1">
              {badges.visible.map((badge) => (
                <Badge key={badge} variant="secondary">
                  {badge}
                </Badge>
              ))}
              {badges.hiddenCount > 0 ? (
                <Badge variant="secondary">+{badges.hiddenCount}</Badge>
              ) : null}
            </div>
          ) : null}
        </div>
      </header>

      {showcase}
    </main>
  );
}

/**
 * Previous and next within a style's section, in its browse order. The base
 * sections keep their own browse and fullscreen tour for this, so only the
 * smaller styles, whose pages are read one after another, get a pager. The
 * first item steps back to the section's grid, which the reader came through.
 */
function RegistryItemPager({
  name,
  kind,
  style,
}: {
  name: string;
  kind: RegistryKind;
  style: RegistryStyle;
}) {
  const items = getStaticRegistryBrowseModel(kind, style).groups.flatMap(
    (group) => group.items,
  );
  const index = items.findIndex((entry) => entry.name === name);

  if (index < 0) {
    return null;
  }

  const toLink = (entry: (typeof items)[number] | undefined) => {
    const href = entry ? getRegistryDisplayItem(entry.name)?.href : undefined;

    return entry && href
      ? { href, label: entry.title.replace(/^Facet /, "") }
      : undefined;
  };
  const segment = getRegistryKindSegment(kind);

  return (
    <PagePager
      label={`More ${segment}`}
      previous={
        toLink(items[index - 1]) ?? {
          href: `${getRegistryStylePathPrefix(style)}/${segment}`,
          label: segment.charAt(0).toUpperCase() + segment.slice(1),
        }
      }
      next={toLink(items[index + 1])}
    />
  );
}

function getRegistryItemForKind(
  name: string,
  kind: RegistryKind,
  style: RegistryStyle,
) {
  const item = getRegistryItem(name);

  if (
    item?.category !== getRegistryKindRegistryCategory(kind) ||
    item.style !== style
  ) {
    return undefined;
  }

  return item;
}
