"use client";

import { useId, useState } from "react";

import type { ComponentCodeFile } from "@/lib/code-model";
import { registryStyleSurfaces } from "@/lib/registry-style-surfaces";
import { cn } from "@/lib/utils";
import { FacetCodePanel } from "@/components/facet-code-panel";
import { FileTypeIcon } from "@/components/showcase/file-type-icon";
import {
  ComponentPreviewCard,
  resolveCodeFiles,
  type ComponentPreviewCardProps,
} from "@/components/showcase/preview-card";
import { Toggle as FacetToggle } from "@/registry/facet/ui/toggle";

const surfaces = registryStyleSurfaces.facet;

/** The Facet demo card: its source folds to one bar under the stage. */
export function FacetComponentPreview(props: ComponentPreviewCardProps) {
  return (
    <ComponentPreviewCard {...props} style="facet" renderCode={renderCode} />
  );
}

function renderCode(files: ComponentCodeFile[]) {
  return <CodeSourceBar files={resolveCodeFiles(files)} />;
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
function CodeSourceBar({ files }: { files: ComponentCodeFile[] }) {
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
