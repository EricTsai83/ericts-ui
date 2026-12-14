import { getRegistryItemUrl } from "@/lib/site-url";

export const packageManagers = ["pnpm", "npm", "yarn", "bun"] as const;

export type PackageManager = (typeof packageManagers)[number];

export const DEFAULT_PACKAGE_MANAGER: PackageManager = "pnpm";

const packageManagerValues = new Set<string>(packageManagers);

export function isPackageManager(
  value: string | null,
): value is PackageManager {
  return value !== null && packageManagerValues.has(value);
}

const commandPrefix: Record<PackageManager, string> = {
  pnpm: "pnpm dlx",
  npm: "npx",
  yarn: "yarn dlx",
  bun: "bunx --bun",
};

const packageAddCommandPrefix: Record<PackageManager, string> = {
  pnpm: "pnpm add",
  npm: "npm install",
  yarn: "yarn add",
  bun: "bun add",
};

/**
 * `overwrite` is for items that replace a file shadcn already put in the
 * project: without it the CLI asks before each one, defaulting to no, and
 * skips them when it cannot ask.
 */
export function getRegistryInstallCommand(
  installTarget: string,
  packageManager: PackageManager = DEFAULT_PACKAGE_MANAGER,
  { overwrite = false }: { overwrite?: boolean } = {},
) {
  return `${commandPrefix[packageManager]} shadcn@latest add ${installTarget}${overwrite ? " --overwrite" : ""}`;
}

export function getPackageInstallCommand(
  dependencies: string[],
  packageManager: PackageManager = DEFAULT_PACKAGE_MANAGER,
) {
  return `${packageAddCommandPrefix[packageManager]} ${dependencies.join(" ")}`;
}

const REGISTRY_NAMESPACE = "@ericts";

/** `namespace` installs through `@ericts/<name>`; `url` names the JSON file. */
export type RegistryInstallMode = "url" | "namespace";

export function getRegistryInstallTarget(
  name: string,
  mode: RegistryInstallMode = "namespace",
) {
  return mode === "namespace"
    ? `${REGISTRY_NAMESPACE}/${name}`
    : getRegistryItemUrl(name);
}
