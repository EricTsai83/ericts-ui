"use client";

import { Fragment } from "react";
import { Terminal } from "lucide-react";

import {
  getRegistryInstallTarget,
  type RegistryInstallMode,
} from "@/lib/registry-install";
import {
  DEFAULT_PACKAGE_MANAGER,
  getRegistryInstallCommand,
  isPackageManager,
  packageManagers,
  type PackageManager,
} from "@/lib/registry-install-command";
import { usePackageManager } from "@/lib/use-package-manager";
import { cn } from "@/lib/utils";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { facetCodeWell } from "@/components/facet-code-panel";
import { CopyButton } from "@/registry/base/ui/copy-button";
import {
  TabsList as FacetTabsList,
  TabsTrigger as FacetTabsTrigger,
} from "@/registry/facet/ui/tabs";

export function RegistryInstallCommand({
  name,
  installWith = [],
  className,
  mode = "namespace",
  overwrite = false,
  defaultPackageManager = DEFAULT_PACKAGE_MANAGER,
  appearance = "default",
}: {
  name: string;
  /**
   * Items named before `name` in the same command. A theme only replaces a
   * project's existing values when it is named, not when it arrives as a
   * dependency.
   */
  installWith?: readonly string[];
  className?: string;
  mode?: RegistryInstallMode;
  /** Replace files the project already has instead of asking. */
  overwrite?: boolean;
  defaultPackageManager?: PackageManager;
  /**
   * `facet` cuts the block in Facet's material for that section: the package
   * managers on Facet's line Tabs and the command in a sunk well, wrapped
   * rather than clipped. The copied text is the same either way.
   */
  appearance?: "default" | "facet";
}) {
  const [packageManager, setPackageManager, isPackageManagerReady] =
    usePackageManager(defaultPackageManager);
  const installTarget = [...installWith, name]
    .map((item) => getRegistryInstallTarget(item, mode))
    .join(" ");
  const command = getRegistryInstallCommand(installTarget, packageManager, {
    overwrite,
  });
  const isFacet = appearance === "facet";

  return (
    <div
      aria-busy={isPackageManagerReady ? undefined : true}
      className={cn(
        "relative max-w-full min-w-0 overflow-hidden text-sm",
        // Facet: the section's one code well, its tabs along the top lip and
        // the command under them, rather than a framed card holding a second
        // framed well.
        isFacet ? facetCodeWell.root : "rounded-xl bg-muted/50",
        className,
      )}
    >
      <Tabs
        value={packageManager}
        className={cn("gap-0", !isPackageManagerReady && "invisible")}
        onValueChange={(value) => {
          if (isPackageManager(value)) {
            setPackageManager(value);
          }
        }}
      >
        {isFacet ? (
          <div className={cn(facetCodeWell.header, "gap-3")}>
            <Terminal
              className="size-4 shrink-0 text-muted-foreground"
              aria-hidden="true"
            />
            <FacetTabsList variant="line" aria-label="Package manager">
              {packageManagers.map((item) => (
                <FacetTabsTrigger
                  key={item}
                  value={item}
                  // CLI names, so set as typed, in the mono: Tektur's small
                  // caps closed YARN up into VARN.
                  className="px-2 font-mono text-xs font-normal tracking-normal normal-case"
                >
                  {item}
                </FacetTabsTrigger>
              ))}
            </FacetTabsList>
          </div>
        ) : (
          <div className="flex items-center gap-2 border-b border-border/50 px-3 py-1">
            <span className="flex size-4 shrink-0 items-center justify-center rounded-[1px] bg-foreground opacity-70">
              <Terminal className="size-3 text-background" aria-hidden="true" />
            </span>
            <TabsList
              aria-label="Package manager"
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
        )}
        <div className={isFacet ? undefined : "no-scrollbar overflow-x-auto"}>
          {packageManagers.map((item) => {
            const itemCommand = getRegistryInstallCommand(installTarget, item, {
              overwrite,
            });

            return (
              <TabsContent
                key={item}
                value={item}
                className={cn(
                  "mt-0",
                  isFacet ? "p-0" : "min-w-max px-4 py-3.5",
                )}
              >
                <pre
                  className={cn(
                    isFacet && ["whitespace-pre-wrap", facetCodeWell.body],
                  )}
                >
                  <code
                    className={cn(
                      "relative border-0 bg-transparent p-0 font-mono",
                      !isFacet && "text-sm leading-none",
                    )}
                    data-language="bash"
                  >
                    {isFacet
                      ? // Each argument stays whole, so a narrow column wraps
                        // between them and never at a hyphen inside a
                        // package name. The spaces stay plain text, so a
                        // selection still copies the command as typed.
                        itemCommand.split(" ").map((part, index) => (
                          <Fragment key={index}>
                            {index > 0 ? " " : null}
                            <span className="whitespace-nowrap">{part}</span>
                          </Fragment>
                        ))
                      : itemCommand}
                  </code>
                </pre>
              </TabsContent>
            );
          })}
        </div>
      </Tabs>
      <CopyButton
        value={command}
        variant="ghost"
        className={cn(
          isFacet ? facetCodeWell.copy : "absolute top-2 right-2 z-10 size-7",
          "opacity-70 hover:opacity-100 focus-visible:opacity-100",
          !isPackageManagerReady && "invisible",
        )}
        aria-label="Copy installation command"
        title="Copy command"
      />
    </div>
  );
}
