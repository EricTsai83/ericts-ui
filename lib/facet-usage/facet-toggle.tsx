import { Headphones, Metronome, Repeat } from "lucide-react";
import { Toggle } from "@/components/ui/toggle";

export function TransportToggles() {
  return (
    <div className="flex w-full max-w-md flex-wrap items-center gap-x-4 gap-y-3 text-sm">
      <div className="grid gap-0.5 font-mono tabular-nums">
        <span className="text-base">01:23.4</span>
        <span className="text-xs text-muted-foreground">92 BPM · 4/4</span>
      </div>
      <div role="group" aria-label="Transport" className="ms-auto flex items-center gap-2">
        <Toggle variant="outline" defaultPressed>
          <Repeat data-icon="inline-start" />
          Loop
        </Toggle>
        <Toggle variant="outline">
          <Metronome data-icon="inline-start" />
          Click
        </Toggle>
        <Toggle variant="outline">
          <Headphones data-icon="inline-start" />
          Monitor
        </Toggle>
      </div>
    </div>
  );
}
