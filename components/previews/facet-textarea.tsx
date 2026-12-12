"use client";

import { useId, useState } from "react";

import { Textarea } from "@/registry/facet/ui/textarea";

const limit = 140;

export default function Preview() {
  const id = useId();
  const [note, setNote] = useState("Bring the vocal up in the second chorus.");

  return (
    // A note on the mixer panel the Switch channel strip is cut from, on the
    // same card, so the row reads as two fragments of one surface.
    <div className="bevel-panel relative grid w-full max-w-sm gap-1.5 bg-card p-4 text-sm [--bevel:var(--bevel-sm)] not-dark:[--bevel-panel-face:var(--card)]">
      <label htmlFor={`${id}-note`} className="font-medium">
        Note for the mix
      </label>
      <Textarea
        id={`${id}-note`}
        value={note}
        maxLength={limit}
        onChange={(event) => setNote(event.target.value)}
        aria-describedby={`${id}-hint`}
      />
      <p
        id={`${id}-hint`}
        className="flex justify-between gap-4 text-xs text-muted-foreground"
      >
        <span>Pinned to 1:12 in Take 7 for Maya and Theo.</span>
        <span className="font-mono tabular-nums">
          {note.length}/{limit}
        </span>
      </p>
    </div>
  );
}
