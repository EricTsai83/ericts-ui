"use client";

import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/registry/facet/ui/tabs";

const takes = [
  { name: "Take 7", length: "3:42" },
  { name: "Take 6", length: "3:39" },
  { name: "Take 5", length: "0:48" },
];

const mix = [
  ["Loudness", "-14\u00a0LUFS"],
  ["Peak", "-1.0 dBTP"],
  ["Bounced", "2h ago"],
];

export default function Preview() {
  return (
    <Tabs defaultValue="takes" className="w-full max-w-xs gap-3">
      <TabsList aria-label="Night drive" className="w-full">
        <TabsTrigger value="takes">Takes</TabsTrigger>
        <TabsTrigger value="mix">Mix</TabsTrigger>
        <TabsTrigger value="notes">Notes</TabsTrigger>
      </TabsList>
      <div className="h-24">
        <TabsContent value="takes">
          <ul className="grid gap-2">
            {takes.map((take) => (
              <li key={take.name} className="flex justify-between gap-4">
                <span className="font-medium">{take.name}</span>
                <span className="font-mono text-muted-foreground tabular-nums">
                  {take.length}
                </span>
              </li>
            ))}
          </ul>
        </TabsContent>
        <TabsContent value="mix">
          <dl className="grid gap-2">
            {mix.map(([term, value]) => (
              <div key={term} className="flex justify-between gap-4">
                <dt className="text-muted-foreground">{term}</dt>
                <dd className="font-mono tabular-nums">{value}</dd>
              </div>
            ))}
          </dl>
        </TabsContent>
        <TabsContent value="notes" className="text-muted-foreground">
          Bring the vocal up in the second chorus and leave the room mics dry. —
          Maya
        </TabsContent>
      </div>
    </Tabs>
  );
}
