"use client";

import Link from "next/link";

import type { ComponentCodeFile } from "@/lib/code-model";
import { facetType } from "@/lib/facet-type";
import { cn } from "@/lib/utils";
import { FacetCodePanel } from "@/components/facet-code-panel";
import { FacetCommandWell } from "@/components/facet-command-well";
import { FacetStepHeading } from "@/components/facet-step-heading";
import {
  ManualInstallSteps,
  type ManualInstallCommandProps,
  type ManualInstallSkin,
  type ManualInstallStepProps,
  type ManualInstallStepsProps,
  type ManualSourceTarget,
} from "@/components/showcase/manual-install";

/**
 * The manual install's steps on a Facet page, in Facet's material: its code
 * wells and its crimson two-digit step numerals.
 */
export function FacetManualInstallSteps(props: ManualInstallStepsProps) {
  return <ManualInstallSteps {...props} skin={facetManualInstallSkin} />;
}

/**
 * One lede directly under the disclosure, 16px over the first step: when to
 * take this path, then what it leaves out.
 */
function Lede({ status }: { status: string | null }) {
  return (
    <p className={cn(facetType.body, "mb-4 max-w-3xl text-muted-foreground")}>
      For reviewing the source first, or where the registry command can&apos;t
      run.{status ? ` ${status}` : null}
    </p>
  );
}

/**
 * The home page's step head, numeral beside title, over the step's note and
 * code, which run the full width of the panel.
 */
function Step({
  number,
  title,
  description,
  children,
}: ManualInstallStepProps) {
  return (
    <li className="py-5 first:pt-0">
      <FacetStepHeading number={number} title={title} />
      <div className={cn(facetType.body, "mt-1.5 text-muted-foreground")}>
        {description}
      </div>
      {children}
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
    <FacetCommandWell
      className="mt-3"
      commandFor={command}
      packageManager={packageManager}
      onPackageManagerChange={onPackageManagerChange}
      isPackageManagerReady={isPackageManagerReady}
      tabsLabel="Manual install package manager"
      copyLabel="Copy manual installation command"
    />
  );
}

/** The theme variables to paste, in Facet's code well. */
function CssVariables({ snippet }: { snippet: ComponentCodeFile }) {
  return (
    <FacetCodePanel
      label={snippet.name}
      source={snippet.source}
      code={snippet.facetCode}
      fold="css"
      copyLabel={`Copy ${snippet.name}`}
      copyTitle="Copy CSS"
    />
  );
}

/**
 * A destination is a code well like the CSS step's, its path on the well's
 * top lip with the icon copy key at its end, the source capped under "Show
 * all N lines"; a lone path is a one-line well sunk the same way.
 */
function SourceTargets({ targets }: { targets: ManualSourceTarget[] }) {
  return (
    <ul className="flex flex-col gap-3">
      {targets.map(({ path, file }) =>
        file ? (
          <li key={path} className="min-w-0">
            <FacetCodePanel
              label={path}
              source={file.source.trimEnd()}
              code={file.facetCode}
              fold="source"
              copyLabel={`Copy ${path}`}
              copyTitle="Copy source"
            />
          </li>
        ) : (
          <li
            key={path}
            className="bevel-inset relative flex min-w-0 items-center gap-1 bg-muted py-1 pr-1 pl-2.5 [--bevel:var(--bevel-xs)]"
          >
            <code className="max-w-full min-w-0 flex-1 font-mono break-all text-foreground">
              {path}
            </code>
          </li>
        ),
      )}
    </ul>
  );
}

function ThemeInstallNote({
  href,
  hasCssVariables,
}: {
  href: string;
  hasCssVariables: boolean;
}) {
  return (
    <>
      Once per project, not per component: the source reads its colors, bevels
      and type from the Facet theme. If your stylesheet doesn&apos;t have it
      yet, add it from{" "}
      <Link
        href={href}
        className="text-foreground underline decoration-muted-foreground/50 underline-offset-4 outline-none hover:decoration-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring focus-visible:outline-solid"
      >
        the Facet install
      </Link>
      .
      {hasCssVariables
        ? " Then add the variables this component sets over it."
        : null}
    </>
  );
}

const facetManualInstallSkin: ManualInstallSkin = {
  // On Facet the linked items an item builds on come in by hand like the
  // item itself, so the shadcn step adds only shadcn/ui primitives.
  linkedItemsByHand: true,
  formatStep: (step) => String(step).padStart(2, "0"),
  Lede,
  Step,
  Command,
  CssVariables,
  SourceTargets,
  ThemeInstallNote,
};
