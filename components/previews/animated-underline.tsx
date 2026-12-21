"use client";

import { useState } from "react";
import { Pin } from "lucide-react";

import { AnimatedUnderline } from "@/registry/base/ui/animated-underline";

const examples = [
  {
    title: "Thoughts",
    variant: "fade",
    color: "[--ink:var(--color-violet-700)] dark:[--ink:#d3baff]",
  },
  {
    title: "Engineering",
    variant: "solid",
    color: "[--ink:var(--color-blue-700)] dark:[--ink:#a3ceff]",
  },
  {
    title: "Photography",
    variant: "center",
    color: "[--ink:var(--color-teal-700)] dark:[--ink:var(--color-teal-300)]",
  },
  {
    title: "Field notes",
    variant: "sweep",
    color: "[--ink:var(--color-rose-700)] dark:[--ink:var(--color-rose-300)]",
  },
] as const;

export default function Preview() {
  const [pinned, setPinned] = useState<string | null>(null);

  return (
    <div className="w-full max-w-sm pt-6 sm:pt-0">
      <div className="divide-y">
        {examples.map(({ title, variant, color }) => {
          const selected = pinned === variant;
          return (
            <button
              key={variant}
              type="button"
              aria-pressed={selected}
              onClick={() => setPinned(selected ? null : variant)}
              className="group/row flex w-full cursor-pointer items-center justify-between gap-4 py-4 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
            >
              <AnimatedUnderline
                variant={variant}
                active={selected || undefined}
                className={`text-2xl font-medium tracking-tight transition-colors group-hover/row:text-(--ink) group-focus-visible/row:text-(--ink) group-aria-pressed/row:text-(--ink) motion-reduce:transition-none sm:text-3xl ${color}`}
              >
                {title}
              </AnimatedUnderline>
              <span className="flex items-center gap-2 font-mono text-xs text-muted-foreground">
                {selected && <Pin className="size-3" aria-hidden />}
                {variant}
              </span>
            </button>
          );
        })}
      </div>
      <p className="mt-5 text-center text-xs text-muted-foreground">
        <span className="hidden any-pointer-fine:inline">
          Hover to preview.{" "}
        </span>
        Select a row to pin its underline.
      </p>
    </div>
  );
}
