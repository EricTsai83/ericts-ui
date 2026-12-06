"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";

import {
  FacetButton,
  type FacetButtonProps,
} from "@/registry/facet/ui/facet-button";

const COPIED_DURATION = 1600;

type FacetInstallButtonProps = Omit<FacetButtonProps, "onClick"> & {
  command: string;
};

/** Copies an install command; the label confirms the copy, then settles back. */
export function FacetInstallButton({
  command,
  children,
  ...props
}: FacetInstallButtonProps) {
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timeoutRef.current), []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(command);
    } catch {
      return;
    }

    setCopied(true);
    window.clearTimeout(timeoutRef.current);
    timeoutRef.current = window.setTimeout(
      () => setCopied(false),
      COPIED_DURATION,
    );
  }

  return (
    <FacetButton {...props} onClick={copy}>
      {copied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
      <span aria-live="polite">{copied ? "Copied" : children}</span>
    </FacetButton>
  );
}
