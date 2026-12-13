"use client";

import {
  createContext,
  use,
  useId,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import Link from "next/link";
import { Atom, FileCode, Maximize2, Terminal } from "lucide-react";

import { facetType } from "@/lib/facet-type";
import { getRegistryBrowseHref } from "@/lib/registry-browse-order";
import {
  DEFAULT_PACKAGE_MANAGER,
  getPackageInstallCommand,
  getRegistryInstallCommand,
  isPackageManager,
  packageManagers,
  type PackageManager,
} from "@/lib/registry-install-command";
import { defaultRegistryStyle, type RegistryStyle } from "@/lib/registry-style";
import {
  registryStyleSurfaces,
  type RegistryStyleSurfaces,
} from "@/lib/registry-style-surfaces";
import { usePackageManager } from "@/lib/use-package-manager";
import { useRegistryBrowseOrder } from "@/lib/use-registry-browse-order";
import { cn } from "@/lib/utils";
import { Button, buttonVariants } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  FacetCodePanel,
  type FacetWellCode,
} from "@/components/facet-code-panel";
import { FacetCommandWell } from "@/components/facet-command-well";
import { FacetDisclosure } from "@/components/facet-disclosure";
import { FacetOverwriteNote } from "@/components/facet-overwrite-note";
import { facetJumpTargetClassName } from "@/components/facet-page-links";
import { FacetStepHeading } from "@/components/facet-step-heading";
import {
  PreviewViewportFrame,
  type PreviewDeviceId,
} from "@/components/previews/preview-viewport-frame";
import { RegistryGuide } from "@/components/registry-guide";
import { RegistryInstallCommand } from "@/components/registry-install-command";
import {
  PreviewCornerSlotProvider,
  RegistryPreview,
} from "@/components/registry-preview";
import { CodeSnippet, InlineCode } from "@/components/registry-prose";
import { CopyButton } from "@/registry/base/ui/copy-button";
import { Toggle as FacetToggle } from "@/registry/facet/ui/toggle";

export type ComponentCodeLanguage = "css" | "ts" | "tsx";

export type ComponentCodeFile = {
  name: string;
  language: ComponentCodeLanguage;
  source: string;
  highlighted?: ReactNode;
  /**
   * Tokenized for a Facet code well, on a Facet page, with the parts the
   * well folds by (`highlightFacetWell`).
   */
  facetCode?: FacetWellCode;
};

/** A file the manual install has the reader create: where, and what to paste. */
type ManualSourceFile = Pick<
  ComponentCodeFile,
  "name" | "source" | "facetCode"
>;

export type ComponentCodeVariant = {
  value: string;
  label: string;
  files: ComponentCodeFile[];
};

type ManualInstallCommandFactory = (packageManager: PackageManager) => string;

/**
 * The manual steps are drawn in Facet's material on a Facet page: its code
 * wells and square step marks. Read by the steps' leaves, so the flag is not
 * threaded through every step.
 */
const FacetManualInstallContext = createContext(false);

type ComponentShowcaseProps = {
  name: string;
  type?: string;
  codeVariants: ComponentCodeVariant[];
  targetPath: string;
  dependencies?: string[];
  registryDependencies?: string[];
  guideSnippets?: ComponentCodeFile[];
  motionApiSnippets?: ComponentCodeFile[];
  fullscreenHref?: string;
  /** Preview inside a resizable device frame, opening at this device. */
  previewDevice?: PreviewDeviceId;
  /** Theme variables the manual install adds to the global stylesheet. */
  cssVariables?: ComponentCodeFile;
  /**
   * Where a project adds the theme this item reads, once. Set, the manual
   * install points there rather than repeating the theme, and
   * `cssVariables` holds only what the item adds over it.
   */
  themeInstallHref?: string;
  /** The style whose section the page is in; it picks the demo's frame. */
  style?: RegistryStyle;
  /** The item replaces shadcn's file at `targetPath`, so it installs over it. */
  replacesShadcnFile?: boolean;
  /** Themes the install command names before the item, so their values apply. */
  installWith?: string[];
  /** Set right under the preview: how the component is used, in code. */
  usage?: ReactNode;
  /** Set between the preview and the installation, e.g. a specimen sheet. */
  specimens?: ReactNode;
  /** Set after the specimens: the props the component adds. */
  reference?: ReactNode;
  /** Extra classes for the demo's stage, for a demo that needs more room. */
  stageClassName?: string;
};

export function ComponentShowcase({
  name,
  type,
  codeVariants,
  targetPath,
  dependencies = [],
  registryDependencies = [],
  guideSnippets = [],
  motionApiSnippets = [],
  fullscreenHref: sourceFullscreenHref,
  previewDevice,
  cssVariables,
  themeInstallHref,
  style = defaultRegistryStyle,
  replacesShadcnFile = false,
  installWith = [],
  usage,
  specimens,
  reference,
  stageClassName,
}: ComponentShowcaseProps) {
  const browseOrder = useRegistryBrowseOrder();
  const fullscreenHref = sourceFullscreenHref
    ? getRegistryBrowseHref(sourceFullscreenHref, browseOrder)
    : undefined;
  const cssOnlyFiles =
    codeVariants.find((variant) => variant.value === "css-only")?.files ?? [];
  const primaryFiles =
    codeVariants.find((variant) => variant.value === "motion")?.files ?? [];

  if (type === "registry:hook") {
    return (
      <div className="flex max-w-full min-w-0 flex-col gap-12">
        <HookPreview
          name={name}
          codeVariants={codeVariants}
          fullscreenHref={fullscreenHref}
        />
        <InstallationPanel
          name={name}
          targetPath={targetPath}
          dependencies={dependencies}
          registryDependencies={registryDependencies}
          hasCssOnlyVariant={false}
          cssOnlyFiles={[]}
          primaryFiles={primaryFiles}
          motionApiSnippets={motionApiSnippets}
          cssVariables={cssVariables}
          themeInstallHref={themeInstallHref}
          replacesShadcnFile={replacesShadcnFile}
          installWith={installWith}
          style={style}
        />
      </div>
    );
  }

  return (
    <div className="flex max-w-full min-w-0 flex-col gap-12">
      <ComponentPreviewCard
        name={name}
        codeVariants={codeVariants}
        fullscreenHref={fullscreenHref}
        previewDevice={previewDevice}
        style={style}
        stageClassName={stageClassName}
      />
      {usage}
      {specimens}
      {reference}
      <RegistryGuide name={name} snippets={guideSnippets} />
      <InstallationPanel
        name={name}
        targetPath={targetPath}
        dependencies={dependencies}
        registryDependencies={registryDependencies}
        hasCssOnlyVariant={codeVariants.some(
          (variant) => variant.value === "css-only",
        )}
        cssOnlyFiles={cssOnlyFiles}
        primaryFiles={primaryFiles}
        motionApiSnippets={motionApiSnippets}
        cssVariables={cssVariables}
        themeInstallHref={themeInstallHref}
        replacesShadcnFile={replacesShadcnFile}
        installWith={installWith}
        style={style}
      />
    </div>
  );
}

function HookPreview({
  name,
  codeVariants,
  fullscreenHref,
}: {
  name: string;
  codeVariants: ComponentCodeVariant[];
  fullscreenHref?: string;
}) {
  const config = hookPreviewConfigs[name];
  const demoVariants = config?.demoVariants ?? hookDemoVariants;
  const defaultDemoVariant = demoVariants[0];

  return (
    <section className="flex min-w-0 flex-col gap-6">
      {config ? (
        <div className="flex max-w-3xl flex-col gap-2">
          <h2 className="text-2xl font-semibold tracking-tight">
            {config.title}
          </h2>
          <p className="text-sm leading-6 text-foreground">
            {config.description}
          </p>
        </div>
      ) : null}
      {demoVariants.length > 1 && defaultDemoVariant ? (
        <Tabs defaultValue={defaultDemoVariant.value} className="min-w-0 gap-3">
          <TabsList aria-label="Demo implementation" className="w-fit">
            {demoVariants.map((variant) => (
              <TabsTrigger key={variant.value} value={variant.value}>
                {variant.label}
              </TabsTrigger>
            ))}
          </TabsList>
          {demoVariants.map((variant) => (
            <TabsContent key={variant.value} value={variant.value}>
              <div className="relative overflow-hidden rounded-xl border bg-background">
                <div className="p-4 sm:p-6">
                  <PreviewCornerSlotProvider
                    className={getPreviewCornerSlot(fullscreenHref)}
                  >
                    <RegistryPreview name={name} variant={variant.value} />
                  </PreviewCornerSlotProvider>
                </div>
                <PreviewFullscreenAction href={fullscreenHref} />
              </div>
            </TabsContent>
          ))}
        </Tabs>
      ) : (
        <div className="relative overflow-hidden rounded-xl border bg-background">
          <div className="p-4 sm:p-6">
            <PreviewCornerSlotProvider
              className={getPreviewCornerSlot(fullscreenHref)}
            >
              <RegistryPreview
                name={name}
                variant={defaultDemoVariant?.value}
              />
            </PreviewCornerSlotProvider>
          </div>
          <PreviewFullscreenAction href={fullscreenHref} />
        </div>
      )}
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

const hookDemoVariants = [{ value: "usage", label: "Usage" }] as const;

type HookPreviewConfig = {
  title: string;
  description: ReactNode;
  demoVariants?: typeof hookDemoVariants;
};

const hookPreviewConfigs: Partial<Record<string, HookPreviewConfig>> = {
  "use-reduced-motion": {
    title: "Why this hook matters",
    description: (
      <>
        <InlineCode>useReducedMotion</InlineCode> lets a component respect the
        user&apos;s{" "}
        <a
          href="https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/%40media/prefers-reduced-motion"
          target="_blank"
          rel="noreferrer"
          className="font-medium text-foreground underline decoration-border underline-offset-4 transition-colors hover:decoration-foreground"
        >
          reduced-motion preference
        </a>{" "}
        without changing what the interface means. The local hook gives
        components the same preference signal without adding a motion-library
        dependency; the preview controls only simulate Standard and Reduced
        states so both paths can be compared on the page.
      </>
    ),
  },
  "use-element-height": {
    title: "Animate to real content height",
    description: (
      <>
        <InlineCode>useElementHeight</InlineCode> measures one rendered element
        and gives a container a stable pixel height to animate toward. It is the
        right fit for accordions, collapsibles, step flows, drawers, and panels
        where the width is fixed but the content height changes.
      </>
    ),
  },
  "use-element-size-map": {
    title: "Measure multiple layouts before they become active",
    description: (
      <>
        <InlineCode>useElementSizeMap</InlineCode> stores width and height by
        key, so a component can animate an outer shell, highlight, toolbar, or
        floating panel toward the measured size of the selected item. It is
        useful when inactive content still needs to define the next layout
        target.
      </>
    ),
  },
};

function ComponentPreviewCard({
  name,
  codeVariants,
  fullscreenHref,
  previewDevice,
  style,
  stageClassName,
}: {
  name: string;
  codeVariants: ComponentCodeVariant[];
  fullscreenHref?: string;
  previewDevice?: PreviewDeviceId;
  style: RegistryStyle;
  stageClassName?: string;
}) {
  const surfaces = registryStyleSurfaces[style];
  const variants: ComponentCodeVariant[] =
    codeVariants.length > 0
      ? codeVariants
      : [
          {
            value: "motion",
            label: "Motion",
            files: [{ name: `${name}.tsx`, language: "tsx", source: "" }],
          },
        ];
  const hasMultipleVariants = variants.length > 1;
  const [toolbarSlot, setToolbarSlot] = useState<HTMLDivElement | null>(null);

  return (
    <section
      data-slot="component-preview"
      className="group relative max-w-full min-w-0"
    >
      {/* The toolbar mounts out here rather than inside the card: it is centered
          on the card's top border, and the card clips its own corners, which
          would cut the top half of it away. `contents` keeps the mount point
          out of the layout. */}
      {previewDevice ? <div ref={setToolbarSlot} className="contents" /> : null}

      <div className={cn("max-w-full min-w-0 overflow-hidden", surfaces.frame)}>
        <Tabs defaultValue={variants[0].value} className="min-w-0 gap-0">
          {hasMultipleVariants ? (
            <div
              className={cn(
                "flex min-h-12 items-center px-3 py-3",
                surfaces.toolbar,
              )}
            >
              <TabsList
                aria-label="Implementation"
                className="max-w-full overflow-x-auto shadow-none sm:w-fit"
              >
                {variants.map((variant) => (
                  <TabsTrigger
                    key={variant.value}
                    value={variant.value}
                    className="px-3"
                  >
                    {variant.label}
                  </TabsTrigger>
                ))}
              </TabsList>
            </div>
          ) : null}
          <div
            className={cn(
              "relative flex items-center justify-center",
              surfaces.stage,
              // A framed preview brings its own canvas — surface, height and
              // padding — so the card hands it the full width and stays out of
              // the way. Anything else keeps the card's own centered well.
              previewDevice ? "" : surfaces.stageSize,
              stageClassName,
            )}
          >
            <PreviewCornerSlotProvider
              className={getPreviewCornerSlot(fullscreenHref)}
              // Astride the card's top border, clear of the demo underneath.
              toolbarClassName="absolute right-4 top-0 -translate-y-1/2"
              container={previewDevice ? toolbarSlot : undefined}
            >
              {/* The frame wraps every panel rather than sitting inside one, so
                  the chosen device survives an implementation switch. */}
              <PreviewPanelFrame
                previewDevice={previewDevice}
                fullscreenHref={fullscreenHref}
              >
                {variants.map((variant) => (
                  <TabsContent
                    key={variant.value}
                    value={variant.value}
                    className={
                      previewDevice
                        ? "size-full"
                        : "flex w-full items-center justify-center"
                    }
                  >
                    <RegistryPreview name={name} variant={variant.value} />
                  </TabsContent>
                ))}
              </PreviewPanelFrame>
            </PreviewCornerSlotProvider>
            {previewDevice ? null : (
              <PreviewFullscreenAction href={fullscreenHref} />
            )}
          </div>
          <div
            data-slot="code"
            className={cn(
              "relative max-w-full min-w-0 overflow-hidden",
              surfaces.code,
            )}
          >
            {variants.map((variant) => (
              <TabsContent
                key={variant.value}
                value={variant.value}
                className="min-w-0"
              >
                <CodeFileTabs files={variant.files} style={style} />
              </TabsContent>
            ))}
          </div>
        </Tabs>
      </div>
    </section>
  );
}

/** The device frame, or nothing at all for a demo that is not framed. */
function PreviewPanelFrame({
  previewDevice,
  fullscreenHref,
  children,
}: {
  previewDevice?: PreviewDeviceId;
  fullscreenHref?: string;
  children: ReactNode;
}) {
  if (!previewDevice) {
    return <>{children}</>;
  }

  return (
    <PreviewViewportFrame
      defaultDevice={previewDevice}
      fullscreenHref={fullscreenHref}
    >
      {children}
    </PreviewViewportFrame>
  );
}

/**
 * Slot for a preview's own corner controls. The fullscreen link owns the
 * top-right corner, so those controls stack directly below it on phone widths —
 * a demo there usually spans the whole canvas, and a second control on the same
 * row would land on top of it — and move to its left from `sm` up.
 */
function getPreviewCornerSlot(fullscreenHref?: string) {
  return fullscreenHref
    ? "absolute right-3 top-13 sm:right-13 sm:top-3"
    : "absolute right-3 top-3";
}

function PreviewFullscreenAction({ href }: { href?: string }) {
  if (!href) {
    return null;
  }

  return (
    <Link
      href={href}
      title="Open fullscreen demo"
      aria-label="Open fullscreen demo"
      className={cn(
        buttonVariants({ variant: "outline", size: "icon" }),
        "absolute top-3 right-3 z-10 bg-background/80 backdrop-blur-sm",
      )}
    >
      <Maximize2 aria-hidden="true" />
    </Link>
  );
}

function CodeFileTabs({
  files,
  style = defaultRegistryStyle,
}: {
  files: ComponentCodeFile[];
  style?: RegistryStyle;
}) {
  const surfaces = registryStyleSurfaces[style];
  const resolvedFiles = useMemo<ComponentCodeFile[]>(
    () =>
      files.length > 0
        ? files
        : [{ name: "component.tsx", language: "tsx", source: "" }],
    [files],
  );
  const [activeFile, setActiveFile] = useState(resolvedFiles[0].name);
  const activeFileValue = resolvedFiles.some((file) => file.name === activeFile)
    ? activeFile
    : resolvedFiles[0].name;

  if (surfaces.collapsedCode === "bar") {
    return <CodeSourceBar files={resolvedFiles} surfaces={surfaces} />;
  }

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
          <CodeFileBlock file={file} defaultVisible={false} />
        </TabsContent>
      ))}
    </Tabs>
  );
}

/**
 * The bar names the files and their length, and holds the one switch for
 * them: a latching key that stays down, its legend lit, while the source
 * shows below it, and comes back up to fold the source away again. The bar
 * stays put either way, so the key never moves out from under the pointer
 * or the focus.
 *
 * The source shows in the section's own code well (`FacetCodePanel`), one
 * per file, the same well Usage and the manual install set code in, from
 * the file the page tokenized once for its wells (`facetCode`). The page
 * sends no second copy of the file for this view.
 */
function CodeSourceBar({
  files,
  surfaces,
}: {
  files: ComponentCodeFile[];
  surfaces: RegistryStyleSurfaces;
}) {
  const [isSourceShown, setIsSourceShown] = useState(false);
  const sourceId = useId();
  const lineCount = files.reduce(
    (total, file) => total + file.source.trimEnd().split("\n").length,
    0,
  );

  return (
    <div className="min-w-0">
      <div className="flex min-h-11 items-center justify-between gap-4 px-4 sm:min-h-14">
        {/* The bar is the file on the left and the one way into it on the
            right: View source is the key, at the end of the row the eye
            follows from the file's name. Installation is already one jump
            away in the page's own nav, so the bar does not repeat it. */}
        <p className="flex min-w-0 items-center gap-2 text-xs text-muted-foreground">
          <FileTypeIcon
            language={files[0].language}
            glyph={surfaces.fileGlyph}
            className={cn(surfaces.fileIcon, "shrink-0")}
          />
          {/* The file's meta is one line at every width. Wider, the length
              follows the name; a phone drops the length, so the name and
              View source share one 44px row and one centre line, the name
              cut short with an ellipsis only where it truly must be. The
              name is in the mono face every other file name takes, in the
              foreground ink and medium weight, so it still outranks the
              muted length beside it. */}
          <span className="flex min-w-0 items-center gap-2 whitespace-nowrap">
            <span className="truncate font-mono font-medium text-foreground">
              {files.map((file) => file.name).join(", ")}
            </span>
            <span className="shrink-0 font-mono max-sm:hidden">
              {lineCount} lines
            </span>
          </span>
        </p>
        <FacetToggle
          variant="outline"
          size="sm"
          className="shrink-0"
          pressed={isSourceShown}
          onPressedChange={setIsSourceShown}
          aria-controls={isSourceShown ? sourceId : undefined}
        >
          View source
        </FacetToggle>
      </div>
      {isSourceShown ? (
        <div id={sourceId} className="flex min-w-0 flex-col gap-3 px-4 pb-4">
          {files.map((file) => (
            <FacetCodePanel
              key={file.name}
              label={file.name}
              source={file.source.trimEnd()}
              code={file.facetCode}
              fold="source"
              copyLabel={`Copy ${file.name}`}
              copyTitle="Copy source"
            />
          ))}
        </div>
      ) : null}
    </div>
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

function FileTypeIcon({
  language,
  glyph,
  className,
}: {
  language: ComponentCodeLanguage;
  glyph: RegistryStyleSurfaces["fileGlyph"];
  className: string;
}) {
  if (glyph === "file") {
    return (
      <FileCode
        data-icon="inline-start"
        aria-hidden="true"
        className={cn("size-3.5 shrink-0", className)}
      />
    );
  }

  if (language === "css") {
    return (
      <span
        data-icon="inline-start"
        aria-hidden="true"
        className={cn(
          "w-4 shrink-0 text-center font-mono text-sm leading-none font-semibold",
          className,
        )}
      >
        #
      </span>
    );
  }

  if (language === "tsx") {
    return (
      <Atom data-icon="inline-start" aria-hidden="true" className={className} />
    );
  }

  if (language === "ts") {
    return (
      <span
        data-icon="inline-start"
        aria-hidden="true"
        className={cn(
          "w-4 shrink-0 text-center font-mono text-sm leading-none font-semibold",
          className,
        )}
      >
        ts
      </span>
    );
  }

  return null;
}

function CodeFileBlock({
  file,
  defaultVisible = false,
}: {
  file: ComponentCodeFile;
  /** Open from the start, for source already opened from a folded bar. */
  defaultVisible?: boolean;
}) {
  const [isCodeVisible, setIsCodeVisible] = useState(defaultVisible);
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
        {file.highlighted}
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

function InstallationPanel({
  name,
  targetPath,
  dependencies,
  registryDependencies,
  hasCssOnlyVariant,
  cssOnlyFiles,
  primaryFiles,
  motionApiSnippets,
  cssVariables,
  themeInstallHref,
  replacesShadcnFile,
  installWith,
  style = defaultRegistryStyle,
}: {
  name: string;
  targetPath: string;
  dependencies: string[];
  registryDependencies: string[];
  hasCssOnlyVariant: boolean;
  cssOnlyFiles: ManualSourceFile[];
  primaryFiles: ManualSourceFile[];
  motionApiSnippets: ComponentCodeFile[];
  cssVariables?: ComponentCodeFile;
  themeInstallHref?: string;
  replacesShadcnFile: boolean;
  installWith: string[];
  style?: RegistryStyle;
}) {
  return (
    <section
      id="installation"
      className={cn(
        "flex min-w-0 flex-col gap-5",
        style === "facet" ? facetJumpTargetClassName : "scroll-mt-14",
      )}
    >
      <div className="flex max-w-3xl flex-col gap-2">
        {/* On a Facet page it is a section like Usage and API, at their
            24px, a step over the 18px of the specimen rows between them. */}
        <h2 className="text-2xl font-semibold tracking-tight">Installation</h2>
        {replacesShadcnFile && style === "facet" ? (
          // What the command replaces and what it needs, one paragraph
          // read before the command rather than folded away under it. What
          // to do before running it stands over the command's panel.
          <p
            className={cn(facetType.body, "max-w-[68ch] text-muted-foreground")}
          >
            Installs over <code className="font-mono">{targetPath}</code> and
            keeps its exports, so everything that imports it changes with no
            edits. Needs a Base UI shadcn style (one named{" "}
            <code className="font-mono">base-*</code>).
          </p>
        ) : replacesShadcnFile ? (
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
        {hasCssOnlyVariant ? (
          <p className="text-sm leading-6 text-foreground">
            The command installs the Motion version. The CSS-only source is
            available above as a manual copy-paste variant when you want to
            avoid the animation dependency.
          </p>
        ) : null}
      </div>
      {style === "facet" ? (
        // Facet: the command is the way in, so it stands alone, and copying
        // the files by hand folds under it rather than sitting beside it as
        // an equal tab; the package-manager tabs in the well are then the
        // only tabs in the section.
        <div className="flex min-w-0 flex-col">
          {/* The one instruction in the section, on the page 12px over the
              command it is about; the well holds only the command. */}
          {replacesShadcnFile ? <FacetOverwriteNote className="mb-3" /> : null}
          <RegistryInstallCommand
            name={name}
            installWith={installWith}
            overwrite={replacesShadcnFile}
            appearance="facet"
          />
          {/* Facet's one disclosure, 12px under the command it extends.
              Opened, the steps sit on the page with their crimson numerals
              as the only marker: a frame around them nested a frame around
              every code well. */}
          <FacetDisclosure label="install by hand instead">
            <ManualInstall
              targetPath={targetPath}
              dependencies={dependencies}
              registryDependencies={registryDependencies}
              hasCssOnlyVariant={hasCssOnlyVariant}
              cssOnlyFiles={cssOnlyFiles}
              primaryFiles={primaryFiles}
              cssVariables={cssVariables}
              themeInstallHref={themeInstallHref}
              showHeading={false}
              facet
            />
          </FacetDisclosure>
        </div>
      ) : (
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
              {hasCssOnlyVariant ? <CssOnlyCommandNote /> : null}
            </div>
          </TabsContent>
          <TabsContent value="manual" className="min-w-0">
            <ManualInstall
              targetPath={targetPath}
              dependencies={dependencies}
              registryDependencies={registryDependencies}
              hasCssOnlyVariant={hasCssOnlyVariant}
              cssOnlyFiles={cssOnlyFiles}
              primaryFiles={primaryFiles}
              cssVariables={cssVariables}
            />
          </TabsContent>
        </Tabs>
      )}
      {name === "use-reduced-motion" ? (
        <UseReducedMotionInstallationNotes snippets={motionApiSnippets} />
      ) : null}
    </section>
  );
}

function CssOnlyCommandNote() {
  return (
    <div className="max-w-3xl text-sm leading-6 text-foreground">
      <p>
        This command installs the Motion version. For CSS-only, use Manual and
        select the CSS only code variant.
      </p>
    </div>
  );
}

function UseReducedMotionInstallationNotes({
  snippets,
}: {
  snippets: ComponentCodeFile[];
}) {
  const [reducedMotionSnippet, motionConfigSnippet] = snippets;

  return (
    <section className="flex max-w-3xl flex-col gap-6 border-t pt-6">
      <div className="flex flex-col gap-2">
        <h3 className="text-base font-semibold">Choose the right trade-off</h3>
        <p className="text-sm leading-6 text-foreground">
          The local hook does one job: it reads{" "}
          <InlineCode>prefers-reduced-motion</InlineCode> with{" "}
          <InlineCode>matchMedia</InlineCode>, syncs the current value after
          mount, and removes its change listener during cleanup. That gives
          components the same reduced-motion branch point as Motion&apos;s{" "}
          <InlineCode>useReducedMotion</InlineCode> hook, without installing
          Motion or adding its bundle weight.
        </p>
      </div>
      <article className="flex flex-col gap-3 text-sm leading-6 text-foreground">
        <h4 className="text-base font-semibold text-foreground">
          Using Motion
        </h4>
        <p>
          If Motion already drives the component&apos;s animations, use
          Motion&apos;s <InlineCode>useReducedMotion</InlineCode> instead. It
          keeps the decision inside the same API you use for variants,
          transitions, and animated values, which is usually clearer than mixing
          in a separate local hook.
        </p>
        {reducedMotionSnippet ? (
          <CodeSnippet snippet={reducedMotionSnippet} />
        ) : null}
        <p>
          For a larger Motion tree, set the preference once with{" "}
          <InlineCode>MotionConfig</InlineCode>. This is useful when a parent
          should make every Motion child follow the user&apos;s device
          preference by default.
        </p>
        {motionConfigSnippet ? (
          <CodeSnippet snippet={motionConfigSnippet} />
        ) : null}
      </article>
    </section>
  );
}

function ManualInstall({
  targetPath,
  dependencies,
  registryDependencies,
  hasCssOnlyVariant,
  cssOnlyFiles,
  primaryFiles,
  cssVariables,
  themeInstallHref,
  showHeading = true,
  facet = false,
}: {
  targetPath: string;
  dependencies: string[];
  registryDependencies: string[];
  hasCssOnlyVariant: boolean;
  cssOnlyFiles: ManualSourceFile[];
  primaryFiles: ManualSourceFile[];
  cssVariables?: ComponentCodeFile;
  themeInstallHref?: string;
  /** Off under a disclosure, whose summary already names the section. */
  showHeading?: boolean;
  /** Draw the steps in Facet's material. */
  facet?: boolean;
}) {
  const [packageManager, setPackageManager, isPackageManagerReady] =
    usePackageManager(DEFAULT_PACKAGE_MANAGER);

  return (
    <div className={cn("flex flex-col text-sm", !facet && "max-w-3xl gap-6")}>
      {/* On Facet why to take this path and what it leaves out are one
          lede, set over the steps by `ManualInstallSteps`. */}
      {facet ? null : (
        <div className="flex flex-col gap-2">
          {showHeading ? (
            <h3 className="text-base font-semibold">Manual installation</h3>
          ) : null}
          <p className="leading-6 text-foreground">
            Use this path when you want to review the source before adding it,
            or when the registry command is not available in your environment.
          </p>
          {hasCssOnlyVariant ? (
            <p className="leading-6 text-foreground">
              For CSS-only, select the CSS only code variant above before
              copying files.
            </p>
          ) : null}
        </div>
      )}
      <FacetManualInstallContext value={facet}>
        <ManualInstallSteps
          targetPath={targetPath}
          dependencies={dependencies}
          registryDependencies={registryDependencies}
          hasCssOnlyVariant={hasCssOnlyVariant}
          cssOnlyFiles={cssOnlyFiles}
          primaryFiles={primaryFiles}
          cssVariables={cssVariables}
          themeInstallHref={themeInstallHref}
          packageManager={packageManager}
          onPackageManagerChange={setPackageManager}
          isPackageManagerReady={isPackageManagerReady}
        />
      </FacetManualInstallContext>
    </div>
  );
}

function ManualInstallSteps({
  targetPath,
  dependencies,
  registryDependencies,
  hasCssOnlyVariant,
  cssOnlyFiles,
  primaryFiles,
  cssVariables,
  themeInstallHref,
  packageManager,
  onPackageManagerChange,
  isPackageManagerReady,
}: {
  targetPath: string;
  dependencies: string[];
  registryDependencies: string[];
  hasCssOnlyVariant: boolean;
  cssOnlyFiles: ManualSourceFile[];
  primaryFiles: ManualSourceFile[];
  cssVariables?: ComponentCodeFile;
  themeInstallHref?: string;
  packageManager: PackageManager;
  onPackageManagerChange: (packageManager: PackageManager) => void;
  isPackageManagerReady: boolean;
}) {
  const isFacet = use(FacetManualInstallContext);
  // On Facet the linked items an item builds on come in by hand like the
  // item itself, their files in the copy step and the theme's CSS in the
  // CSS step, so the shadcn step adds only shadcn/ui primitives, as its
  // title says.
  const shadcnDependencies = isFacet
    ? registryDependencies.filter(
        (dependency) => !isRegistryItemUrl(dependency),
      )
    : registryDependencies;
  const facetLinksByHand =
    isFacet && shadcnDependencies.length < registryDependencies.length;
  const registryDependencyCommand =
    shadcnDependencies.length > 0
      ? (item: PackageManager) =>
          getRegistryInstallCommand(shadcnDependencies.join(" "), item)
      : undefined;
  const packageDependencyCommand =
    dependencies.length > 0
      ? (item: PackageManager) => getPackageInstallCommand(dependencies, item)
      : undefined;
  const cssOnlyDependencies = hasCssOnlyVariant
    ? dependencies.filter((dependency) => dependency !== "motion")
    : [];
  const cssOnlyPackageDependencyCommand =
    cssOnlyDependencies.length > 0
      ? (item: PackageManager) =>
          getPackageInstallCommand(cssOnlyDependencies, item)
      : undefined;
  // Registry URLs point at linked registry items. Their Motion files come in
  // through this command, but the CSS-only path recreates them by hand in
  // the copy step — so the CSS-only command must not install them.
  const linkedRegistryDependencies = registryDependencies.filter((dependency) =>
    isRegistryItemUrl(dependency),
  );
  const cssOnlyRegistryDependencies =
    hasCssOnlyVariant && linkedRegistryDependencies.length > 0
      ? registryDependencies.filter(
          (dependency) => !isRegistryItemUrl(dependency),
        )
      : [];
  const cssOnlyRegistryDependencyCommand =
    cssOnlyRegistryDependencies.length > 0
      ? (item: PackageManager) =>
          getRegistryInstallCommand(cssOnlyRegistryDependencies.join(" "), item)
      : undefined;
  const showCssOnlyRegistryDependencyNote =
    hasCssOnlyVariant && linkedRegistryDependencies.length > 0;

  // Only the steps the reader performs are numbered. A dependency step with
  // nothing to run is said once, as a status line over the list, so the
  // first numbered step is always one with an action.
  const hasRegistryStep = Boolean(
    registryDependencyCommand || showCssOnlyRegistryDependencyNote,
  );
  const hasPackageStep = Boolean(packageDependencyCommand || hasCssOnlyVariant);
  const registryStep = 1;
  const packageStep = registryStep + Number(hasRegistryStep);
  const copyStep = packageStep + Number(hasPackageStep);
  const cssStep = copyStep + 1;
  const stepLabel = (step: number) =>
    isFacet ? String(step).padStart(2, "0") : String(step);
  const hasCssStep = Boolean(cssVariables || themeInstallHref);
  const facetByHandNote = `The Facet theme and items it builds on come in by hand: their files in step ${stepLabel(copyStep)}${hasCssStep ? `, the theme in step ${stepLabel(cssStep)}` : ""}.`;
  const nothingToAdd = [
    hasRegistryStep ? null : "shadcn/ui primitives",
    hasPackageStep ? null : "runtime packages",
  ].filter((part): part is string => part !== null);
  const status =
    nothingToAdd.length > 0
      ? `No ${nothingToAdd.join(" or ")} to add${facetLinksByHand && !hasRegistryStep ? "; the Facet theme and the items it builds on come in by hand below" : ""}.`
      : null;

  return (
    <div className="flex flex-col">
      {isFacet ? (
        // One lede directly under the disclosure, 16px over the first
        // step: when to take this path, then what it leaves out.
        <p
          className={cn(facetType.body, "mb-4 max-w-3xl text-muted-foreground")}
        >
          For reviewing the source first, or where the registry command
          can&apos;t run.{status ? ` ${status}` : null}
        </p>
      ) : status ? (
        <p className="leading-6 text-foreground">{status}</p>
      ) : null}
      <ol
        className={cn(
          "relative flex flex-col gap-0",
          // Facet numbers its steps the way its home page does, crimson mono
          // numerals, so the rail that joins round marks is left out.
          !isFacet &&
            "before:absolute before:top-8 before:bottom-8 before:left-3.5 before:w-px before:bg-border",
        )}
      >
        {hasRegistryStep ? (
          <ManualInstallStep
            number={registryStep}
            title="Install shadcn/ui dependencies"
            description={
              registryDependencyCommand && showCssOnlyRegistryDependencyNote
                ? `The command below installs the Motion version of the linked registry items. For CSS-only, their files are created by hand in step ${stepLabel(copyStep)} instead.`
                : facetLinksByHand && registryDependencyCommand
                  ? `Add the shadcn/ui primitives this item imports. ${facetByHandNote}`
                  : registryDependencyCommand
                    ? "Add the shadcn/ui primitives this item imports."
                    : "This item does not require any shadcn/ui primitives."
            }
            command={registryDependencyCommand}
            packageManager={packageManager}
            onPackageManagerChange={onPackageManagerChange}
            isPackageManagerReady={isPackageManagerReady}
          >
            {showCssOnlyRegistryDependencyNote ? (
              <CssOnlyRegistryDependencyNote
                command={cssOnlyRegistryDependencyCommand}
                copyStep={stepLabel(copyStep)}
                packageManager={packageManager}
                onPackageManagerChange={onPackageManagerChange}
                isPackageManagerReady={isPackageManagerReady}
              />
            ) : null}
          </ManualInstallStep>
        ) : null}
        {hasPackageStep ? (
          <ManualInstallStep
            number={packageStep}
            title="Install package dependencies"
            description={
              packageDependencyCommand && hasCssOnlyVariant
                ? "The command below matches the Motion source. For CSS-only, skip motion and install only the remaining package imports."
                : packageDependencyCommand
                  ? "Add the runtime packages imported by the source."
                  : "This item does not require extra runtime packages."
            }
            command={packageDependencyCommand}
            packageManager={packageManager}
            onPackageManagerChange={onPackageManagerChange}
            isPackageManagerReady={isPackageManagerReady}
          >
            {hasCssOnlyVariant ? (
              <CssOnlyPackageDependencyNote
                command={cssOnlyPackageDependencyCommand}
                packageManager={packageManager}
                onPackageManagerChange={onPackageManagerChange}
                isPackageManagerReady={isPackageManagerReady}
              />
            ) : null}
          </ManualInstallStep>
        ) : null}
        <ManualInstallStep
          number={copyStep}
          title={
            hasCssOnlyVariant || primaryFiles.length > 1
              ? "Copy the source files"
              : "Copy the source file"
          }
          description={
            <SourceCopyDescription
              targetPath={targetPath}
              hasCssOnlyVariant={hasCssOnlyVariant}
              cssOnlyFiles={cssOnlyFiles}
              primaryFiles={primaryFiles}
            />
          }
          packageManager={packageManager}
          onPackageManagerChange={onPackageManagerChange}
          isPackageManagerReady={isPackageManagerReady}
        />
        {/* The command writes these into the project's stylesheet; copied
            files alone leave the component's color variables undefined. A
            theme the project adds once is pointed to, not repeated. */}
        {themeInstallHref ? (
          <ManualInstallStep
            number={cssStep}
            title="Add the theme"
            description={
              <>
                Once per project, not per component: the source reads its
                colors, bevels and type from the Facet theme. If your stylesheet
                doesn&apos;t have it yet, add it from{" "}
                <Link
                  href={themeInstallHref}
                  className="text-foreground underline decoration-muted-foreground/50 underline-offset-4 outline-none hover:decoration-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring focus-visible:outline-solid"
                >
                  the Facet install
                </Link>
                .
                {cssVariables
                  ? " Then add the variables this component sets over it."
                  : null}
              </>
            }
            packageManager={packageManager}
            onPackageManagerChange={onPackageManagerChange}
            isPackageManagerReady={isPackageManagerReady}
          >
            {cssVariables ? (
              <div className="mt-3 min-w-0">
                <ManualCssVariables snippet={cssVariables} />
              </div>
            ) : null}
          </ManualInstallStep>
        ) : cssVariables ? (
          <ManualInstallStep
            number={cssStep}
            title="Add the CSS variables"
            description="Add these theme variables to the global stylesheet that defines your shadcn/ui theme. The source reads its colors from them, so without them it renders uncolored."
            packageManager={packageManager}
            onPackageManagerChange={onPackageManagerChange}
            isPackageManagerReady={isPackageManagerReady}
          >
            <div className="mt-3 min-w-0">
              <ManualCssVariables snippet={cssVariables} />
            </div>
          </ManualInstallStep>
        ) : null}
      </ol>
    </div>
  );
}

function isRegistryItemUrl(dependency: string) {
  return dependency.includes("://");
}

function CssOnlyRegistryDependencyNote({
  command,
  copyStep,
  packageManager,
  onPackageManagerChange,
  isPackageManagerReady,
}: {
  command?: ManualInstallCommandFactory;
  /** The copy step's number as the list prints it. */
  copyStep: string;
  packageManager: PackageManager;
  onPackageManagerChange: (packageManager: PackageManager) => void;
  isPackageManagerReady: boolean;
}) {
  return (
    <div className="mt-4 flex flex-col gap-2">
      <div className="text-sm font-medium text-foreground">
        CSS-only shadcn/ui dependencies
      </div>
      {command ? (
        <ManualInstallCommand
          command={command}
          packageManager={packageManager}
          onPackageManagerChange={onPackageManagerChange}
          isPackageManagerReady={isPackageManagerReady}
        />
      ) : (
        <p className="leading-6 text-foreground">
          No shadcn/ui command is needed for the CSS-only source — the files in
          step {copyStep} replace the linked registry items.
        </p>
      )}
    </div>
  );
}

function CssOnlyPackageDependencyNote({
  command,
  packageManager,
  onPackageManagerChange,
  isPackageManagerReady,
}: {
  command?: ManualInstallCommandFactory;
  packageManager: PackageManager;
  onPackageManagerChange: (packageManager: PackageManager) => void;
  isPackageManagerReady: boolean;
}) {
  return (
    <div className="mt-4 flex flex-col gap-2">
      <div className="text-sm font-medium text-foreground">
        CSS-only package dependencies
      </div>
      {command ? (
        <ManualInstallCommand
          command={command}
          packageManager={packageManager}
          onPackageManagerChange={onPackageManagerChange}
          isPackageManagerReady={isPackageManagerReady}
        />
      ) : (
        <p className="leading-6 text-foreground">
          No package command is needed for the CSS-only source after the
          shadcn/ui dependencies are installed.
        </p>
      )}
    </div>
  );
}

function SourceCopyDescription({
  targetPath,
  hasCssOnlyVariant,
  cssOnlyFiles,
  primaryFiles,
}: {
  targetPath: string;
  hasCssOnlyVariant: boolean;
  cssOnlyFiles: ManualSourceFile[];
  primaryFiles: ManualSourceFile[];
}) {
  const isFacet = use(FacetManualInstallContext);
  // On Facet a destination is a code well like the CSS step's, its path on the
  // well's top lip with the icon copy key at its end, the source capped under
  // "Show all N lines"; a lone path is a one-line well sunk the same way.
  const pathChipClassName = cn(
    "max-w-full font-mono break-all text-foreground",
    isFacet ? "min-w-0 flex-1" : "w-fit rounded-md bg-muted px-1.5 py-0.5",
  );
  // Each destination carries its own copy action, so the source goes from
  // this step straight into the new file without a trip to the code panel.
  // Without a known source (no Motion variant) the bare path stands alone.
  const primaryTargets: ManualSourceTarget[] =
    primaryFiles.length > 0
      ? primaryFiles.map((file) => ({
          path: getSiblingTargetPath(targetPath, file.name),
          file,
        }))
      : [{ path: targetPath }];
  const hasMultiplePrimaryFiles = primaryTargets.length > 1;
  const cssOnlyTargets: ManualSourceTarget[] = cssOnlyFiles.map((file) => ({
    path: getSiblingTargetPath(targetPath, file.name),
    file,
  }));

  return (
    <div className="flex flex-col gap-2">
      <span>
        {hasCssOnlyVariant
          ? hasMultiplePrimaryFiles
            ? "For the Motion version, create these files and paste in the Motion source."
            : "For the Motion version, create this file and paste in the Motion source."
          : hasMultiplePrimaryFiles
            ? "Create these files and paste in their source."
            : "Create this file and paste in the source."}
      </span>
      <SourceTargetList
        targets={primaryTargets}
        chipClassName={pathChipClassName}
      />
      {hasCssOnlyVariant ? (
        <>
          <span>For CSS-only, create these files instead.</span>
          <SourceTargetList
            targets={cssOnlyTargets}
            chipClassName={pathChipClassName}
          />
          <span>
            Keep the local CSS import if the files stay together. If you move
            the CSS into your global stylesheet, remove or update that import.
          </span>
        </>
      ) : null}
      <span>
        Keep destinations aligned with the aliases in{" "}
        <code className="font-mono">components.json</code>.
      </span>
    </div>
  );
}

type ManualSourceTarget = { path: string; file?: ManualSourceFile };

function SourceTargetList({
  targets,
  chipClassName,
}: {
  targets: ManualSourceTarget[];
  chipClassName: string;
}) {
  const isFacet = use(FacetManualInstallContext);

  return (
    <ul className={cn("flex flex-col", isFacet ? "gap-3" : "gap-1.5")}>
      {targets.map(({ path, file }) =>
        isFacet && file ? (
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
            className={cn(
              "flex min-w-0 items-center gap-1",
              isFacet &&
                "bevel-inset relative bg-muted py-1 pr-1 pl-2.5 [--bevel:var(--bevel-xs)]",
            )}
          >
            <code className={chipClassName}>{path}</code>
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
        ),
      )}
    </ul>
  );
}

function getSiblingTargetPath(targetPath: string, fileName: string) {
  const directoryEnd = targetPath.lastIndexOf("/") + 1;

  return `${targetPath.slice(0, directoryEnd)}${fileName}`;
}

function ManualInstallStep({
  number,
  title,
  description,
  command,
  packageManager,
  onPackageManagerChange,
  isPackageManagerReady,
  children,
}: {
  number: number;
  title: string;
  description: ReactNode;
  command?: ManualInstallCommandFactory;
  packageManager: PackageManager;
  onPackageManagerChange: (packageManager: PackageManager) => void;
  isPackageManagerReady: boolean;
  children?: ReactNode;
}) {
  const isFacet = use(FacetManualInstallContext);

  if (isFacet) {
    // The home page's step head, numeral beside title, over the step's
    // note and code, which run the full width of the panel.
    return (
      <li className="py-5 first:pt-0">
        <FacetStepHeading number={number} title={title} />
        <div className={cn(facetType.body, "mt-1.5 text-muted-foreground")}>
          {description}
        </div>
        {command ? (
          <ManualInstallCommand
            command={command}
            packageManager={packageManager}
            onPackageManagerChange={onPackageManagerChange}
            isPackageManagerReady={isPackageManagerReady}
          />
        ) : null}
        {children}
      </li>
    );
  }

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
        {command ? (
          <ManualInstallCommand
            command={command}
            packageManager={packageManager}
            onPackageManagerChange={onPackageManagerChange}
            isPackageManagerReady={isPackageManagerReady}
          />
        ) : null}
        {children}
      </div>
    </li>
  );
}

function ManualInstallCommand({
  command,
  packageManager,
  onPackageManagerChange,
  isPackageManagerReady,
}: {
  command: ManualInstallCommandFactory;
  packageManager: PackageManager;
  onPackageManagerChange: (packageManager: PackageManager) => void;
  isPackageManagerReady: boolean;
}) {
  const isFacet = use(FacetManualInstallContext);
  const selectedCommand = command(packageManager);

  if (isFacet) {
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
        value={selectedCommand}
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

/** The theme variables to paste, in Facet's code well on a Facet page. */
function ManualCssVariables({ snippet }: { snippet: ComponentCodeFile }) {
  const isFacet = use(FacetManualInstallContext);

  if (!isFacet) {
    return <CodeSnippet snippet={snippet} />;
  }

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
