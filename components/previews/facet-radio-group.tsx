"use client";

import {
  FacetRadioGroup,
  FacetRadioGroupItem,
} from "@/registry/facet/ui/facet-radio-group";

const formats = [
  { value: "wav", label: "WAV", detail: "Lossless, largest" },
  { value: "flac", label: "FLAC", detail: "Lossless, compressed" },
  { value: "mp3", label: "MP3", detail: "Lossy, smallest" },
];

export default function Preview() {
  return (
    <FacetRadioGroup
      defaultValue="flac"
      aria-label="Export format"
      className="w-auto gap-3"
    >
      {formats.map((format) => (
        <label key={format.value} className="flex items-center gap-2.5">
          <FacetRadioGroupItem value={format.value} />
          <span className="text-sm font-medium">{format.label}</span>
          <span className="text-sm text-muted-foreground">{format.detail}</span>
        </label>
      ))}
    </FacetRadioGroup>
  );
}
