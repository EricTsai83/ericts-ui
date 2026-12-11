"use client";

import { Headphones, Metronome, Repeat } from "lucide-react";

import { Toggle } from "@/registry/facet/ui/toggle";

export default function Preview() {
  return (
    <div className="bevel-panel relative flex w-full max-w-md flex-wrap items-center gap-x-4 gap-y-3 bg-card p-3 text-sm [--bevel:var(--bevel-sm)] not-dark:[--bevel-panel-face:var(--card)]">
      <div className="grid gap-0.5">
        <span className="font-mono text-base tabular-nums">01:23.4</span>
        <span className="font-mono text-xs text-muted-foreground tabular-nums">
          92 BPM · 4/4
        </span>
      </div>
      <div
        role="group"
        aria-label="Transport"
        className="ms-auto flex items-center gap-2"
      >
        <Toggle variant="outline" defaultPressed>
          <Repeat data-icon="inline-start" aria-hidden="true" />
          Loop
        </Toggle>
        <Toggle variant="outline">
          <Metronome data-icon="inline-start" aria-hidden="true" />
          Click
        </Toggle>
        <Toggle variant="outline">
          <Headphones data-icon="inline-start" aria-hidden="true" />
          Monitor
        </Toggle>
      </div>
    </div>
  );
}
