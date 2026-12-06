"use client";

import {
  FacetSelect,
  FacetSelectContent,
  FacetSelectGroup,
  FacetSelectItem,
  FacetSelectLabel,
  FacetSelectSeparator,
  FacetSelectTrigger,
  FacetSelectValue,
} from "@/registry/facet/ui/facet-select";

const rates = [
  { value: "44.1", label: "44.1 kHz" },
  { value: "48", label: "48 kHz" },
  { value: "96", label: "96 kHz" },
];

export default function Preview() {
  return (
    <FacetSelect items={rates} defaultValue="48">
      <FacetSelectTrigger className="w-44" aria-label="Sample rate">
        <FacetSelectValue />
      </FacetSelectTrigger>
      <FacetSelectContent>
        <FacetSelectGroup>
          <FacetSelectLabel>Sample rate</FacetSelectLabel>
          {rates.slice(0, 2).map((rate) => (
            <FacetSelectItem key={rate.value} value={rate.value}>
              {rate.label}
            </FacetSelectItem>
          ))}
        </FacetSelectGroup>
        <FacetSelectSeparator />
        <FacetSelectGroup>
          <FacetSelectLabel>High resolution</FacetSelectLabel>
          <FacetSelectItem value={rates[2].value}>
            {rates[2].label}
          </FacetSelectItem>
        </FacetSelectGroup>
      </FacetSelectContent>
    </FacetSelect>
  );
}
