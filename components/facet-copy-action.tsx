"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button as FacetButton } from "@/registry/facet/ui/button";

/**
 * A copy action labelled in words ("Copy source", "Copy CSS"): an unlabelled
 * copy icon on a well that names a file read as copying the name, not what
 * the file holds. `name` goes after the label in the accessible name only,
 * so the name still starts with the words on the button. The label turns
 * to "Copied" for a second.
 */
export function FacetCopyAction({
  value,
  label,
  name,
  className,
}: {
  value: string;
  label: string;
  name?: string;
  className?: string;
}) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );

  return (
    <FacetButton
      type="button"
      variant="ghost"
      size="sm"
      className={cn("shrink-0", className)}
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(value);
        } catch {
          return;
        }
        setCopied(true);
        if (timer.current) clearTimeout(timer.current);
        timer.current = setTimeout(() => setCopied(false), 1000);
      }}
    >
      {copied ? (
        <Check data-icon="inline-start" aria-hidden="true" />
      ) : (
        <Copy data-icon="inline-start" aria-hidden="true" />
      )}
      {copied ? "Copied" : label}
      {name ? <span className="sr-only"> of {name}</span> : null}
      <span role="status" aria-live="polite" className="sr-only">
        {copied ? "Copied to clipboard" : ""}
      </span>
    </FacetButton>
  );
}
