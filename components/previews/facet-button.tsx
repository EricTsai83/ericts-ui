import { Download } from "lucide-react";

import { Button } from "@/registry/facet/ui/button";

export default function Preview() {
  return (
    <div className="bevel-panel relative grid w-full max-w-sm gap-4 bg-card p-4 text-sm [--bevel:var(--bevel-sm)] not-dark:[--bevel-panel-face:var(--card)]">
      <div className="grid gap-1">
        <p className="font-medium">Bounce “Night drive”</p>
        <p className="font-mono text-muted-foreground tabular-nums">
          WAV · 48&nbsp;kHz · 24-bit · 41.2&nbsp;MB
        </p>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <Button variant="ghost">Discard</Button>
        <Button variant="outline" className="ms-auto">
          Preview
        </Button>
        <Button>
          <Download data-icon="inline-start" aria-hidden="true" />
          Export
        </Button>
      </div>
    </div>
  );
}
