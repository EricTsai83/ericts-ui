"use client";

import { useId, useState } from "react";

import { ToggleGroup, ToggleGroupItem } from "@/registry/facet/ui/toggle-group";

const tempo = 92;

const grids = [
  { value: "4", label: "1/4" },
  { value: "8", label: "1/8" },
  { value: "16", label: "1/16" },
  { value: "32", label: "1/32" },
];

export default function Preview() {
  const id = useId();
  const [grid, setGrid] = useState("16");

  const milliseconds = Math.round((60000 / tempo) * (4 / Number(grid)));

  return (
    // A row of the same transport panel the Toggle demo stands on, so the
    // two cells of the row read as two fragments of one surface.
    <div className="bevel-panel relative grid w-full max-w-xs gap-1.5 bg-card p-3 text-sm [--bevel:var(--bevel-sm)] not-dark:[--bevel-panel-face:var(--card)]">
      <div className="flex items-baseline justify-between gap-4">
        <span id={`${id}-label`} className="font-medium">
          Snap to grid
        </span>
        <span
          aria-live="polite"
          className="font-mono text-muted-foreground tabular-nums"
        >
          {milliseconds} ms at {tempo} BPM
        </span>
      </div>
      <ToggleGroup
        variant="outline"
        spacing={0}
        value={[grid]}
        onValueChange={(value) => {
          const next = value[0];
          if (next) setGrid(next);
        }}
        aria-labelledby={`${id}-label`}
        className="w-full"
      >
        {grids.map((entry) => (
          <ToggleGroupItem
            key={entry.value}
            value={entry.value}
            className="flex-1"
          >
            {entry.label}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
    </div>
  );
}
