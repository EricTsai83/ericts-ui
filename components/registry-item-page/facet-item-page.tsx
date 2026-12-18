import type { ComponentCodeFile } from "@/lib/code-model";
import { highlightFacetWell } from "@/lib/facet-code";
import { facetDocs } from "@/lib/facet-docs";
import { styleNavItems } from "@/lib/navigation";
import { getStaticRegistryBrowseModel } from "@/lib/registry-browse.server";
import { getRegistryCodeModel } from "@/lib/registry-code";
import {
  getRegistryCssVariablesSource,
  registryItemDependsOn,
} from "@/lib/registry-css-vars";
import { getRegistryDisplayItem } from "@/lib/registry-display";
import { getRegistryKindSegment, type RegistryKind } from "@/lib/registry-kind";
import {
  getRegistryStylePathPrefix,
  getStyleLocalTitle,
} from "@/lib/registry-style";
import { cn } from "@/lib/utils";
import { FacetApiReference, FacetUsage } from "@/components/facet-item-docs";
import { facetPreviews } from "@/components/facet-previews";
import { facetSpecimens } from "@/components/facet-specimens";
import {
  framedGutterClassName,
  FramedPageHeader,
  PagePager,
} from "@/components/framed-page";
import {
  loadRegistryItemPage,
  type RegistryItemPageProps,
} from "@/components/registry-item-page/data";
import { RegistryItemDetails } from "@/components/registry-item-page/item-details";
import { FacetShowcase } from "@/components/showcase/facet-showcase";

const style = "facet";

/** The theme every Facet component reads, and where a project adds it. */
const facetThemeName = "facet-theme";
const facetThemeInstallHref = "/facet#install";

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

/**
 * A Facet item's page. The section frames its pages: a ruled header band,
 * the showcase, and a pager, inside the column its layout draws beside the
 * sidebar. The sidebar is the way back, so there is no back link, and the
 * category its sidebar files the item under heads the page. The header's
 * foot and the showcase's head are tighter than the page's other breaks,
 * so the demo sits close under the description: the first thing a reader
 * came to try is not held back by a blank band.
 */
export async function FacetItemPage({ name, kind }: RegistryItemPageProps) {
  const { item, displayItem, categoryLabel, isNextJsOnly } =
    loadRegistryItemPage({ name, kind, style });
  const codeModel = await getRegistryCodeModel(item);
  // A Facet component reads the Facet theme, which a project adds once, on
  // the Facet page's Install. Its manual install points there rather than
  // repeating the whole stylesheet on every component's page (shadcn/ui's
  // component pages leave the theme to its own page too), and sets out only
  // what the component adds over the theme.
  const themeInstallHref = registryItemDependsOn(item, facetThemeName)
    ? facetThemeInstallHref
    : undefined;
  const cssVariablesSource = themeInstallHref
    ? getRegistryCssVariablesSource(item, { skip: [facetThemeName] })
    : codeModel.cssVariables?.source;
  // The page sets the stylesheet and each source file in its own code well,
  // so they are tokenized for that well, in the parts the well folds by,
  // rather than in the default code block.
  const [cssVariables, codeVariants] = await Promise.all([
    cssVariablesSource
      ? highlightFacetWell(cssVariablesSource, "css").then(
          (facetCode): ComponentCodeFile => ({
            name: "globals.css",
            language: "css",
            source: cssVariablesSource,
            facetCode,
          }),
        )
      : undefined,
    Promise.all(
      codeModel.variants.map(async (variant) => ({
        ...variant,
        files: await Promise.all(
          variant.files.map(async (file) => ({
            ...file,
            facetCode: await highlightFacetWell(
              file.source,
              file.language === "css" ? "css" : "tsx",
            ),
          })),
        ),
      })),
    ),
  ]);
  const Preview = facetPreviews[item.name];
  const Specimens = facetSpecimens[item.name];
  const facetDoc = facetDocs[item.name];

  return (
    <main className="flex w-full min-w-0 flex-1 flex-col">
      <FramedPageHeader
        eyebrow={[
          styleNavItems.find((entry) => entry.style === style)?.label,
          categoryLabel,
        ]
          .filter(Boolean)
          .join(" · ")}
        title={getStyleLocalTitle(item.title ?? item.name, style)}
        description={item.description}
        className="pb-6 sm:pb-6"
      >
        <RegistryItemDetails item={item} isNextJsOnly={isNextJsOnly} />
      </FramedPageHeader>
      <div
        className={cn(
          "flex min-w-0 flex-col gap-8 border-b pt-6 pb-8 sm:pt-7 sm:pb-10",
          framedGutterClassName,
        )}
      >
        <FacetShowcase
          name={item.name}
          codeVariants={codeVariants}
          targetPath={codeModel.targetPath}
          dependencies={codeModel.dependencies}
          registryDependencies={item.registryDependencies}
          cssVariables={cssVariables}
          themeInstallHref={themeInstallHref}
          replacesShadcnFile={codeModel.replacesShadcnFile}
          installWith={codeModel.installWith}
          fullscreenHref={displayItem?.viewHref || undefined}
          previewDevice={displayItem?.resizable}
          stageClassName={facetOverlayStages[item.name]}
          preview={Preview ? <Preview /> : undefined}
          usage={facetDoc ? <FacetUsage name={item.name} /> : undefined}
          reference={
            facetDoc ? <FacetApiReference doc={facetDoc} /> : undefined
          }
          specimens={
            // The sheet's rows draw their own gutter, so it steps out of the
            // band's. It is set apart by space like Usage and API around it:
            // a rule 48px under the Usage well read as an empty band.
            Specimens ? (
              <div className="-mx-4 sm:-mx-8 lg:-mx-12">
                <Specimens />
              </div>
            ) : undefined
          }
        />
      </div>
      <FacetItemPager name={item.name} kind={kind} />
    </main>
  );
}

/**
 * Previous and next within the section, in its browse order. The base
 * sections keep their own browse and fullscreen tour for this, so only the
 * smaller styles, whose pages are read one after another, get a pager. The
 * first item steps back to the section's grid, which the reader came through.
 */
function FacetItemPager({ name, kind }: { name: string; kind: RegistryKind }) {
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
      ? { href, label: getStyleLocalTitle(entry.title, style) }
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
