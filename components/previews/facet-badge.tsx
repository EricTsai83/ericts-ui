import { CircleCheck } from "lucide-react";

import { Badge } from "@/registry/facet/ui/badge";

export default function Preview() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <Badge>
        <CircleCheck data-icon="inline-start" aria-hidden="true" />
        Live
      </Badge>
      <Badge variant="secondary">Draft</Badge>
      <Badge variant="outline">v2.1</Badge>
      <Badge variant="destructive">Failed</Badge>
    </div>
  );
}
