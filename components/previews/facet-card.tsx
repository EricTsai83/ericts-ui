"use client";

import { Badge } from "@/registry/facet/ui/badge";
import { Button } from "@/registry/facet/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/registry/facet/ui/card";

const details = [
  ["Tempo", "92 BPM"],
  ["Key", "F minor"],
  ["Rate", "48\u00a0kHz"],
];

export default function Preview() {
  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>Night drive</CardTitle>
        <CardDescription>12 takes · edited 2 hours ago</CardDescription>
        <CardAction>
          <Badge variant="secondary">Mixing</Badge>
        </CardAction>
      </CardHeader>
      <CardContent>
        <dl className="grid grid-cols-3 gap-2">
          {details.map(([term, value]) => (
            <div key={term} className="grid gap-0.5">
              <dt className="text-xs text-muted-foreground">{term}</dt>
              <dd className="font-mono tabular-nums">{value}</dd>
            </div>
          ))}
        </dl>
      </CardContent>
      <CardFooter className="justify-between gap-4">
        <p className="font-mono text-xs text-muted-foreground">
          Last bounce · 2h ago
        </p>
        <Button size="sm">Open session</Button>
      </CardFooter>
    </Card>
  );
}
