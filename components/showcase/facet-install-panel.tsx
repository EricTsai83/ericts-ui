import { facetType } from "@/lib/facet-type";
import { cn } from "@/lib/utils";
import { FacetDisclosure } from "@/components/facet-disclosure";
import { FacetInstallCommand } from "@/components/facet-install-command";
import { FacetOverwriteNote } from "@/components/facet-overwrite-note";
import { facetJumpTargetClassName } from "@/components/facet-page-links";
import { CssOnlyInstallNote } from "@/components/showcase/css-only-install-note";
import { FacetManualInstallSteps } from "@/components/showcase/facet-manual-install";
import type { InstallationProps } from "@/components/showcase/install-model";

/**
 * A Facet page's installation: the command is the way in, so it stands
 * alone, and copying the files by hand folds under it rather than sitting
 * beside it as an equal tab; the package-manager tabs in the well are then
 * the only tabs in the section. A server component; the command, the
 * disclosure and the steps are the client islands.
 */
export function FacetInstallPanel({
  name,
  targetPath,
  dependencies,
  registryDependencies,
  hasCssOnlyVariant,
  cssOnlyFiles,
  primaryFiles,
  cssVariables,
  replacesShadcnFile,
  installWith,
  themeInstallHref,
}: InstallationProps & {
  /**
   * Where a project adds the theme this item reads, once. Set, the manual
   * install points there rather than repeating the theme, and
   * `cssVariables` holds only what the item adds over it.
   */
  themeInstallHref?: string;
}) {
  return (
    <section
      id="installation"
      className={cn("flex min-w-0 flex-col gap-5", facetJumpTargetClassName)}
    >
      <div className="flex max-w-3xl flex-col gap-2">
        {/* A section like Usage and API, at their 24px, a step over the
            18px of the specimen rows between them. */}
        <h2 className="text-2xl font-semibold tracking-tight">Installation</h2>
        {replacesShadcnFile ? (
          // What the command replaces and what it needs, one paragraph
          // read before the command rather than folded away under it. What
          // to do before running it stands over the command's panel.
          <p
            className={cn(facetType.body, "max-w-[68ch] text-muted-foreground")}
          >
            Installs over <code className="font-mono">{targetPath}</code> and
            keeps its exports, so everything that imports it changes with no
            edits. Needs a Base UI shadcn style (one named{" "}
            <code className="font-mono">base-*</code>).
          </p>
        ) : null}
        {hasCssOnlyVariant ? <CssOnlyInstallNote /> : null}
      </div>
      <div className="flex min-w-0 flex-col">
        {/* The one instruction in the section, on the page 12px over the
            command it is about; the well holds only the command. */}
        {replacesShadcnFile ? <FacetOverwriteNote className="mb-3" /> : null}
        <FacetInstallCommand
          name={name}
          installWith={installWith}
          overwrite={replacesShadcnFile}
        />
        {/* Facet's one disclosure, 12px under the command it extends.
            Opened, the steps sit on the page with their crimson numerals
            as the only marker: a frame around them nested a frame around
            every code well. */}
        <FacetDisclosure label="install by hand instead">
          <div className="flex flex-col text-sm">
            <FacetManualInstallSteps
              targetPath={targetPath}
              dependencies={dependencies}
              registryDependencies={registryDependencies}
              hasCssOnlyVariant={hasCssOnlyVariant}
              cssOnlyFiles={cssOnlyFiles}
              primaryFiles={primaryFiles}
              cssVariables={cssVariables}
              themeInstallHref={themeInstallHref}
            />
          </div>
        </FacetDisclosure>
      </div>
    </section>
  );
}
