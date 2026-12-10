"use client";

import { useId, useState, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button as FacetButton } from "@/registry/facet/ui/button";

/**
 * The scrolling body of a code well capped at `maxHeightClassName`: its foot
 * fades and a "Show all N lines" button sits on the fade, so the cut reads as
 * more to come rather than a clipped file. Expanded, the cap, the fade and
 * the button's label turn over; the well scrolls sideways either way.
 */
export function FacetCappedCode({
  lineCount,
  maxHeightClassName,
  children,
}: {
  lineCount: number;
  maxHeightClassName: string;
  children: ReactNode;
}) {
  const [expanded, setExpanded] = useState(false);
  const id = useId();

  return (
    <>
      <div
        id={id}
        className={cn(
          "[scrollbar-width:thin] overflow-auto",
          !expanded && maxHeightClassName,
        )}
      >
        {children}
      </div>
      <div
        className={cn(
          "pointer-events-none flex justify-center",
          expanded
            ? "pt-1 pb-3"
            : "absolute inset-x-0 bottom-0 h-16 items-end bg-linear-to-t from-muted from-35% pb-3",
        )}
      >
        <FacetButton
          variant="outline"
          size="xs"
          aria-expanded={expanded}
          aria-controls={id}
          className="pointer-events-auto bg-card"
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
