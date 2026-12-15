"use client";

import { Headphones, Metronome, Repeat } from "lucide-react";

import { Toggle } from "@/registry/facet/ui/toggle";

// Each column holds its key's whole label, so a key never spills out of
// its socket: the columns share the line equally while every key fits, and
// one that needs more takes it from the others. Where even that runs out
// (a 360px phone), the keys drop their icons; on the narrowest (a folded
// phone) they keep only the icon, the label left for screen readers.
const iconClassName = "@min-[13.5rem]:@max-[17rem]:hidden";
const labelClassName = "@max-[13.5rem]:sr-only";

export default function Preview() {
  return (
    // Where the panel is too narrow for the readout and the keys on one
    // line (an index cell's measure), the readout takes the top line, its
    // tempo across from the time, and the keys share the line under it.
    // Widths are what the keys need: icon and label 73/76/99px, label
    // alone 53/56/79px, with 8px between them; the queries measure the panel
    // inside its padding, so icons need 265px and labels alone 205px.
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
          className="ms-auto flex items-center gap-2 @max-[23rem]:grid @max-[23rem]:w-full @max-[23rem]:grid-cols-[repeat(3,minmax(max-content,1fr))]"
        >
          <Toggle variant="outline" defaultPressed>
            <Repeat
              data-icon="inline-start"
              aria-hidden="true"
              className={iconClassName}
            />
            <span className={labelClassName}>Loop</span>
          </Toggle>
          <Toggle variant="outline">
            <Metronome
              data-icon="inline-start"
              aria-hidden="true"
              className={iconClassName}
            />
            <span className={labelClassName}>Click</span>
          </Toggle>
          <Toggle variant="outline">
            <Headphones
              data-icon="inline-start"
              aria-hidden="true"
              className={iconClassName}
            />
            <span className={labelClassName}>Monitor</span>
          </Toggle>
        </div>
      </div>
    </div>
  );
}
