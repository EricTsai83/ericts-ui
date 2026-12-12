"use client";

import { useState } from "react";
import { Textarea } from "@/components/ui/textarea";

export function MixNote() {
  const [note, setNote] = useState("Bring the vocal up in the second chorus.");

  return (
    <div className="grid w-full max-w-sm gap-1.5 text-sm">
      <label htmlFor="mix-note" className="font-medium">
        Note for the mix
      </label>
      <Textarea
        id="mix-note"
        value={note}
        onChange={(event) => setNote(event.target.value)}
        maxLength={140}
        aria-describedby="mix-note-hint"
      />
      <p id="mix-note-hint" className="flex justify-between gap-4 text-xs text-muted-foreground">
        <span>Pinned to 1:12 in Take 7 for Maya and Theo.</span>
        <span className="font-mono tabular-nums">{note.length}/140</span>
      </p>
    </div>
  );
}
