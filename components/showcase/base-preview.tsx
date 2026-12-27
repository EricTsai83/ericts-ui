"use client";

import { Fragment, useEffect, useMemo, useState, type ReactNode } from "react";
import { CodeBlock, Pre } from "fumadocs-ui/components/codeblock";

import {
  previewCodeBlockProps,
  type ComponentCodeFile,
  type ComponentCodeVariant,
  type PreviewHighlight,
} from "@/lib/code-model";
import { registryStyleSurfaces } from "@/lib/registry-style-surfaces";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  PreviewCornerSlotProvider,
  RegistryPreview,
} from "@/components/registry-preview";
import { FileTypeIcon } from "@/components/showcase/file-type-icon";
import {
  ComponentPreviewCard,
  getPreviewCornerSlot,
  PreviewFullscreenAction,
  resolveCodeFiles,
  useBrowseFullscreenHref,
  type ComponentPreviewCardProps,
} from "@/components/showcase/preview-card";
import { CopyButton } from "@/registry/base/ui/copy-button";

const surfaces = registryStyleSurfaces.base;

/** The base demo card: its source peeks under the stage in file tabs. */
export function BaseComponentPreview(props: ComponentPreviewCardProps) {
  return (
    <ComponentPreviewCard {...props} style="base" renderCode={renderCode} />
  );
}

function renderCode(files: ComponentCodeFile[]) {
  return <CodeFileTabs files={files} />;
}

/**
 * A hook's demo, with its code under it. `intro`, rendered on the server,
 * says what the hook is for.
 */
export function HookPreview({
  name,
  codeVariants,
  fullscreenHref: sourceFullscreenHref,
  intro,
}: {
  name: string;
  codeVariants: ComponentCodeVariant[];
  fullscreenHref?: string;
  intro?: ReactNode;
}) {
  const fullscreenHref = useBrowseFullscreenHref(sourceFullscreenHref);

  return (
    <section className="flex min-w-0 flex-col gap-6">
      {intro}
      <div className="relative overflow-hidden rounded-xl border bg-background">
        <div className="p-4 sm:p-6">
          <PreviewCornerSlotProvider
            className={getPreviewCornerSlot(fullscreenHref)}
          >
            <RegistryPreview name={name} variant="usage" />
          </PreviewCornerSlotProvider>
        </div>
        <PreviewFullscreenAction href={fullscreenHref} />
      </div>
      {codeVariants.length > 0 ? (
        <HookCodeVariants codeVariants={codeVariants} />
      ) : null}
    </section>
  );
}

function HookCodeVariants({
  codeVariants,
}: {
  codeVariants: ComponentCodeVariant[];
}) {
  const defaultCodeVariant = codeVariants[0];

  if (!defaultCodeVariant) {
    return null;
  }

  if (codeVariants.length === 1) {
    return <HookCodeVariantContent variant={defaultCodeVariant} />;
  }

  return (
    <div className="flex min-w-0 flex-col gap-3">
      <h3 className="text-base font-semibold">Code</h3>
      <Tabs defaultValue={defaultCodeVariant.value} className="min-w-0 gap-3">
        <TabsList
          variant="line"
          aria-label="Code examples"
          className="h-10 w-full justify-start gap-6 rounded-none border-b bg-transparent p-0 group-data-horizontal/tabs:h-10"
        >
          {codeVariants.map((variant) => (
            <TabsTrigger
              key={variant.value}
              value={variant.value}
              className="h-10 flex-none px-0 py-0"
            >
              {variant.label}
            </TabsTrigger>
          ))}
        </TabsList>
        {codeVariants.map((variant) => (
          <TabsContent
            key={variant.value}
            value={variant.value}
            className="min-w-0"
          >
            <HookCodeVariantContent variant={variant} />
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}

function HookCodeVariantContent({
  variant,
}: {
  variant: ComponentCodeVariant;
}) {
  if (variant.files.length === 1) {
    return (
      <div className="min-w-0 [&_figure]:my-0">
        {variant.files[0]?.highlighted}
      </div>
    );
  }

  return <CodeFileTabs files={variant.files} />;
}

function CodeFileTabs({ files }: { files: ComponentCodeFile[] }) {
  const resolvedFiles = useMemo(() => resolveCodeFiles(files), [files]);
  const [activeFile, setActiveFile] = useState(resolvedFiles[0].name);
  const activeFileValue = resolvedFiles.some((file) => file.name === activeFile)
    ? activeFile
    : resolvedFiles[0].name;

  return (
    <Tabs
      value={activeFileValue}
      onValueChange={(value) => {
        if (value != null) {
          setActiveFile(String(value));
        }
      }}
      className="min-w-0 gap-0"
    >
      <div className="flex min-h-10 max-w-full min-w-0 items-end border-b bg-muted/60">
        <TabsList
          aria-label={
            resolvedFiles.length > 1 ? "Code files" : "Current code file"
          }
          className="no-scrollbar h-10 w-full max-w-full justify-start gap-0 overflow-x-auto rounded-none bg-transparent p-0 group-data-horizontal/tabs:h-10"
        >
          {resolvedFiles.map((file, index) => {
            const isActive = file.name === activeFileValue;
            const isBeforeActive =
              resolvedFiles[index + 1]?.name === activeFileValue;
            const hasPreviousFile = index > 0;
            const hasNextFile = index < resolvedFiles.length - 1;

            return (
              <TabsTrigger
                key={file.name}
                value={file.name}
                className="relative h-10 max-w-60 min-w-32 flex-none justify-start rounded-none border-0 bg-muted/40 px-3 py-0 text-xs font-medium shadow-none transition-none after:hidden hover:bg-background/70 has-data-[icon=inline-start]:pl-3 data-active:bg-background data-active:text-foreground data-active:shadow-none"
              >
                {isActive && hasPreviousFile ? (
                  <FileTabSeparator side="left" />
                ) : null}
                <FileTypeIcon
                  language={file.language}
                  glyph={surfaces.fileGlyph}
                  className={surfaces.fileIcon}
                />
                <span className="min-w-0 flex-1 truncate text-left">
                  {file.name}
                </span>
                {hasNextFile && !isBeforeActive ? (
                  <FileTabSeparator side="right" />
                ) : null}
              </TabsTrigger>
            );
          })}
        </TabsList>
      </div>
      {resolvedFiles.map((file) => (
        <TabsContent key={file.name} value={file.name} className="min-w-0">
          <CodeFileBlock file={file} />
        </TabsContent>
      ))}
    </Tabs>
  );
}

function FileTabSeparator({ side }: { side: "left" | "right" }) {
  return (
    <span
      data-slot="file-tab-separator"
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-y-2 w-px bg-border/70",
        side === "left" ? "left-0" : "right-0",
      )}
    />
  );
}

/** A file's highlighted source, faded under View Code until it is opened. */
function CodeFileBlock({ file }: { file: ComponentCodeFile }) {
  const [isCodeVisible, setIsCodeVisible] = useState(false);
  const code = useMemo(() => file.source.trimEnd(), [file.source]);

  return (
    <div
      data-code-visible={isCodeVisible}
      className="relative max-w-full min-w-0 overflow-hidden bg-background"
    >
      {isCodeVisible ? (
        <CopyButton
          value={code}
          aria-label={`Copy ${file.name} source code`}
          title="Copy code"
          className="absolute top-3 right-3 z-10 bg-background"
        />
      ) : null}
      <div
        className={cn(
          "max-w-full min-w-0",
          !isCodeVisible && "max-h-32 overflow-hidden",
        )}
      >
        {file.previewHighlight ? (
          <PreviewSource
            key={file.previewHighlight.integrity}
            highlight={file.previewHighlight}
            code={code}
            expanded={isCodeVisible}
          />
        ) : (
          file.highlighted
        )}
      </div>
      {!isCodeVisible ? (
        <div className="absolute inset-0 flex items-center justify-center pb-4">
          <div className="absolute inset-0 bg-linear-to-t from-background via-background/80 to-transparent" />
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => setIsCodeVisible(true)}
            className="relative z-10 bg-background"
          >
            View Code
          </Button>
        </div>
      ) : null}
    </div>
  );
}

/** Source is ready to read and copy even if the asset is slow or missing. */
function PreviewSource({
  highlight,
  code,
  expanded,
}: {
  highlight: PreviewHighlight;
  code: string;
  expanded: boolean;
}) {
  const [html, setHtml] = useState<string | null>(null);
  const { url, integrity, preview } = highlight;

  useEffect(() => {
    if (!expanded) return;
    const controller = new AbortController();
    // Only insert the escaped Shiki markup whose digest this page shipped.
    fetch(url, { integrity, signal: controller.signal, cache: "force-cache" })
      .then(async (response) => {
        if (!response.ok) return;
        const lines = await response.text();
        if (!controller.signal.aborted) setHtml(lines);
      })
      .catch(() => {
        // A new deployment may have retired this file. Keep the plain source.
      });
    return () => controller.abort();
  }, [expanded, url, integrity]);

  return (
    <CodeBlock {...previewCodeBlockProps}>
      <Pre>
        <code>
          {/* Keep the visible lines colored while the rest of the file loads. */}
          <span
            className="contents"
            dangerouslySetInnerHTML={{ __html: html ?? preview }}
          />
          {expanded && html === null
            ? code
                .split("\n")
                .slice(preview.split("\n").length)
                .map((line, index) => (
                  <Fragment key={index}>
                    {"\n"}
                    <span className="line">{line}</span>
                  </Fragment>
                ))
            : null}
        </code>
      </Pre>
    </CodeBlock>
  );
}
