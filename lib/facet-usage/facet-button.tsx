import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";

export function BounceActions() {
  return (
    <div className="grid w-full max-w-sm gap-4 text-sm">
      <div className="grid gap-1">
        <p className="font-medium">Bounce “Night drive”</p>
        <p className="font-mono text-muted-foreground">WAV · 48 kHz · 24-bit · 41.2 MB</p>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <Button variant="ghost">Discard</Button>
        <Button variant="outline" className="ms-auto">
          Preview
        </Button>
        <Button>
          <Download data-icon="inline-start" />
          Export
        </Button>
      </div>
    </div>
  );
}
