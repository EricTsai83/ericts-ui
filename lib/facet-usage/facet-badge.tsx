import { CircleCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export function TakeStatus() {
  return (
    <ul className="grid grid-cols-[1fr_auto_auto] items-center gap-x-5 gap-y-3 text-sm">
      <li className="col-span-3 grid grid-cols-subgrid items-center">
        <span className="font-medium">Take 7</span>
        <span className="font-mono text-muted-foreground tabular-nums">3:42</span>
        <Badge>
          <CircleCheck data-icon="inline-start" />
          Keeper
        </Badge>
      </li>
      <li className="col-span-3 grid grid-cols-subgrid items-center">
        <span className="font-medium">Take 6</span>
        <span className="font-mono text-muted-foreground tabular-nums">3:39</span>
        <Badge variant="secondary">Draft</Badge>
      </li>
      <li className="col-span-3 grid grid-cols-subgrid items-center">
        <span className="font-medium">Take 5</span>
        <span className="font-mono text-muted-foreground tabular-nums">0:48</span>
        <Badge variant="destructive">Clipped</Badge>
      </li>
    </ul>
  );
}
