"use client";

import {
  useRegistryInstallCommand,
  type RegistryInstallCommandOptions,
} from "@/lib/use-package-manager";
import { cn } from "@/lib/utils";
import { FacetCommandWell } from "@/components/facet-command-well";

/**
 * `RegistryInstallCommand` set in Facet's code well. Its own module so the
 * base pages, which never show it, do not bundle the well. The copied text
 * is the same as the default appearance's.
 */
export function FacetInstallCommand({
  className,
  ...options
}: RegistryInstallCommandOptions & { className?: string }) {
  const {
    packageManager,
    setPackageManager,
    isPackageManagerReady,
    commandFor,
  } = useRegistryInstallCommand(options);

  return (
    <FacetCommandWell
      commandFor={commandFor}
      packageManager={packageManager}
      onPackageManagerChange={setPackageManager}
      isPackageManagerReady={isPackageManagerReady}
      copyLabel="Copy installation command"
      className={cn("text-sm", className)}
    />
  );
}
