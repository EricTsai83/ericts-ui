"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/registry/facet/ui/card";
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

/**
 * The session's card: its tabs' sunk track sits flush under the header, in
 * by the card's 16px content padding, so its ends line up with the title
 * and with the right-hand column of durations, and the chosen tab's rows
 * sit on the card face under it. The face holds the three takes' height whichever tab is
 * chosen, so the card never jumps.
 */
export default function Preview() {
  return (
    <Card className="w-full max-w-xs gap-3">
      <CardHeader>
        <CardTitle>Night drive</CardTitle>
        <CardDescription>Session · 3 takes</CardDescription>
      </CardHeader>
      <Tabs defaultValue="takes" className="gap-3">
        <TabsList aria-label="Night drive" className="mx-4 w-auto">
          <TabsTrigger value="takes">Takes</TabsTrigger>
          <TabsTrigger value="mix">Mix</TabsTrigger>
          <TabsTrigger value="notes">Notes</TabsTrigger>
        </TabsList>
        <CardContent className="h-19">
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
            Bring the vocal up in the second chorus and leave the room mics dry.
            — Maya
          </TabsContent>
        </CardContent>
      </Tabs>
    </Card>
  );
}
