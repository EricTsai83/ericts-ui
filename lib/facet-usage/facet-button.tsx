import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";

export function BounceActions() {
  return (
    <div className="flex w-full max-w-sm flex-wrap items-center gap-2">
      <Button variant="ghost">Discard</Button>
      <Button variant="outline" className="ms-auto">
        Preview
      </Button>
      <Button>
        <Download data-icon="inline-start" />
        Export
      </Button>
    </div>
  );
}
