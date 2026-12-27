import type { ComponentCodeFile, ComponentCodeVariant } from "@/lib/code-model";

/**
 * What an item page's installation section is drawn from, whatever its
 * style. Kept out of the client modules, so a server component can call it.
 */

/** A file the manual install has the reader create: where, and what to paste. */
export type ManualSourceFile = Pick<
  ComponentCodeFile,
  "name" | "source" | "facetCode"
>;

/** The props every style's installation section takes. */
export type InstallationProps = {
  name: string;
  targetPath: string;
  dependencies: string[];
  registryDependencies: string[];
  hasCssOnlyVariant: boolean;
  cssOnlyFiles: ManualSourceFile[];
  primaryFiles: ManualSourceFile[];
  /** Theme variables the manual install adds to the global stylesheet. */
  cssVariables?: ComponentCodeFile;
  /** The item replaces shadcn's file at `targetPath`, so it installs over it. */
  replacesShadcnFile: boolean;
  /** Themes the install command names before the item, so their values apply. */
  installWith: string[];
};

/** The props shared by every style's showcase, as the page loads them. */
export type ShowcaseInstallSource = {
  name: string;
  codeVariants: ComponentCodeVariant[];
  targetPath: string;
  dependencies?: string[];
  registryDependencies?: string[];
  cssVariables?: ComponentCodeFile;
  replacesShadcnFile?: boolean;
  installWith?: string[];
};

/** The installation section copies from the same files the preview displays. */
export function getInstallationProps({
  name,
  codeVariants,
  targetPath,
  dependencies = [],
  registryDependencies = [],
  cssVariables,
  replacesShadcnFile = false,
  installWith = [],
}: ShowcaseInstallSource): InstallationProps {
  // Preserve the array identity so React can send an RSC reference to the
  // preview's files. Projecting even just name and source repeats the source.
  const filesOf = (value: string): ManualSourceFile[] =>
    codeVariants.find((variant) => variant.value === value)?.files ?? [];
  const cssOnlyFiles = filesOf("css-only");

  return {
    name,
    targetPath,
    dependencies,
    registryDependencies,
    hasCssOnlyVariant: codeVariants.some(
      (variant) => variant.value === "css-only",
    ),
    cssOnlyFiles,
    primaryFiles: filesOf("motion"),
    cssVariables,
    replacesShadcnFile,
    installWith,
  };
}
