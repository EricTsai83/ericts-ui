"use client";

import { useState } from "react";
import { Checkbox } from "@/components/ui/checkbox";

export function StemPicker() {
  const [selected, setSelected] = useState(["Vocals", "Drums"]);
  const total = stems.reduce((sum, s) => sum + (selected.includes(s.label) ? s.size : 0), 0);

  return (
    <div role="group" aria-labelledby="stems" className="grid w-full max-w-xs gap-3 text-sm">
      <div className="flex justify-between gap-4">
        <span id="stems" className="font-medium">
          Stems to export
        </span>
        <span className="font-mono text-muted-foreground tabular-nums">{total.toFixed(1)} MB</span>
      </div>
      {stems.map(({ label, size }) => (
        <label key={label} className="flex items-center gap-2.5">
          <Checkbox
            checked={selected.includes(label)}
            onCheckedChange={(on) =>
              setSelected((s) => (on ? [...s, label] : s.filter((l) => l !== label)))
            }
          />
          <span className="font-medium">{label}</span>
          <span className="ms-auto font-mono text-muted-foreground">{size.toFixed(1)} MB</span>
        </label>
      ))}
    </div>
  );
}

const stems = [
  { label: "Vocals", size: 18.4 },
  { label: "Guitar", size: 21.7 },
  { label: "Bass", size: 12.9 },
  { label: "Drums", size: 34.0 },
];
