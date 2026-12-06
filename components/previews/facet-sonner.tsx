"use client";

import { toast } from "sonner";

import { Button } from "@/registry/facet/ui/button";
import { Toaster } from "@/registry/facet/ui/sonner";

export default function Preview() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <Button
        onClick={() =>
          toast.success("Night drive.flac exported", {
            description: "24.6 MB, sent to the mix.",
            action: { label: "Undo", onClick: () => {} },
          })
        }
      >
        Export
      </Button>
      <Button
        variant="outline"
        onClick={() => toast("Take renamed", { description: "Night drive 2" })}
      >
        Rename
      </Button>
      <Button
        variant="destructive"
        onClick={() =>
          toast.error("Export failed", {
            description: "The disk is full. Free up 2.4 GB and try again.",
          })
        }
      >
        Fail
      </Button>
      <Toaster position="bottom-right" />
    </div>
  );
}
