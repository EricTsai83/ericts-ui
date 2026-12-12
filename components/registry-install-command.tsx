"use client";

import type { ReactNode } from "react";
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
import { FacetCommandWell } from "@/components/facet-command-well";
import { CopyButton } from "@/registry/base/ui/copy-button";

export function RegistryInstallCommand({
  name,
  installWith = [],
  className,
  mode = "namespace",
  overwrite = false,
  defaultPackageManager = DEFAULT_PACKAGE_MANAGER,
  appearance = "default",
  note,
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
   * `facet` sets the command in Facet's code well (`FacetCommandWell`). The
   * copied text is the same either way.
   */
  appearance?: "default" | "facet";
  /** On a Facet well, what to know before running it, over the command. */
  note?: ReactNode;
}) {
  const [packageManager, setPackageManager, isPackageManagerReady] =
    usePackageManager(defaultPackageManager);
  const installTarget = [...installWith, name]
    .map((item) => getRegistryInstallTarget(item, mode))
    .join(" ");
  const command = getRegistryInstallCommand(installTarget, packageManager, {
    overwrite,
  });

  if (appearance === "facet") {
    return (
      <FacetCommandWell
        commandFor={(item) =>
          getRegistryInstallCommand(installTarget, item, { overwrite })
        }
        packageManager={packageManager}
        onPackageManagerChange={setPackageManager}
        isPackageManagerReady={isPackageManagerReady}
        copyLabel="Copy installation command"
        note={note}
        className={cn("text-sm", className)}
      />
    );
  }

  return (
    <div
      aria-busy={isPackageManagerReady ? undefined : true}
      className={cn(
        "relative max-w-full min-w-0 overflow-hidden rounded-xl bg-muted/50 text-sm",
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
        <div className="no-scrollbar overflow-x-auto">
          {packageManagers.map((item) => (
            <TabsContent
              key={item}
              value={item}
              className="mt-0 min-w-max px-4 py-3.5"
            >
              <pre>
                <code
                  className="relative border-0 bg-transparent p-0 font-mono text-sm leading-none"
                  data-language="bash"
                >
                  {getRegistryInstallCommand(installTarget, item, {
                    overwrite,
                  })}
                </code>
              </pre>
            </TabsContent>
          ))}
        </div>
      </Tabs>
      <CopyButton
        value={command}
        variant="ghost"
        className={cn(
          "absolute top-2 right-2 z-10 size-7 opacity-70 hover:opacity-100 focus-visible:opacity-100",
          !isPackageManagerReady && "invisible",
        )}
        aria-label="Copy installation command"
        title="Copy command"
      />
    </div>
  );
}
