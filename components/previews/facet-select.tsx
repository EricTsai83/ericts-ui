"use client";

import { useId, useState } from "react";

import { LeadPair } from "@/components/facet-specimens/lead-pair";
import { OpenSelect } from "@/components/facet-specimens/select";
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

const standardRates = [
  { value: "44.1", label: "44.1\u00a0kHz" },
  { value: "48", label: "48\u00a0kHz" },
];
const highRates = [{ value: "96", label: "96\u00a0kHz" }];
const rates = [...standardRates, ...highRates];

/** Seconds in the 3:42 take the readout sizes. */
const takeSeconds = 222;
/** 24-bit stereo: three bytes a sample, two channels. */
const bytesPerFrame = 6;

/** The take's length, bit depth and size at `rate` kHz. */
function readout(rate: string) {
  const megabytes = (Number(rate) * 1000 * bytesPerFrame * takeSeconds) / 1e6;

  return `3:42 · 24-bit · ${megabytes.toFixed(1)} MB`;
}

function Scene() {
  const id = useId();
  const [rate, setRate] = useState("48");

  return (
    <div className="flex w-full max-w-sm flex-col items-start gap-1.5 text-sm">
      {/* The readout follows the label, on its line, so it reads as the
          field's result and the list opening below the trigger never
          covers it, at any width. */}
      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
        <span id={`${id}-label`} className="font-medium">
          Sample rate
        </span>
        <p
          aria-live="polite"
          className="font-mono text-xs whitespace-nowrap text-muted-foreground tabular-nums"
        >
          {readout(rate)}
        </p>
      </div>
      <Select
        items={rates}
        value={rate}
        onValueChange={(value) => {
          if (value) setRate(value);
        }}
      >
        <SelectTrigger className="w-44" aria-labelledby={`${id}-label`}>
          <SelectValue />
        </SelectTrigger>
        {/* Below the trigger, so the label and the pressed trigger stay
            in view while the list is open. The same groups as the frozen
            list beside it, so the two differ only in being live. */}
        <SelectContent alignItemWithTrigger={false}>
          <SelectGroup>
            <SelectLabel>Sample rate</SelectLabel>
            {standardRates.map((entry) => (
              <SelectItem key={entry.value} value={entry.value}>
                {entry.label}
              </SelectItem>
            ))}
          </SelectGroup>
          <SelectSeparator />
          <SelectGroup>
            <SelectLabel>High resolution</SelectLabel>
            {highRates.map((entry) => (
              <SelectItem key={entry.value} value={entry.value}>
                {entry.label}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
    </div>
  );
}

export default function Preview() {
  return (
    <LeadPair
      live={<Scene />}
      action="choose a sample rate"
      open={<OpenSelect label="Sample rate" readout={readout("48")} />}
      note="alignItemWithTrigger={false}"
    />
  );
}
