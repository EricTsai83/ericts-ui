"use client";

import { ReplayablePreview } from "@/components/previews/replayable-preview";
import { FacetPlate } from "@/registry/facet/ui/facet-plate";

const plates = [
  { label: "Recorded", value: "4 clips" },
  { label: "Trimmed", value: "12 cuts" },
  { label: "Shared", value: "3 links" },
];

export default function Preview() {
  return (
    <ReplayablePreview>
      {(replayKey) => (
        <div
          key={replayKey}
          className="mx-auto grid w-full max-w-lg grid-cols-1 gap-3 bg-facet-background p-5 sm:grid-cols-3"
        >
          {plates.map((plate, index) => (
            <FacetPlate
              key={plate.label}
              unfold="mount"
              cut="md"
              transition={{ delay: index * 0.07 }}
              className="flex flex-col gap-1 p-4"
            >
              <span className="text-xs text-facet-muted-foreground">
                {plate.label}
              </span>
              <span className="text-lg font-semibold tracking-tight">
                {plate.value}
              </span>
            </FacetPlate>
          ))}
        </div>
      )}
    </ReplayablePreview>
  );
}
