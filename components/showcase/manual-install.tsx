"use client";

import type { ComponentType, ReactNode } from "react";

import type { ComponentCodeFile } from "@/lib/code-model";
import {
  DEFAULT_PACKAGE_MANAGER,
  getPackageInstallCommand,
  getRegistryInstallCommand,
  type PackageManager,
} from "@/lib/registry-install-command";
import { usePackageManager } from "@/lib/use-package-manager";
import { cn } from "@/lib/utils";
import type { ManualSourceFile } from "@/components/showcase/install-model";

export type ManualSourceTarget = { path: string; file?: ManualSourceFile };

export type ManualInstallCommandFactory = (
  packageManager: PackageManager,
) => string;

export type ManualInstallCommandProps = {
  command: ManualInstallCommandFactory;
  packageManager: PackageManager;
  onPackageManagerChange: (packageManager: PackageManager) => void;
  isPackageManagerReady: boolean;
};

export type ManualInstallStepProps = {
  number: number;
  title: string;
  description: ReactNode;
  /** The step's command, then anything set under it. */
  children?: ReactNode;
};

/**
 * How one style draws the manual install. The steps, their numbering and
 * their wording are worked out once, in `ManualInstallSteps`; a skin supplies
 * the leaves, so a style's code wells are bundled only on its own pages.
 * A skin is a module-level constant in a client module: it holds components,
 * which cannot cross from the server.
 */
export type ManualInstallSkin = {
  /**
   * Linked registry items come in by hand like the item itself, their files
   * in the copy step and the theme's CSS in the CSS step, so the shadcn step
   * adds only shadcn/ui primitives, as its title says.
   */
  linkedItemsByHand: boolean;
  /** A step's number as the list prints it. */
  formatStep: (step: number) => string;
  /** Classes for the steps' list, such as a rail joining their marks. */
  listClassName?: string;
  /** What is said over the steps; `status` names a step with nothing to run. */
  Lede: ComponentType<{ status: string | null }>;
  Step: ComponentType<ManualInstallStepProps>;
  Command: ComponentType<ManualInstallCommandProps>;
  CssVariables: ComponentType<{ snippet: ComponentCodeFile }>;
  SourceTargets: ComponentType<{ targets: ManualSourceTarget[] }>;
  /**
   * The CSS step's note for an item that reads a theme added once per
   * project (`themeInstallHref`): where to add it from.
   */
  ThemeInstallNote?: ComponentType<{
    href: string;
    hasCssVariables: boolean;
  }>;
};

export type ManualInstallStepsProps = {
  targetPath: string;
  dependencies: string[];
  registryDependencies: string[];
  hasCssOnlyVariant: boolean;
  cssOnlyFiles: ManualSourceFile[];
  primaryFiles: ManualSourceFile[];
  cssVariables?: ComponentCodeFile;
  /**
   * Where a project adds the theme this item reads, once. Set, the CSS step
   * points there rather than repeating the theme, and `cssVariables` holds
   * only what the item adds over it.
   */
  themeInstallHref?: string;
};

export function ManualInstallSteps({
  skin,
  targetPath,
  dependencies,
  registryDependencies,
  hasCssOnlyVariant,
  cssOnlyFiles,
  primaryFiles,
  cssVariables,
  themeInstallHref,
}: ManualInstallStepsProps & { skin: ManualInstallSkin }) {
  const [packageManager, setPackageManager, isPackageManagerReady] =
    usePackageManager(DEFAULT_PACKAGE_MANAGER);
  const { Lede, Step, Command, CssVariables, ThemeInstallNote, formatStep } =
    skin;
  const commandProps = {
    packageManager,
    onPackageManagerChange: setPackageManager,
    isPackageManagerReady,
  };
  const shadcnDependencies = skin.linkedItemsByHand
    ? registryDependencies.filter(
        (dependency) => !isRegistryItemUrl(dependency),
      )
    : registryDependencies;
  const linksByHand =
    skin.linkedItemsByHand &&
    shadcnDependencies.length < registryDependencies.length;
  const registryDependencyCommand =
    shadcnDependencies.length > 0
      ? (item: PackageManager) =>
          getRegistryInstallCommand(shadcnDependencies.join(" "), item)
      : undefined;
  const packageDependencyCommand =
    dependencies.length > 0
      ? (item: PackageManager) => getPackageInstallCommand(dependencies, item)
      : undefined;
  const cssOnlyDependencies = hasCssOnlyVariant
    ? dependencies.filter((dependency) => dependency !== "motion")
    : [];
  const cssOnlyPackageDependencyCommand =
    cssOnlyDependencies.length > 0
      ? (item: PackageManager) =>
          getPackageInstallCommand(cssOnlyDependencies, item)
      : undefined;
  // Registry URLs point at linked registry items. Their Motion files come in
  // through this command, but the CSS-only path recreates them by hand in
  // the copy step — so the CSS-only command must not install them.
  const linkedRegistryDependencies = registryDependencies.filter((dependency) =>
    isRegistryItemUrl(dependency),
  );
  const cssOnlyRegistryDependencies =
    hasCssOnlyVariant && linkedRegistryDependencies.length > 0
      ? registryDependencies.filter(
          (dependency) => !isRegistryItemUrl(dependency),
        )
      : [];
  const cssOnlyRegistryDependencyCommand =
    cssOnlyRegistryDependencies.length > 0
      ? (item: PackageManager) =>
          getRegistryInstallCommand(cssOnlyRegistryDependencies.join(" "), item)
      : undefined;
  const showCssOnlyRegistryDependencyNote =
    hasCssOnlyVariant && linkedRegistryDependencies.length > 0;

  // Only the steps the reader performs are numbered. A dependency step with
  // nothing to run is said once, as a status line over the list, so the
  // first numbered step is always one with an action.
  const hasRegistryStep = Boolean(
    registryDependencyCommand || showCssOnlyRegistryDependencyNote,
  );
  const hasPackageStep = Boolean(packageDependencyCommand || hasCssOnlyVariant);
  const registryStep = 1;
  const packageStep = registryStep + Number(hasRegistryStep);
  const copyStep = packageStep + Number(hasPackageStep);
  const cssStep = copyStep + 1;
  const hasCssStep = Boolean(cssVariables || themeInstallHref);
  const byHandNote = `The Facet theme and items it builds on come in by hand: their files in step ${formatStep(copyStep)}${hasCssStep ? `, the theme in step ${formatStep(cssStep)}` : ""}.`;
  const nothingToAdd = [
    hasRegistryStep ? null : "shadcn/ui primitives",
    hasPackageStep ? null : "runtime packages",
  ].filter((part): part is string => part !== null);
  const status =
    nothingToAdd.length > 0
      ? `No ${nothingToAdd.join(" or ")} to add${linksByHand && !hasRegistryStep ? "; the Facet theme and the items it builds on come in by hand below" : ""}.`
      : null;

  return (
    <div className="flex flex-col">
      <Lede status={status} />
      <ol className={cn("relative flex flex-col gap-0", skin.listClassName)}>
        {hasRegistryStep ? (
          <Step
            number={registryStep}
            title="Install shadcn/ui dependencies"
            description={
              registryDependencyCommand && showCssOnlyRegistryDependencyNote
                ? `The command below installs the Motion version of the linked registry items. For CSS-only, their files are created by hand in step ${formatStep(copyStep)} instead.`
                : linksByHand && registryDependencyCommand
                  ? `Add the shadcn/ui primitives this item imports. ${byHandNote}`
                  : registryDependencyCommand
                    ? "Add the shadcn/ui primitives this item imports."
                    : "This item does not require any shadcn/ui primitives."
            }
          >
            {registryDependencyCommand ? (
              <Command command={registryDependencyCommand} {...commandProps} />
            ) : null}
            {showCssOnlyRegistryDependencyNote ? (
              <CssOnlyDependencyNote
                title="CSS-only shadcn/ui dependencies"
                fallback={`No shadcn/ui command is needed for the CSS-only source — the files in step ${formatStep(copyStep)} replace the linked registry items.`}
              >
                {cssOnlyRegistryDependencyCommand ? (
                  <Command
                    command={cssOnlyRegistryDependencyCommand}
                    {...commandProps}
                  />
                ) : null}
              </CssOnlyDependencyNote>
            ) : null}
          </Step>
        ) : null}
        {hasPackageStep ? (
          <Step
            number={packageStep}
            title="Install package dependencies"
            description={
              packageDependencyCommand && hasCssOnlyVariant
                ? "The command below matches the Motion source. For CSS-only, skip motion and install only the remaining package imports."
                : packageDependencyCommand
                  ? "Add the runtime packages imported by the source."
                  : "This item does not require extra runtime packages."
            }
          >
            {packageDependencyCommand ? (
              <Command command={packageDependencyCommand} {...commandProps} />
            ) : null}
            {hasCssOnlyVariant ? (
              <CssOnlyDependencyNote
                title="CSS-only package dependencies"
                fallback="No package command is needed for the CSS-only source after the shadcn/ui dependencies are installed."
              >
                {cssOnlyPackageDependencyCommand ? (
                  <Command
                    command={cssOnlyPackageDependencyCommand}
                    {...commandProps}
                  />
                ) : null}
              </CssOnlyDependencyNote>
            ) : null}
          </Step>
        ) : null}
        <Step
          number={copyStep}
          title={
            hasCssOnlyVariant || primaryFiles.length > 1
              ? "Copy the source files"
              : "Copy the source file"
          }
          description={
            <SourceCopyDescription
              SourceTargets={skin.SourceTargets}
              targetPath={targetPath}
              hasCssOnlyVariant={hasCssOnlyVariant}
              cssOnlyFiles={cssOnlyFiles}
              primaryFiles={primaryFiles}
            />
          }
        />
        {/* The command writes these into the project's stylesheet; copied
            files alone leave the component's color variables undefined. A
            theme the project adds once is pointed to, not repeated. */}
        {themeInstallHref ? (
          <Step
            number={cssStep}
            title="Add the theme"
            description={
              ThemeInstallNote ? (
                <ThemeInstallNote
                  href={themeInstallHref}
                  hasCssVariables={Boolean(cssVariables)}
                />
              ) : null
            }
          >
            {cssVariables ? (
              <div className="mt-3 min-w-0">
                <CssVariables snippet={cssVariables} />
              </div>
            ) : null}
          </Step>
        ) : cssVariables ? (
          <Step
            number={cssStep}
            title="Add the CSS variables"
            description="Add these theme variables to the global stylesheet that defines your shadcn/ui theme. The source reads its colors from them, so without them it renders uncolored."
          >
            <div className="mt-3 min-w-0">
              <CssVariables snippet={cssVariables} />
            </div>
          </Step>
        ) : null}
      </ol>
    </div>
  );
}

function isRegistryItemUrl(dependency: string) {
  return dependency.includes("://");
}

/** The CSS-only path's own command under a step, or why it needs none. */
function CssOnlyDependencyNote({
  title,
  fallback,
  children,
}: {
  title: string;
  fallback: string;
  /** The command, when there is one to run. */
  children: ReactNode;
}) {
  return (
    <div className="mt-4 flex flex-col gap-2">
      <div className="text-sm font-medium text-foreground">{title}</div>
      {children ?? <p className="leading-6 text-foreground">{fallback}</p>}
    </div>
  );
}

function SourceCopyDescription({
  SourceTargets,
  targetPath,
  hasCssOnlyVariant,
  cssOnlyFiles,
  primaryFiles,
}: {
  SourceTargets: ManualInstallSkin["SourceTargets"];
  targetPath: string;
  hasCssOnlyVariant: boolean;
  cssOnlyFiles: ManualSourceFile[];
  primaryFiles: ManualSourceFile[];
}) {
  // Each destination carries its own copy action, so the source goes from
  // this step straight into the new file without a trip to the code panel.
  // Without a known source (no Motion variant) the bare path stands alone.
  const primaryTargets: ManualSourceTarget[] =
    primaryFiles.length > 0
      ? primaryFiles.map((file) => ({
          path: getSiblingTargetPath(targetPath, file.name),
          file,
        }))
      : [{ path: targetPath }];
  const hasMultiplePrimaryFiles = primaryTargets.length > 1;
  const cssOnlyTargets: ManualSourceTarget[] = cssOnlyFiles.map((file) => ({
    path: getSiblingTargetPath(targetPath, file.name),
    file,
  }));

  return (
    <div className="flex flex-col gap-2">
      <span>
        {hasCssOnlyVariant
          ? hasMultiplePrimaryFiles
            ? "For the Motion version, create these files and paste in the Motion source."
            : "For the Motion version, create this file and paste in the Motion source."
          : hasMultiplePrimaryFiles
            ? "Create these files and paste in their source."
            : "Create this file and paste in the source."}
      </span>
      <SourceTargets targets={primaryTargets} />
      {hasCssOnlyVariant ? (
        <>
          <span>For CSS-only, create these files instead.</span>
          <SourceTargets targets={cssOnlyTargets} />
          <span>
            Keep the local CSS import if the files stay together. If you move
            the CSS into your global stylesheet, remove or update that import.
          </span>
        </>
      ) : null}
      <span>
        Keep destinations aligned with the aliases in{" "}
        <code className="font-mono">components.json</code>.
      </span>
    </div>
  );
}

function getSiblingTargetPath(targetPath: string, fileName: string) {
  const directoryEnd = targetPath.lastIndexOf("/") + 1;

  return `${targetPath.slice(0, directoryEnd)}${fileName}`;
}
