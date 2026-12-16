"use client";

import { useSyncExternalStore } from "react";
import { Download } from "lucide-react";
import { createPortal } from "react-dom";
import { toast } from "sonner";

import { facetPanel } from "@/lib/facet-panel";
import { cn } from "@/lib/utils";
import { Button } from "@/registry/facet/ui/button";
import { Toaster } from "@/registry/facet/ui/sonner";

const subscribeToHydration = () => () => {};
const getHydratedSnapshot = () => true;
const getServerSnapshot = () => false;

/*
 * The Toaster is portalled to <body>, as an app mounts it at its root. Left
 * in the demo, it would sit inside the panel's stacking context (`bevel-panel`
 * isolates), so its z-index would only rank it within the panel and anything
 * painted after the panel on the page would cover the toasts. <body> carries
 * the Facet scope (`FacetBodyScope`), so the toasts keep the theme there.
 */
export default function Preview() {
  const hydrated = useSyncExternalStore(
    subscribeToHydration,
    getHydratedSnapshot,
    getServerSnapshot,
  );

  return (
    <div
      className={cn(facetPanel, "flex w-full max-w-sm items-center gap-4 p-4")}
    >
      <div className="grid min-w-0 gap-1">
        <p className="font-medium">Night drive.flac</p>
        <p className="font-mono text-muted-foreground tabular-nums">
          Mix 3 · 24.6&nbsp;MB
        </p>
      </div>
      <Button
        className="ms-auto"
        onClick={() =>
          toast.success("Night drive.flac exported", {
            description: "24.6 MB, sent to the mix.",
            action: { label: "Undo", onClick: () => {} },
          })
        }
      >
        <Download data-icon="inline-start" aria-hidden="true" />
        Export
      </Button>
      {hydrated
        ? createPortal(<Toaster position="bottom-right" />, document.body)
        : null}
    </div>
  );
}
