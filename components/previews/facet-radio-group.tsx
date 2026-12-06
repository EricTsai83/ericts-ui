"use client";

import { RadioGroup, RadioGroupItem } from "@/registry/facet/ui/radio-group";

const formats = [
  { value: "wav", label: "WAV", detail: "Lossless, largest" },
  { value: "flac", label: "FLAC", detail: "Lossless, compressed" },
  { value: "mp3", label: "MP3", detail: "Lossy, smallest" },
];

export default function Preview() {
  return (
    <RadioGroup
      defaultValue="flac"
      aria-label="Export format"
      className="w-auto gap-3"
    >
      {formats.map((format) => (
        <label key={format.value} className="flex items-center gap-2.5">
          <RadioGroupItem value={format.value} />
          <span className="text-sm font-medium">{format.label}</span>
          <span className="text-sm text-muted-foreground">{format.detail}</span>
        </label>
      ))}
    </RadioGroup>
  );
}
