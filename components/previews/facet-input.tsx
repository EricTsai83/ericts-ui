"use client";

import { useId, useState } from "react";

import { Input } from "@/registry/facet/ui/input";

function slug(value: string) {
  return value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export default function Preview() {
  const id = useId();
  const [name, setName] = useState("Night drive");
  const [take, setTake] = useState("7");
  const file = slug(name);
  const takeNumber = String(
    Math.max(1, Math.trunc(Number(take)) || 1),
  ).padStart(2, "0");
  const invalid = file === "";

  return (
    <div className="grid w-full max-w-sm gap-x-3 gap-y-1.5 text-sm sm:grid-cols-[minmax(0,1fr)_7rem]">
      <label htmlFor={`${id}-name`} className="font-medium">
        Take name
      </label>
      <Input
        id={`${id}-name`}
        value={name}
        onChange={(event) => setName(event.target.value)}
        aria-invalid={invalid || undefined}
        aria-describedby={`${id}-hint`}
        className="sm:col-start-1 sm:row-start-2"
      />
      <label
        htmlFor={`${id}-take`}
        className="font-medium max-sm:mt-2 sm:col-start-2 sm:row-start-1"
      >
        Take
      </label>
      <Input
        id={`${id}-take`}
        type="number"
        min={1}
        value={take}
        onChange={(event) => setTake(event.target.value)}
        className="font-mono tabular-nums sm:col-start-2 sm:row-start-2"
      />
      <p
        id={`${id}-hint`}
        className={
          invalid
            ? "text-xs text-destructive sm:col-span-2"
            : "font-mono text-xs text-muted-foreground tabular-nums sm:col-span-2"
        }
      >
        {invalid
          ? "Name the take to save it."
          : `${file}-take-${takeNumber}.wav`}
      </p>
      <label
        htmlFor={`${id}-folder`}
        className="mt-3 font-medium sm:col-span-2"
      >
        Folder
      </label>
      <Input
        id={`${id}-folder`}
        defaultValue="Bounces / Night drive"
        aria-describedby={`${id}-folder-hint`}
        className="sm:col-span-2"
      />
      <p
        id={`${id}-folder-hint`}
        className="text-xs text-muted-foreground sm:col-span-2"
      >
        Saved beside the session file.
      </p>
    </div>
  );
}
