"use client";

import { Terminal } from "lucide-react";

import {
  isPackageManager,
  packageManagers,
  type PackageManager,
} from "@/lib/registry-install-command";
import {
  useRegistryInstallCommand,
  type RegistryInstallCommandOptions,
} from "@/lib/use-package-manager";
import { cn } from "@/lib/utils";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CopyButton } from "@/registry/base/ui/copy-button";

export function RegistryInstallCommand({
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
    <RegistryCommandWell
      commandFor={commandFor}
      packageManager={packageManager}
      onPackageManagerChange={setPackageManager}
      isPackageManagerReady={isPackageManagerReady}
      copyLabel="Copy installation command"
      className={cn("text-sm", className)}
    />
  );
}

/**
 * A shell command in the base pages' well: the package managers as tabs over
 * the command, and a copy key in the corner. The package manager is the
 * caller's, so every well on a page switches together. Facet's counterpart
 * is `FacetCommandWell`.
 */
export function RegistryCommandWell({
  commandFor,
  packageManager,
  onPackageManagerChange,
  isPackageManagerReady,
  tabsLabel = "Package manager",
  copyLabel,
  clearsCopyButton = false,
  className,
}: {
  commandFor: (packageManager: PackageManager) => string;
  packageManager: PackageManager;
  onPackageManagerChange: (packageManager: PackageManager) => void;
  isPackageManagerReady: boolean;
  tabsLabel?: string;
  copyLabel: string;
  /** Keeps the tabs and the command clear of the copy key in the corner. */
  clearsCopyButton?: boolean;
  className?: string;
}) {
  return (
    <div
      aria-busy={isPackageManagerReady ? undefined : true}
      className={cn(
        "relative max-w-full min-w-0 overflow-hidden rounded-xl bg-muted/50",
        className,
      )}
    >
      <Tabs
        value={packageManager}
        className={cn("gap-0", !isPackageManagerReady && "invisible")}
        onValueChange={(value) => {
          if (isPackageManager(value)) {
            onPackageManagerChange(value);
          }
        }}
      >
        <div
          className={cn(
            "flex items-center gap-2 border-b border-border/50 px-3 py-1",
            clearsCopyButton && "pr-11",
          )}
        >
          <span className="flex size-4 shrink-0 items-center justify-center rounded-[1px] bg-foreground opacity-70">
            <Terminal className="size-3 text-background" aria-hidden="true" />
          </span>
          <TabsList
            aria-label={tabsLabel}
            className="rounded-none bg-transparent p-0"
          >
            {packageManagers.map((item) => (
              <TabsTrigger
                key={item}
                value={item}
                className="h-7 border border-transparent px-2.5 pt-0.5 shadow-none! data-active:border-input data-active:bg-background!"
              >
                {item}
              </TabsTrigger>
            ))}
          </TabsList>
        </div>
        <div className="no-scrollbar overflow-x-auto">
          {packageManagers.map((item) => (
            <TabsContent
              key={item}
              value={item}
              className={cn(
                "mt-0 min-w-max px-4 py-3.5",
                clearsCopyButton && "pr-12",
              )}
            >
              <pre>
                <code
                  className="relative border-0 bg-transparent p-0 font-mono text-sm leading-none"
                  data-language="bash"
                >
                  {commandFor(item)}
                </code>
              </pre>
            </TabsContent>
          ))}
        </div>
      </Tabs>
      <CopyButton
        value={commandFor(packageManager)}
        variant="ghost"
        className={cn(
          "absolute top-2 right-2 z-10 size-7 opacity-70 hover:opacity-100 focus-visible:opacity-100",
          !isPackageManagerReady && "invisible",
        )}
        aria-label={copyLabel}
        title="Copy command"
      />
    </div>
  );
}
