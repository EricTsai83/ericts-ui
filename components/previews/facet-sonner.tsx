"use client";

import { Download } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/registry/facet/ui/button";
import { Toaster } from "@/registry/facet/ui/sonner";

export default function Preview() {
  return (
    <div className="bevel-panel relative flex w-full max-w-sm items-center gap-4 bg-card p-4 text-sm [--bevel:var(--bevel-sm)] not-dark:[--bevel-panel-face:var(--card)]">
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
            description: "24.6\u00a0MB, sent to the mix.",
            action: { label: "Undo", onClick: () => {} },
          })
        }
      >
        <Download data-icon="inline-start" aria-hidden="true" />
        Export
      </Button>
      <Toaster position="bottom-right" />
    </div>
  );
}
