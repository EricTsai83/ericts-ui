"use client";

import { RegistryCommandWell } from "@/components/registry-install-command";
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
    <RegistryCommandWell
      className="mt-3"
      commandFor={command}
      packageManager={packageManager}
      onPackageManagerChange={onPackageManagerChange}
      isPackageManagerReady={isPackageManagerReady}
      tabsLabel="Manual install package manager"
      copyLabel="Copy manual installation command"
      clearsCopyButton
    />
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
