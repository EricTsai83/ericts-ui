"use client";

import { Bookmark, Mic, Repeat } from "lucide-react";

import { Toggle } from "@/registry/facet/ui/toggle";

export default function Preview() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <Toggle variant="outline" defaultPressed aria-label="Loop">
        <Repeat aria-hidden="true" />
      </Toggle>
      <Toggle variant="outline" aria-label="Monitor input">
        <Mic aria-hidden="true" />
      </Toggle>
      <Toggle>
        <Bookmark data-icon="inline-start" aria-hidden="true" />
        Saved
      </Toggle>
      <Toggle variant="outline" disabled>
        Disabled
      </Toggle>
    </div>
  );
}
