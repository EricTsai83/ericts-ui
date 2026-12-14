import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { getRegistryItemBadges } from "@/lib/registry";
import {
  getRegistryCodeModel,
  getRegistryGuideSnippets,
  getRegistryMotionApiSnippets,
} from "@/lib/registry-code";
import { getRegistryKindSegment } from "@/lib/registry-kind";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { RegistryGuide } from "@/components/registry-guide";
import {
  loadRegistryItemPage,
  type RegistryItemPageProps,
} from "@/components/registry-item-page/data";
import { RegistryItemDetails } from "@/components/registry-item-page/item-details";
import { BaseShowcase } from "@/components/showcase/base-showcase";
import {
  HookInstallationNotes,
  HookIntro,
} from "@/components/showcase/hook-docs";

/**
 * A base item's page: a back link to its section, its header, and the
 * showcase. Its guide and a hook's notes are rendered here, on the server,
 * and handed to the showcase as slots.
 */
export async function BaseItemPage({ name, kind }: RegistryItemPageProps) {
  const { item, displayItem, isNextJsOnly } = loadRegistryItemPage({
    name,
    kind,
  });
  const [codeModel, guideSnippets, motionApiSnippets] = await Promise.all([
    getRegistryCodeModel(item),
    getRegistryGuideSnippets(item.name),
    getRegistryMotionApiSnippets(item.name),
  ]);
  const badges = getRegistryItemBadges(item);
  const segment = getRegistryKindSegment(kind);

  return (
    <main className="mx-auto flex w-full max-w-5xl min-w-0 flex-col gap-8 px-4 py-10 sm:px-8 lg:px-10">
      <header className="flex max-w-3xl flex-col gap-5">
        <Link
          href={`/${segment}`}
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
          <RegistryItemDetails item={item} isNextJsOnly={isNextJsOnly} />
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

      <BaseShowcase
        name={item.name}
        type={item.type}
        codeVariants={codeModel.variants}
        targetPath={codeModel.targetPath}
        dependencies={codeModel.dependencies}
        registryDependencies={item.registryDependencies}
        cssVariables={codeModel.cssVariables}
        replacesShadcnFile={codeModel.replacesShadcnFile}
        installWith={codeModel.installWith}
        fullscreenHref={displayItem?.viewHref || undefined}
        previewDevice={displayItem?.resizable}
        hookIntro={<HookIntro name={item.name} />}
        guide={<RegistryGuide name={item.name} snippets={guideSnippets} />}
        installationNotes={
          <HookInstallationNotes
            name={item.name}
            snippets={motionApiSnippets}
          />
        }
      />
    </main>
  );
}
