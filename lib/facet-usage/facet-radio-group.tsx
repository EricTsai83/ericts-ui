"use client";

import { useState } from "react";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Separator } from "@/components/ui/separator";

export function FormatChoice() {
  const [value, setValue] = useState("flac");
  const chosen = formats.find((format) => format.value === value) ?? formats[0];

  return (
    <div className="grid w-full max-w-xs gap-3 text-sm">
      <span id="format" className="font-medium">
        Export “Night drive” as
      </span>
      <RadioGroup value={value} onValueChange={(v) => setValue(String(v))} aria-labelledby="format">
        {formats.map((format) => (
          <label key={format.value} className="flex items-center gap-2.5">
            <RadioGroupItem value={format.value} />
            <span className="font-medium">{format.label}</span>
            <span className="text-muted-foreground">{format.detail}</span>
            <span className="ms-auto font-mono text-muted-foreground">{format.size}</span>
          </label>
        ))}
      </RadioGroup>
      <Separator className="mt-1" />
      <p className="flex justify-between gap-4 font-mono">
        <span className="text-muted-foreground">night-drive.{chosen.value}</span>
        {chosen.size}
      </p>
    </div>
  );
}

const formats = [
  { value: "wav", label: "WAV", detail: "Lossless", size: "41.2 MB" },
  { value: "flac", label: "FLAC", detail: "Lossless, compressed", size: "24.6 MB" },
  { value: "mp3", label: "MP3", detail: "320 kbps", size: "8.4 MB" },
  { value: "opus", label: "OPUS", detail: "160 kbps", size: "4.2 MB" },
];
