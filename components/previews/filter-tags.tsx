"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { FilterTags } from "@/registry/base/ui/filter-tags";

const items = [
  { value: "romance", label: "Romance" },
  { value: "dreamy", label: "Dreamy" },
  { value: "mandopop", label: "Mandopop" },
  { value: "pop", label: "Pop" },
  { value: "relax", label: "Relaxing" },
  { value: "party", label: "Party" },
  { value: "jpop", label: "J-Pop" },
  { value: "rnb", label: "R&B" },
  { value: "indie", label: "Indie" },
  { value: "jazz", label: "Jazz" },
  { value: "focus", label: "Focus" },
  { value: "night", label: "Late night" },
];

export default function Preview() {
  const [showScrollbar, setShowScrollbar] = useState(true);
  const [showArrows, setShowArrows] = useState(false);
  const [value, setValue] = useState<string[]>([]);

  return (
    <div className="flex w-full max-w-2xl min-w-0 flex-col gap-4">
      <div className="flex items-baseline justify-between gap-4 px-1">
        <div className="flex flex-col gap-1">
          <h2 className="text-lg font-medium tracking-tight">
            What do you feel like listening to?
          </h2>
          <p className="text-sm text-muted-foreground">
            Pick a few tags you like. New picks join the end of your selection.
          </p>
        </div>
        <span
          role="status"
          className="shrink-0 text-xs text-muted-foreground tabular-nums"
        >
          {value.length} selected
        </span>
      </div>
      <FilterTags
        items={items}
        showScrollbar={showScrollbar}
        showArrows={showArrows ? "auto" : false}
        value={value}
        onValueChange={setValue}
        aria-label="Music preferences"
        arrows={{
          backwardLabel: "Scroll tags left",
          forwardLabel: "Scroll tags right",
        }}
      />
      <div className="flex flex-wrap items-center justify-between gap-2 px-1">
        <p className="text-xs text-muted-foreground">
          Swipe to browse · Pick several · Tap again to remove
        </p>
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="xs"
            aria-pressed={showScrollbar}
            onClick={() => setShowScrollbar(!showScrollbar)}
          >
            {showScrollbar ? "Hide scrollbar" : "Show scrollbar"}
          </Button>
          <Button
            variant="ghost"
            size="xs"
            aria-pressed={showArrows}
            onClick={() => setShowArrows(!showArrows)}
          >
            {showArrows ? "Hide arrows" : "Show arrows"}
          </Button>
        </div>
      </div>
    </div>
  );
}
