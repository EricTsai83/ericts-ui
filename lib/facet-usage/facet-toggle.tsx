import { Headphones, Metronome, Repeat } from "lucide-react";
import { Toggle } from "@/components/ui/toggle";

export function TransportToggles() {
  return (
    <div role="group" aria-label="Transport" className="flex items-center gap-2">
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
  );
}
