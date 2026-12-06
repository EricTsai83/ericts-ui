"use client";

import { toast } from "sonner";

import { FacetButton } from "@/registry/facet/ui/facet-button";
import { FacetToaster } from "@/registry/facet/ui/facet-sonner";

export default function Preview() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <FacetButton
        onClick={() =>
          toast.success("Night drive.flac exported", {
            description: "24.6 MB, sent to the mix.",
            action: { label: "Undo", onClick: () => {} },
          })
        }
      >
        Export
      </FacetButton>
      <FacetButton
        variant="outline"
        onClick={() => toast("Take renamed", { description: "Night drive 2" })}
      >
        Rename
      </FacetButton>
      <FacetButton
        variant="destructive"
        onClick={() =>
          toast.error("Export failed", {
            description: "The disk is full. Free up 2.4 GB and try again.",
          })
        }
      >
        Fail
      </FacetButton>
      <FacetToaster position="bottom-right" />
    </div>
  );
}
