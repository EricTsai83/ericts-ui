"use client";

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "@/registry/facet/ui/select";

const rates = [
  { value: "44.1", label: "44.1 kHz" },
  { value: "48", label: "48 kHz" },
  { value: "96", label: "96 kHz" },
];

export default function Preview() {
  return (
    <Select items={rates} defaultValue="48">
      <SelectTrigger className="w-44" aria-label="Sample rate">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>Sample rate</SelectLabel>
          {rates.slice(0, 2).map((rate) => (
            <SelectItem key={rate.value} value={rate.value}>
              {rate.label}
            </SelectItem>
          ))}
        </SelectGroup>
        <SelectSeparator />
        <SelectGroup>
          <SelectLabel>High resolution</SelectLabel>
          <SelectItem value={rates[2].value}>{rates[2].label}</SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}
