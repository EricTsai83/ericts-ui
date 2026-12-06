import { ArrowRight, Download, Plus, Trash2 } from "lucide-react";

import { Button } from "@/registry/facet/ui/button";

export default function Preview() {
  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Button>
          <Download data-icon="inline-start" aria-hidden="true" />
          Export
        </Button>
        <Button variant="secondary">Settings</Button>
        <Button variant="outline">Share</Button>
        <Button variant="ghost">Cancel</Button>
        <Button variant="destructive">
          <Trash2 data-icon="inline-start" aria-hidden="true" />
          Delete
        </Button>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Button size="xs" variant="outline">
          Extra small
        </Button>
        <Button size="sm" variant="outline">
          Small
        </Button>
        <Button size="lg">
          Continue
          <ArrowRight data-icon="inline-end" aria-hidden="true" />
        </Button>
        <Button size="icon" variant="outline" aria-label="Add">
          <Plus aria-hidden="true" />
        </Button>
        <Button disabled>Disabled</Button>
      </div>
    </div>
  );
}
