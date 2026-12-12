import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

export function GridSnap() {
  return (
    <div className="grid w-full max-w-xs gap-1.5 text-sm">
      <span id="snap-label" className="font-medium">
        Snap to grid
      </span>
      <ToggleGroup
        variant="outline"
        spacing={0}
        defaultValue={["1/16"]}
        aria-labelledby="snap-label"
        className="w-full"
      >
        {grids.map((grid) => (
          <ToggleGroupItem key={grid} value={grid} className="flex-1">
            {grid}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
    </div>
  );
}

const grids = ["1/4", "1/8", "1/16", "1/32"];
