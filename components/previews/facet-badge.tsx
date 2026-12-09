import { CircleCheck } from "lucide-react";

import { Badge } from "@/registry/facet/ui/badge";

const takes = [
  { name: "Take 7", length: "3:42", status: "keeper" },
  { name: "Take 6", length: "3:39", status: "draft" },
  { name: "Take 5", length: "0:48", status: "clipped" },
] as const;

export default function Preview() {
  return (
    <ul className="grid w-full max-w-64 gap-3 text-sm">
      {takes.map((take) => (
        <li key={take.name} className="flex items-center gap-3">
          <span className="font-medium">{take.name}</span>
          <span className="font-mono text-muted-foreground tabular-nums">
            {take.length}
          </span>
          <span className="ms-auto">
            {take.status === "keeper" ? (
              <Badge>
                <CircleCheck data-icon="inline-start" aria-hidden="true" />
                Keeper
              </Badge>
            ) : take.status === "draft" ? (
              <Badge variant="secondary">Draft</Badge>
            ) : (
              <Badge variant="destructive">Clipped</Badge>
            )}
          </span>
        </li>
      ))}
    </ul>
  );
}
