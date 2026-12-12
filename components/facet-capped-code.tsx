"use client";

import { useId, useState, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button as FacetButton } from "@/registry/facet/ui/button";

/**
 * The scrolling body of a code well capped at `maxHeight`: its foot
 * fades, and a grooved footer tray under the code, cut like a card's footer,
 * holds a "Show all N lines" button, so the cut reads as more to come rather
 * than a clipped file and the button never sits on the code it hides.
 * Expanded, the cap and the fade go and the button's label turns over; the
 * well scrolls sideways either way. `folded`, when given, is what the capped
 * well shows in place of `children`, such as the file from its first import.
 */
export function FacetCappedCode({
  lineCount,
  maxHeight,
  folded,
  children,
}: {
  lineCount: number;
  /** A CSS length; the fold heights live in `facetFoldLines`. */
  maxHeight: string;
  folded?: ReactNode;
  children: ReactNode;
}) {
  const [expanded, setExpanded] = useState(false);
  const id = useId();

  return (
    <>
      <div className="relative">
        <div
          id={id}
          data-code-scroll=""
          className="[scrollbar-width:thin] overflow-auto"
          style={expanded ? undefined : { maxHeight }}
        >
          {expanded ? children : (folded ?? children)}
        </div>
        {expanded ? null : (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-linear-to-t from-(--bevel-code-floor)"
          />
        )}
      </div>
      <div className="flex h-10 items-center justify-center bevel-groove">
        <FacetButton
          variant="outline"
          size="xs"
          aria-expanded={expanded}
          aria-controls={id}
          className="bg-card"
          onClick={() => setExpanded((value) => !value)}
        >
          {expanded ? "Show less" : `Show all ${lineCount} lines`}
          <ChevronDown
            data-icon="inline-end"
            aria-hidden="true"
            className={cn(expanded && "rotate-180")}
          />
        </FacetButton>
      </div>
    </>
  );
}
