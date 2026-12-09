"use client";

import { useId, useState } from "react";

import { Checkbox } from "@/registry/facet/ui/checkbox";

const stems = [
  { id: "vocals", label: "Vocals", size: 18.4 },
  { id: "guitar", label: "Guitar", size: 21.7 },
  { id: "bass", label: "Bass", size: 12.9 },
  { id: "drums", label: "Drums", size: 34.0 },
] as const;

type Stem = (typeof stems)[number]["id"];

export default function Preview() {
  const id = useId();
  const [selected, setSelected] = useState<ReadonlySet<Stem>>(
    () => new Set<Stem>(["vocals", "drums"]),
  );

  const total = stems
    .filter((stem) => selected.has(stem.id))
    .reduce((sum, stem) => sum + stem.size, 0);

  function toggle(stem: Stem, checked: boolean) {
    setSelected((current) => {
      const next = new Set(current);
      if (checked) next.add(stem);
      else next.delete(stem);
      return next;
    });
  }

  return (
    <div
      role="group"
      aria-labelledby={`${id}-title`}
      className="grid w-full max-w-xs gap-3 text-sm"
    >
      <div className="flex items-baseline justify-between gap-4">
        <span id={`${id}-title`} className="font-medium">
          Stems to export
        </span>
        <span className="font-mono text-muted-foreground tabular-nums">
          {total.toFixed(1)} MB
        </span>
      </div>
      {stems.map((stem) => (
        <label key={stem.id} className="flex items-center gap-2.5">
          <Checkbox
            checked={selected.has(stem.id)}
            onCheckedChange={(checked) => toggle(stem.id, checked)}
          />
          <span className="font-medium">{stem.label}</span>
          <span className="ms-auto font-mono text-muted-foreground tabular-nums">
            {stem.size.toFixed(1)} MB
          </span>
        </label>
      ))}
    </div>
  );
}
