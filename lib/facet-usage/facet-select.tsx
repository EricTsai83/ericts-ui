"use client";

import { useState } from "react";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export function SampleRate() {
  const [rate, setRate] = useState<string | null>("48");
  const mb = ((Number(rate) * 6 * 222) / 1000).toFixed(1);

  return (
    <div className="flex flex-col items-start gap-1.5 text-sm">
      <span id="rate" className="font-medium">
        Sample rate
      </span>
      <span className="font-mono text-xs text-muted-foreground">3:42 · 24-bit · {mb} MB</span>
      <Select value={rate} onValueChange={setRate}>
        <SelectTrigger className="w-52" aria-labelledby="rate">
          <SelectValue>{(value: string) => `${value} kHz`}</SelectValue>
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="44.1">44.1 kHz</SelectItem>
          <SelectItem value="48">48 kHz</SelectItem>
          <SelectSeparator />
          <SelectGroup>
            <SelectLabel>High resolution</SelectLabel>
            <SelectItem value="96">96 kHz</SelectItem>
          </SelectGroup>
        </SelectContent>
      </Select>
    </div>
  );
}
