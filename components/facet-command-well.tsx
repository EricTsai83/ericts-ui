"use client";

import { Fragment, type ReactNode } from "react";
import { Terminal, TriangleAlert } from "lucide-react";

import { facetType } from "@/lib/facet-type";
import {
  isPackageManager,
  packageManagers,
  type PackageManager,
} from "@/lib/registry-install-command";
import { cn } from "@/lib/utils";
import { facetCodeWell } from "@/components/facet-code-panel";
import { CopyButton } from "@/registry/base/ui/copy-button";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/registry/facet/ui/tabs";

/**
 * A shell command in Facet's code well: the package managers on Facet's
 * line Tabs along the well's top lip, their bar on the lip's rule, and the
 * command under them, wrapped rather than clipped. The package manager is
 * the caller's, so every well on a page switches together. A `note` is what
 * to know before running the command: it heads the well's body, directly
 * over the command, behind a small warning mark in the destructive ink and
 * set in the body's ink, with no rule of its own.
 */
export function FacetCommandWell({
  commandFor,
  packageManager,
  onPackageManagerChange,
  isPackageManagerReady,
  tabsLabel = "Package manager",
  copyLabel,
  note,
  className,
}: {
  commandFor: (packageManager: PackageManager) => string;
  packageManager: PackageManager;
  onPackageManagerChange: (packageManager: PackageManager) => void;
  isPackageManagerReady: boolean;
  tabsLabel?: string;
  copyLabel: string;
  /** What to know before running it, over the command. */
  note?: ReactNode;
  className?: string;
}) {
  return (
    <div
      aria-busy={isPackageManagerReady ? undefined : true}
      className={cn(facetCodeWell.root, "overflow-hidden", className)}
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
        <div className={cn(facetCodeWell.header, "gap-3")}>
          <Terminal className="size-4 shrink-0" aria-hidden="true" />
          {/* The list fills the lip's height and drops its own rail, so
              the active tab's bar sits on the lip's full-width rule rather
              than on a second, shorter one above it. */}
          <TabsList
            variant="line"
            aria-label={tabsLabel}
            className="self-stretch group-data-horizontal/tabs:h-auto group-data-horizontal/tabs:border-b-0"
          >
            {packageManagers.map((item) => (
              <TabsTrigger
                key={item}
                value={item}
                // CLI names, so set as typed, in the mono: Tektur's small
                // caps closed YARN up into VARN.
                className="px-2 font-mono text-xs font-normal tracking-normal normal-case"
              >
                {item}
              </TabsTrigger>
            ))}
          </TabsList>
        </div>
        {note ? (
          <p
            className={cn(
              facetType.body,
              "flex gap-2 px-4 pt-3.5 text-foreground",
            )}
          >
            {/* On the first line's centre: 23px leading, a 14px mark. */}
            <TriangleAlert
              className="mt-[0.28125rem] size-3.5 shrink-0 text-destructive"
              aria-hidden="true"
            />
            <span className="min-w-0">{note}</span>
          </p>
        ) : null}
        {packageManagers.map((item) => (
          <TabsContent key={item} value={item} className="mt-0 p-0">
            <pre
              className={cn(
                "whitespace-pre-wrap",
                facetCodeWell.body,
                note && "pt-2",
              )}
            >
              <code data-language="bash">
                {/* Each argument stays whole, so a narrow column wraps
                    between them and never at a hyphen inside a package
                    name. The spaces stay plain text, so a selection still
                    copies the command as typed. */}
                {commandFor(item)
                  .split(" ")
                  .map((part, index) => (
                    <Fragment key={index}>
                      {index > 0 ? " " : null}
                      <span className="whitespace-nowrap">{part}</span>
                    </Fragment>
                  ))}
              </code>
            </pre>
          </TabsContent>
        ))}
      </Tabs>
      <CopyButton
        value={commandFor(packageManager)}
        variant="ghost"
        className={cn(
          facetCodeWell.copy,
          "opacity-70 hover:opacity-100 focus-visible:opacity-100",
          !isPackageManagerReady && "invisible",
        )}
        aria-label={copyLabel}
        title="Copy command"
      />
    </div>
  );
}
