"use client";

import { useId, useState } from "react";

import { LeadPair } from "@/components/facet-specimens/lead-pair";
import { SelectScene } from "@/components/facet-specimens/select";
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
  const [rate, setRate] = useState<string | null>("48");

  return (
    // The same scene as the frozen half, the readout sized at the chosen
    // rate, and the list opening as Select does by default, over the
    // trigger with the chosen row on the value.
    <SelectScene
      labelId={`${id}-label`}
      readout={readout(rate ?? "48")}
      trigger={
        <Select items={rates} value={rate} onValueChange={setRate}>
          <SelectTrigger className="w-52" aria-labelledby={`${id}-label`}>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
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
      }
    />
  );
}

export default function Preview() {
  return (
    <LeadPair
      live={<Scene />}
      action="choose a sample rate"
      open={<SelectScene readout={readout("48")} />}
    />
  );
}
