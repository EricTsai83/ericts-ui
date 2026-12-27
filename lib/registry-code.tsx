import { readFile } from "node:fs/promises";
import path from "node:path";

import {
  previewCodeBlockProps,
  type ComponentCodeFile,
  type ComponentCodeVariant,
} from "@/lib/code-model";
import { CompactCodeBlock } from "@/lib/compact-code-block";
import { collectCssOnlyGraph } from "@/lib/css-only-graph";
import { getPreviewHighlight } from "@/lib/preview-highlight";
import {
  getLocalRegistryDependencies,
  getRegistryThemeDependencies,
  type RegistryItem,
} from "@/lib/registry";
import {
  hookUsageSnippets,
  motionApiReducedMotionSnippets,
  registryGuideSnippets,
} from "@/lib/registry-code-snippets";
import { getRegistryCssVariablesSource } from "@/lib/registry-css-vars";
import { getRegistryInstallTarget } from "@/lib/registry-install-command";
import { defaultRegistryStyle } from "@/lib/registry-style";

type RegistryCodeModel = {
  variants: ComponentCodeVariant[];
  installTarget: string;
  targetPath: string;
  dependencies: string[];
  hasCssOnlyVariant: boolean;
  /**
   * Every style but `base` restyles shadcn's own components under shadcn's
   * file names, so its items install over the copies a project already has.
   */
  replacesShadcnFile: boolean;
  /** Themes the install command names before the item, so their values apply. */
  installWith: string[];
  /** Theme variables a manual install must add; absent when there are none. */
  cssVariables?: ComponentCodeFile;
};

export async function getRegistryCodeModel(
  item: RegistryItem,
): Promise<RegistryCodeModel> {
  // One read per file: the primary file's source comes out of the same read
  // that lists the item's files, and the independent reads run together.
  const [primaryFiles, cssOnlyFiles] = await getRegistryPreviewFiles(item);
  const primarySource = getPrimaryRegistrySource(item, primaryFiles);
  const cssVariablesSource = getRegistryCssVariablesSource(item);
  // A Facet item's code is set only in Facet code wells, which its page
  // tokenizes for itself (`highlightFacetWell`), so it is not highlighted
  // here: a second highlighting of the same file would ship in the page's
  // payload and never be shown.
  const highlight = item.style !== "facet";
  const codeFiles = (
    files: ComponentCodeFile[],
    keepCodeBlockStyle: boolean,
  ) => (highlight ? highlightCodeFiles(files, keepCodeBlockStyle) : files);
  const isHook = item.type === "registry:hook";
  const [motionFiles, usageFiles, cssOnlyCodeFiles, cssVariablesFiles] =
    await Promise.all([
      codeFiles(primaryFiles, isHook),
      codeFiles(isHook ? (hookUsageSnippets[item.name] ?? []) : [], true),
      codeFiles(cssOnlyFiles, false),
      cssVariablesSource
        ? codeFiles(
            [
              {
                name: "globals.css",
                language: "css",
                source: cssVariablesSource,
              },
            ],
            true,
          )
        : [],
    ]);
  const variants: ComponentCodeVariant[] = [
    {
      value: "motion",
      label: getPrimaryVariantLabel(item, primarySource),
      files: motionFiles,
    },
  ];

  if (usageFiles.length > 0) {
    variants.push({ value: "usage", label: "Usage", files: usageFiles });
  }

  if (cssOnlyCodeFiles.length > 0) {
    variants.push({
      value: "css-only",
      label: "CSS only",
      files: cssOnlyCodeFiles,
    });
  }

  return {
    variants,
    installTarget: getRegistryInstallTarget(item.name),
    targetPath: getRegistryItemTargetPath(item),
    dependencies: item.dependencies ?? [],
    hasCssOnlyVariant: cssOnlyFiles.length > 0,
    replacesShadcnFile:
      item.style !== defaultRegistryStyle && (item.files?.length ?? 0) > 0,
    installWith: getRegistryThemeDependencies(item),
    cssVariables: cssVariablesFiles[0],
  };
}

export async function getRegistryMotionApiSnippets(name: string) {
  if (name !== "use-reduced-motion") {
    return [];
  }

  return highlightCodeFiles(motionApiReducedMotionSnippets, true);
}

export async function getRegistryGuideSnippets(name: string) {
  return highlightCodeFiles(registryGuideSnippets[name] ?? [], true);
}

function getCodeLanguage(filePath: string): ComponentCodeFile["language"] {
  if (filePath.endsWith(".css")) {
    return "css";
  }

  if (filePath.endsWith(".ts")) {
    return "ts";
  }

  return "tsx";
}

/**
 * The primary file's source, from the files `getRegistryItemCodeFiles` already
 * read: its own files come first, named by their target, so the file is not
 * read a second time.
 */
function getPrimaryRegistrySource(
  item: RegistryItem,
  files: ComponentCodeFile[],
) {
  const file = getPrimaryRegistryFile(item);

  if (!file || !file.path.startsWith("registry/")) {
    return "";
  }

  const fileName = path.basename(file.target ?? file.path);

  return files.find((entry) => entry.name === fileName)?.source ?? "";
}

export function getRegistryPreviewFiles(item: RegistryItem) {
  return Promise.all([getRegistryItemCodeFiles(item), getCssOnlyFiles(item)]);
}

async function getRegistryItemCodeFiles(
  item: RegistryItem,
  visited: Set<string> = new Set([item.name]),
): Promise<ComponentCodeVariant["files"]> {
  const ownFiles = await Promise.all(
    (item.files ?? []).map(async (file) => {
      if (!file.path.startsWith("registry/")) {
        return undefined;
      }

      const source = await readOptionalFile(
        path.join(process.cwd(), file.path),
      );

      if (!source) {
        return undefined;
      }

      const fileName = path.basename(file.target ?? file.path);

      return {
        name: fileName,
        language: getCodeLanguage(fileName),
        source,
      };
    }),
  );

  // Items linked through registryDependencies URLs are part of this item's
  // source (their files are imported as siblings), so the code panel and the
  // manual install steps must show them too.
  const dependencyFiles: ComponentCodeFile[] = [];

  for (const dependency of getLocalRegistryDependencies(item)) {
    if (visited.has(dependency.name)) continue;

    visited.add(dependency.name);
    dependencyFiles.push(
      ...(await getRegistryItemCodeFiles(dependency, visited)),
    );
  }

  const files = [
    ...ownFiles.filter((file): file is ComponentCodeFile => Boolean(file)),
    ...dependencyFiles,
  ];

  return files.filter(
    (file, index) =>
      files.findIndex((other) => other.name === file.name) === index,
  );
}

async function getCssOnlyFiles(
  item: RegistryItem,
): Promise<ComponentCodeVariant["files"]> {
  const cssOnlyPath = path.join(process.cwd(), "registry/base/css-only");
  const graph = await collectCssOnlyGraph(item.name, (fileName: string) =>
    readOptionalFile(path.join(cssOnlyPath, fileName)),
  );
  const files = [...graph].map(([name, source]): ComponentCodeFile => ({
    name,
    language: getCodeLanguage(name),
    source,
  }));

  if (
    !graph.has(`${item.name}.tsx`) ||
    !files.some((file) => file.language === "css")
  ) {
    return [];
  }

  return files;
}

async function highlightCodeFiles(
  files: ComponentCodeFile[],
  keepCodeBlockStyle = false,
): Promise<ComponentCodeFile[]> {
  return Promise.all(
    files.map(async (file) => {
      // Only files behind View Code can defer their full highlighting. Hooks,
      // guides and installation snippets are readable on first paint.
      if (!keepCodeBlockStyle) {
        const previewHighlight = await getPreviewHighlight(file);
        if (previewHighlight) return { ...file, previewHighlight };
      }
      return {
        ...file,
        highlighted: await CompactCodeBlock({
          code: file.source.trimEnd(),
          lang: file.language,
          codeblock: keepCodeBlockStyle
            ? {
                title: file.name,
                "data-line-numbers": true,
              }
            : previewCodeBlockProps,
        }),
      };
    }),
  );
}

async function readOptionalFile(filePath: string) {
  try {
    return await readFile(filePath, "utf8");
  } catch {
    return "";
  }
}

function getRegistryItemTargetPath(item: RegistryItem) {
  const file = getPrimaryRegistryFile(item);

  return toDefaultAliasPath(file?.target ?? `@ui/${item.name}.tsx`);
}

/**
 * Registry targets use shadcn alias prefixes (`@ui/`, `@hooks/`) so the CLI
 * honors each project's `components.json` aliases. Manual install copy shows
 * the default location those aliases resolve to.
 */
const defaultAliasPaths: Record<string, string> = {
  "@components/": "components/",
  "@hooks/": "hooks/",
  "@lib/": "lib/",
  "@ui/": "components/ui/",
};

function toDefaultAliasPath(target: string) {
  for (const [alias, directory] of Object.entries(defaultAliasPaths)) {
    if (target.startsWith(alias)) {
      return `${directory}${target.slice(alias.length)}`;
    }
  }

  return target;
}

function getPrimaryVariantLabel(item: RegistryItem, source: string) {
  if (item.type === "registry:hook") {
    return "Custom hook";
  }

  if (
    source.includes("motion/react") ||
    item.dependencies?.includes("motion")
  ) {
    return "Motion";
  }

  if (item.files?.some((file) => file.target?.endsWith(".css"))) {
    return "CSS";
  }

  return "React";
}

function getPrimaryRegistryFile(item: RegistryItem) {
  return item.files?.find((entry) =>
    ["registry:ui", "registry:hook", "registry:block"].includes(entry.type),
  );
}
