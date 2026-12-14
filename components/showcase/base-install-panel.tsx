import type { ReactNode } from "react";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { RegistryInstallCommand } from "@/components/registry-install-command";
import { BaseManualInstallSteps } from "@/components/showcase/base-manual-install";
import { CssOnlyInstallNote } from "@/components/showcase/css-only-install-note";
import type { InstallationProps } from "@/components/showcase/install-model";

/**
 * A base page's installation: the command and the manual steps as two tabs.
 * A server component; the command and the steps are the client islands.
 */
export function BaseInstallPanel({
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
  notes,
}: InstallationProps & {
  /** Set under the tabs, such as a hook's trade-offs. */
  notes?: ReactNode;
}) {
  return (
    <section
      id="installation"
      className="flex min-w-0 scroll-mt-14 flex-col gap-5"
    >
      <div className="flex max-w-3xl flex-col gap-2">
        <h2 className="text-2xl font-semibold tracking-tight">Installation</h2>
        {replacesShadcnFile ? (
          <p className="text-sm leading-6 text-foreground">
            The command replaces shadcn&apos;s{" "}
            <code className="font-mono">{targetPath}</code> and keeps its
            exports, so everything that imports it changes with no edits. It is
            built on Base UI, so the project needs a Base UI shadcn style, one
            whose name starts with <code className="font-mono">base-</code>.
            Edits made to the replaced files are lost, so commit first; add{" "}
            <code className="font-mono">--dry-run</code> to list the files it
            will replace.
          </p>
        ) : null}
        {hasCssOnlyVariant ? <CssOnlyInstallNote /> : null}
      </div>
      <Tabs defaultValue="command" className="min-w-0 gap-5">
        <TabsList
          variant="line"
          aria-label="Installation options"
          className="h-10 w-full justify-start gap-6 rounded-none border-b bg-transparent p-0 group-data-horizontal/tabs:h-10"
        >
          <TabsTrigger value="command" className="h-10 flex-none px-0 py-0">
            Command
          </TabsTrigger>
          <TabsTrigger value="manual" className="h-10 flex-none px-0 py-0">
            Manual
          </TabsTrigger>
        </TabsList>
        <TabsContent value="command" className="min-w-0">
          <div className="flex min-w-0 flex-col gap-3">
            <RegistryInstallCommand
              name={name}
              installWith={installWith}
              overwrite={replacesShadcnFile}
            />
            {hasCssOnlyVariant ? (
              <div className="max-w-3xl text-sm leading-6 text-foreground">
                <p>
                  This command installs the Motion version. For CSS-only, use
                  Manual and select the CSS only code variant.
                </p>
              </div>
            ) : null}
          </div>
        </TabsContent>
        <TabsContent value="manual" className="min-w-0">
          <div className="flex max-w-3xl flex-col gap-6 text-sm">
            <div className="flex flex-col gap-2">
              <h3 className="text-base font-semibold">Manual installation</h3>
              <p className="leading-6 text-foreground">
                Use this path when you want to review the source before adding
                it, or when the registry command is not available in your
                environment.
              </p>
              {hasCssOnlyVariant ? (
                <p className="leading-6 text-foreground">
                  For CSS-only, select the CSS only code variant above before
                  copying files.
                </p>
              ) : null}
            </div>
            <BaseManualInstallSteps
              targetPath={targetPath}
              dependencies={dependencies}
              registryDependencies={registryDependencies}
              hasCssOnlyVariant={hasCssOnlyVariant}
              cssOnlyFiles={cssOnlyFiles}
              primaryFiles={primaryFiles}
              cssVariables={cssVariables}
            />
          </div>
        </TabsContent>
      </Tabs>
      {notes}
    </section>
  );
}
