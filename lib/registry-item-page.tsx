import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, TriangleAlert } from "lucide-react";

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
import { registryStyleSurfaces } from "@/lib/registry-style-surfaces";
import { cn } from "@/lib/utils";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { ComponentShowcase } from "@/components/component-showcase";
import { Badge as FacetBadge } from "@/registry/facet/ui/badge";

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
  const displayItem = getRegistryDisplayItem(item.name);
  const segment = getRegistryKindSegment(kind);
  const isNextJsOnly = item.meta?.tags?.includes("nextjs-only") ?? false;
  const references = item.meta?.references ?? [];
  const categoryLabel = displayItem
    ? getRegistryDisplayCategoryDetails(kind).find(
        (category) => category.slug === displayItem.category,
      )?.label
    : undefined;

  return (
    <main
      className={cn(
        "mx-auto flex w-full min-w-0 flex-col gap-8 px-4 py-10 sm:px-8",
        registryStyleSurfaces[style].page,
      )}
    >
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
                Built on <code>next/link</code> and <code>next/navigation</code>
                . Not compatible with the Pages Router or other frameworks.
              </AlertDescription>
            </Alert>
          ) : null}
          {style !== defaultRegistryStyle && categoryLabel ? (
            // A smaller style's page names its browse group, in the words the
            // grid and the landing page use, rather than the raw tag slugs.
            <div className="flex flex-wrap gap-1.5 pt-1">
              <FacetBadge variant="secondary">{categoryLabel}</FacetBadge>
            </div>
          ) : !isNextJsOnly && badges.visible.length > 0 ? (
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

      <ComponentShowcase
        name={item.name}
        type={item.type}
        codeVariants={codeModel.variants}
        targetPath={codeModel.targetPath}
        dependencies={codeModel.dependencies}
        registryDependencies={item.registryDependencies}
        cssVariables={codeModel.cssVariables}
        replacesShadcnFile={codeModel.replacesShadcnFile}
        guideSnippets={guideSnippets}
        motionApiSnippets={motionApiSnippets}
        fullscreenHref={displayItem?.viewHref || undefined}
        previewDevice={displayItem?.resizable}
        style={style}
      />

      {style === defaultRegistryStyle ? null : (
        <RegistryItemPager name={item.name} kind={kind} style={style} />
      )}
    </main>
  );
}

/**
 * Previous and next within a style's section, in its browse order. The base
 * sections keep their own browse and fullscreen tour for this, so only the
 * smaller styles, whose pages are read one after another, get a pager.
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

  if (index < 0 || items.length < 2) {
    return null;
  }

  const links = [
    { label: "Previous", item: items[index - 1], direction: "previous" },
    { label: "Next", item: items[index + 1], direction: "next" },
  ] as const;

  return (
    <nav
      aria-label="More components"
      className="grid gap-3 pt-4 sm:grid-cols-2"
    >
      {links.map(({ label, item, direction }) => {
        const href = item ? getRegistryDisplayItem(item.name)?.href : undefined;

        if (!item || !href) {
          return <span key={direction} aria-hidden="true" />;
        }

        return (
          <Link
            key={direction}
            href={href}
            rel={direction === "next" ? "next" : "prev"}
            className={cn(
              "group flex flex-col gap-1 px-4 py-3 transition-colors outline-none hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring focus-visible:outline-solid",
              style === "facet"
                ? "bevel relative bg-card"
                : "rounded-xl border",
              direction === "next" && "sm:col-start-2 sm:items-end sm:text-end",
            )}
          >
            <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
              {direction === "previous" ? (
                <ArrowLeft className="size-3.5" aria-hidden="true" />
              ) : null}
              {label}
              {direction === "next" ? (
                <ArrowRight className="size-3.5" aria-hidden="true" />
              ) : null}
            </span>
            <span className="font-medium">{item.title}</span>
          </Link>
        );
      })}
    </nav>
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
