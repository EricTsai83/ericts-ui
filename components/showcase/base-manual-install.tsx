"use client";

import { Terminal } from "lucide-react";

import {
  isPackageManager,
  packageManagers,
} from "@/lib/registry-install-command";
import { cn } from "@/lib/utils";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CodeSnippet } from "@/components/registry-prose";
import {
  ManualInstallSteps,
  type ManualInstallCommandProps,
  type ManualInstallSkin,
  type ManualInstallStepProps,
  type ManualInstallStepsProps,
  type ManualSourceTarget,
} from "@/components/showcase/manual-install";
import { CopyButton } from "@/registry/base/ui/copy-button";

/** The manual install's steps on a base page: round marks joined by a rail. */
export function BaseManualInstallSteps(props: ManualInstallStepsProps) {
  return <ManualInstallSteps {...props} skin={baseManualInstallSkin} />;
}

function Lede({ status }: { status: string | null }) {
  return status ? <p className="leading-6 text-foreground">{status}</p> : null;
}

function Step({
  number,
  title,
  description,
  children,
}: ManualInstallStepProps) {
  return (
    <li className="relative grid grid-cols-[2rem_minmax(0,1fr)] gap-3 py-5">
      <span
        aria-hidden="true"
        className="relative z-10 flex size-7 items-center justify-center rounded-full border bg-background font-mono text-xs font-medium text-muted-foreground"
      >
        {number}
      </span>
      <div className="min-w-0">
        <div className="font-medium">{title}</div>
        <div className="mt-1 leading-6 text-foreground">{description}</div>
        {children}
      </div>
    </li>
  );
}

function Command({
  command,
  packageManager,
  onPackageManagerChange,
  isPackageManagerReady,
}: ManualInstallCommandProps) {
  return (
    <div
      aria-busy={isPackageManagerReady ? undefined : true}
      className="relative mt-3 max-w-full min-w-0 overflow-hidden rounded-xl bg-muted/50"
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
        <div className="flex items-center gap-2 border-b border-border/50 px-3 py-1 pr-11">
          <span className="flex size-4 shrink-0 items-center justify-center rounded-[1px] bg-foreground opacity-70">
            <Terminal className="size-3 text-background" aria-hidden="true" />
          </span>
          <TabsList
            aria-label="Manual install package manager"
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
              className="mt-0 min-w-max px-4 py-3.5 pr-12"
            >
              <pre>
                <code
                  className="relative border-0 bg-transparent p-0 font-mono text-sm leading-none"
                  data-language="bash"
                >
                  {command(item)}
                </code>
              </pre>
            </TabsContent>
          ))}
        </div>
      </Tabs>
      <CopyButton
        value={command(packageManager)}
        variant="ghost"
        className={cn(
          "absolute top-2 right-2 z-10 size-7 opacity-70 hover:opacity-100 focus-visible:opacity-100",
          !isPackageManagerReady && "invisible",
        )}
        aria-label="Copy manual installation command"
        title="Copy command"
      />
    </div>
  );
}

function SourceTargets({ targets }: { targets: ManualSourceTarget[] }) {
  return (
    <ul className="flex flex-col gap-1.5">
      {targets.map(({ path, file }) => (
        <li key={path} className="flex min-w-0 items-center gap-1">
          <code className="w-fit max-w-full rounded-md bg-muted px-1.5 py-0.5 font-mono break-all text-foreground">
            {path}
          </code>
          {file ? (
            <CopyButton
              value={file.source.trimEnd()}
              variant="ghost"
              size="icon-sm"
              className="shrink-0 text-muted-foreground hover:text-foreground"
              aria-label={`Copy ${file.name} source`}
              title="Copy source"
            />
          ) : null}
        </li>
      ))}
    </ul>
  );
}

const baseManualInstallSkin: ManualInstallSkin = {
  linkedItemsByHand: false,
  formatStep: String,
  listClassName:
    "before:absolute before:top-8 before:bottom-8 before:left-3.5 before:w-px before:bg-border",
  Lede,
  Step,
  Command,
  CssVariables: CodeSnippet,
  SourceTargets,
};
