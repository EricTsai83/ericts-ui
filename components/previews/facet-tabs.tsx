"use client";

import {
  FacetTabs,
  FacetTabsContent,
  FacetTabsList,
  FacetTabsTrigger,
} from "@/registry/facet/ui/facet-tabs";

const ranges = [
  { value: "day", label: "Day", summary: "Twelve takes recorded today." },
  { value: "week", label: "Week", summary: "Forty-one takes this week." },
  { value: "month", label: "Month", summary: "A hundred and six this month." },
];

export default function Preview() {
  return (
    <FacetTabs defaultValue="day" className="items-center">
      <FacetTabsList>
        {ranges.map((range) => (
          <FacetTabsTrigger key={range.value} value={range.value}>
            {range.label}
          </FacetTabsTrigger>
        ))}
      </FacetTabsList>
      {ranges.map((range) => (
        <FacetTabsContent
          key={range.value}
          value={range.value}
          className="text-sm text-muted-foreground"
        >
          {range.summary}
        </FacetTabsContent>
      ))}
    </FacetTabs>
  );
}
