"use client";

import { useState } from "react";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

export function GridSnap() {
  const [grid, setGrid] = useState("16");
  const ms = Math.round((60000 / 92) * (4 / Number(grid)));

  return (
    <div className="grid w-full max-w-xs gap-1.5 text-sm">
      <div className="flex justify-between gap-4">
        <span id="snap-label" className="font-medium">
          Snap to grid
        </span>
        <span className="font-mono text-muted-foreground">{ms} ms at 92 BPM</span>
      </div>
      <ToggleGroup
        variant="outline"
        spacing={0}
        value={[grid]}
        onValueChange={(value) => value[0] && setGrid(value[0])}
        aria-labelledby="snap-label"
        className="w-full"
      >
        {["4", "8", "16", "32"].map((value) => (
          <ToggleGroupItem key={value} value={value} className="flex-1">
            1/{value}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
    </div>
  );
}
