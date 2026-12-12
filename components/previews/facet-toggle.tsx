"use client";

import { Headphones, Metronome, Repeat } from "lucide-react";

import { Toggle } from "@/registry/facet/ui/toggle";

export default function Preview() {
  return (
    // Where the panel is too narrow for the readout and the keys on one
    // line (an index cell's measure), the readout takes the top line, its
    // tempo across from the time, and the keys share the line under it.
    <div className="@container bevel-panel relative w-full max-w-md bg-card p-3 text-sm [--bevel:var(--bevel-sm)] not-dark:[--bevel-panel-face:var(--card)]">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
        <div className="grid gap-0.5 @max-[23rem]:flex @max-[23rem]:w-full @max-[23rem]:items-baseline @max-[23rem]:justify-between">
          <span className="font-mono text-base tabular-nums">01:23.4</span>
          <span className="font-mono text-xs text-muted-foreground tabular-nums">
            92 BPM · 4/4
          </span>
        </div>
        <div
          role="group"
          aria-label="Transport"
          className="ms-auto flex items-center gap-2 @max-[23rem]:grid @max-[23rem]:w-full @max-[23rem]:grid-cols-3"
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
    </div>
  );
}
