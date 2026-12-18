"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { Maximize2 } from "lucide-react";

import type { ComponentCodeFile, ComponentCodeVariant } from "@/lib/code-model";
import type { PreviewDeviceId } from "@/lib/preview-device";
import { getRegistryBrowseHref } from "@/lib/registry-browse-order";
import type { RegistryStyle } from "@/lib/registry-style";
import { registryStyleSurfaces } from "@/lib/registry-style-surfaces";
import { useRegistryBrowseOrder } from "@/lib/use-registry-browse-order";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PreviewViewportFrame } from "@/components/previews/preview-viewport-frame";
import {
  PreviewCornerSlotProvider,
  RegistryPreview,
} from "@/components/registry-preview";

export type ComponentPreviewCardProps = {
  name: string;
  codeVariants: ComponentCodeVariant[];
  /** The fullscreen demo, before the reader's list arrangement is carried in. */
  fullscreenHref?: string;
  /** Preview inside a resizable device frame, opening at this device. */
  previewDevice?: PreviewDeviceId;
  /** Extra classes for the demo's stage, for a demo that needs more room. */
  stageClassName?: string;
  /**
   * The demo, rendered by the page's server component, for every variant.
   * Its code then arrives with the page and its prefetch, where the default,
   * `RegistryPreview`, loads it lazily once the page renders. Only for a
   * demo that is the same in every variant.
   */
  preview?: ReactNode;
};

/**
 * The fullscreen demo's href with the arrangement the reader browsed the list
 * in, so the tour there walks the same order.
 */
export function useBrowseFullscreenHref(href?: string) {
  const browseOrder = useRegistryBrowseOrder();

  return href ? getRegistryBrowseHref(href, browseOrder) : undefined;
}

/**
 * The card a demo sits in: an implementation switch, the stage, and the
 * source under it. Style-neutral; each style's preview supplies its material
 * (`style`) and how its source shows (`renderCode`), so a style's code panel
 * is bundled only on that style's pages.
 */
export function ComponentPreviewCard({
  name,
  codeVariants,
  fullscreenHref: sourceFullscreenHref,
  previewDevice,
  stageClassName,
  preview,
  style,
  renderCode,
}: ComponentPreviewCardProps & {
  style: RegistryStyle;
  renderCode: (files: ComponentCodeFile[]) => ReactNode;
}) {
  const fullscreenHref = useBrowseFullscreenHref(sourceFullscreenHref);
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
                    {preview ?? (
                      <RegistryPreview name={name} variant={variant.value} />
                    )}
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
                {renderCode(variant.files)}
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
export function getPreviewCornerSlot(fullscreenHref?: string) {
  return fullscreenHref
    ? "absolute right-3 top-13 sm:right-13 sm:top-3"
    : "absolute right-3 top-3";
}

export function PreviewFullscreenAction({ href }: { href?: string }) {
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

/**
 * The files to show for an empty variant list, so a source panel always has
 * one tab or bar to draw.
 */
export function resolveCodeFiles(
  files: ComponentCodeFile[],
): ComponentCodeFile[] {
  return files.length > 0
    ? files
    : [{ name: "component.tsx", language: "tsx", source: "" }];
}
