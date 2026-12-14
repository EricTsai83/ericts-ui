import { Atom, FileCode } from "lucide-react";

import type { ComponentCodeLanguage } from "@/lib/code-model";
import type { RegistryStyleSurfaces } from "@/lib/registry-style-surfaces";
import { cn } from "@/lib/utils";

/** The mark a source file carries on its tab or bar, per style. */
export function FileTypeIcon({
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
