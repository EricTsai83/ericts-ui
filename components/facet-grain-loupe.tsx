import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

/**
 * A real secondary key, the light drawing's own: 96 units square on 14-unit
 * facets. `className` sets its grain.
 */
const keyClassName =
  "bevel relative size-[calc(var(--u)*96)] bg-secondary [--bevel-face:var(--secondary)] [--bevel:calc(var(--u)*14)]";

/**
 * The grain, seen: a key at the size the light drawing shows it, and its top
 * left corner under a loupe at four times. The loupe holds
 * the key itself scaled up, not a picture of it, so its grain is the theme's
 * own at the theme's own strength, only larger; nothing is turned up to make
 * it show. A line down the loupe's middle parts it: on the left the key as
 * it is, molded; on the right the same key with its grain taken off,
 * painted, so the difference is read side by side rather than remembered.
 *
 * Like the light drawing, it has no box of its own: it lies on the bare page,
 * the loupe's frame its only edge. It is laid out in the light drawing's
 * units (`--u`) on a block as wide as its, 288, with the same padding, so
 * the two stand the same width one over the other and their words start on
 * one line: the key at x 0 to 96, the loupe at 128 to
 * 288, 160 square, showing the key's first 40.
 */
export function FacetGrainLoupe({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "relative flex justify-center px-4 py-8 sm:py-10 md:px-6 xl:px-10",
        className,
      )}
    >
      <div className="relative flex w-[calc(var(--u)*288)] shrink-0 items-start justify-between [--u:1px] sm:[--u:1.5px] md:[--u:1px] xl:[--u:1.5px]">
        <figure className="flex flex-col items-start gap-3 pt-[calc(var(--u)*32)]">
          <div className={keyClassName}>
            {/* The corner the loupe shows. */}
            <span className="absolute top-0 left-0 z-10 size-[calc(var(--u)*40)] outline outline-offset-0 outline-muted-foreground/70 outline-dashed not-dark:outline-foreground/60" />
          </div>
          <LoupeLabel>key</LoupeLabel>
        </figure>
        <figure className="flex flex-col gap-3">
          <div className="relative size-[calc(var(--u)*160)] overflow-clip border border-muted-foreground/50 not-dark:border-foreground/40">
            <Magnified />
            <Magnified className="[--bevel-grain:0] [clip-path:inset(0_0_0_50%)]" />
            <span className="absolute inset-y-0 left-1/2 w-px bg-muted-foreground/70 not-dark:bg-foreground/60" />
            <span className="absolute top-2 right-2 font-mono text-[0.6875rem] leading-none tracking-[0.12em] text-muted-foreground not-dark:text-foreground">
              ×4
            </span>
          </div>
          <div className="grid grid-cols-2">
            <LoupeLabel>molded</LoupeLabel>
            <LoupeLabel className="ps-2">painted</LoupeLabel>
          </div>
        </figure>
      </div>
    </div>
  );
}

/** The key itself at four times, from its top left corner. */
function Magnified({ className }: { className?: string }) {
  return (
    <div className={cn("absolute inset-0", className)}>
      <div className={cn(keyClassName, "origin-top-left scale-400")} />
    </div>
  );
}

/** A part's name, set as the light drawing sets its labels. */
function LoupeLabel({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <span
      className={cn(
        "font-mono text-[0.6875rem] leading-none tracking-[0.12em] text-muted-foreground uppercase not-dark:text-foreground",
        className,
      )}
    >
      {children}
    </span>
  );
}
