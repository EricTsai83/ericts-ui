"use client";

import { useId } from "react";

import { RadioGroup, RadioGroupItem } from "@/registry/facet/ui/radio-group";

const formats = [
  { value: "wav", label: "WAV", detail: "Lossless", size: "41.2\u00a0MB" },
  {
    value: "flac",
    label: "FLAC",
    detail: "Lossless, compressed",
    size: "24.6\u00a0MB",
  },
  { value: "mp3", label: "MP3", detail: "320\u00a0kbps", size: "8.4\u00a0MB" },
  {
    value: "opus",
    label: "OPUS",
    detail: "160\u00a0kbps",
    size: "4.2\u00a0MB",
  },
];

export default function Preview() {
  const id = useId();

  return (
    <div className="grid w-full max-w-xs gap-3 text-sm">
      <span id={`${id}-label`} className="font-medium">
        Export “Night drive” as
      </span>
      <RadioGroup
        defaultValue="flac"
        aria-labelledby={`${id}-label`}
        className="gap-3"
      >
        {formats.map((format) => (
          <label key={format.value} className="flex items-center gap-2.5">
            <RadioGroupItem value={format.value} />
            <span className="font-medium">{format.label}</span>
            <span className="text-muted-foreground">{format.detail}</span>
            <span className="ms-auto font-mono text-muted-foreground tabular-nums">
              {format.size}
            </span>
          </label>
        ))}
      </RadioGroup>
    </div>
  );
}
