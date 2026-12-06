"use client";

import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/registry/facet/ui/tabs";

const ranges = [
  { value: "day", label: "Day", summary: "Twelve takes recorded today." },
  { value: "week", label: "Week", summary: "Forty-one takes this week." },
  { value: "month", label: "Month", summary: "A hundred and six this month." },
];

export default function Preview() {
  return (
    <div className="flex flex-col items-center gap-6">
      <Tabs defaultValue="day" className="items-center">
        <TabsList aria-label="Range">
          {ranges.map((range) => (
            <TabsTrigger key={range.value} value={range.value}>
              {range.label}
            </TabsTrigger>
          ))}
        </TabsList>
        {ranges.map((range) => (
          <TabsContent
            key={range.value}
            value={range.value}
            className="text-sm text-muted-foreground"
          >
            {range.summary}
          </TabsContent>
        ))}
      </Tabs>
      <Tabs defaultValue="mix">
        <TabsList variant="line" aria-label="Session view">
          <TabsTrigger value="mix">Mix</TabsTrigger>
          <TabsTrigger value="edit">Edit</TabsTrigger>
          <TabsTrigger value="notes">Notes</TabsTrigger>
        </TabsList>
      </Tabs>
    </div>
  );
}
