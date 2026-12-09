import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { motionNav } from "@/lib/navigation";
import {
  getRegistryKindGroupLabel,
  getRegistryKindSegment,
  type RegistryKind,
} from "@/lib/registry-kind";
import { cn } from "@/lib/utils";
import {
  homeIndexPaddingClassName,
  HomeRegistryGroup,
  type HomeRegistryIndexGroup,
} from "@/components/home-registry-group";
import { RegistryKindIcon } from "@/components/registry-kind-icon";

export type {
  HomeRegistryIndexGroup,
  HomeRegistryIndexItem,
} from "@/components/home-registry-group";

export type HomeRegistryIndexPart = {
  kind: RegistryKind;
  groups: HomeRegistryIndexGroup[];
};

/**
 * The full registry as a typeset index: every item, grouped by what it does.
 *
 * Deliberately a server component with no live previews. The homepage used to
 * mount eight client vignettes plus a playback engine to show motion, which put
 * `motion/react` and every featured component in the landing bundle. Here the
 * only motion is CSS on hover, so the page costs nothing at rest and the groups'
 * uneven sizes carry the visual rhythm that a uniform grid of tiles could not.
 *
 * All three parts are full-width peers running the same column flow. Hooks and
 * Blocks used to sit side by side in a two-column row, which set their heights
 * against each other for no reason: Hooks stacked three categories into a narrow
 * column while Blocks ran out after one, so the row was as tall as the longer
 * part and half of it was empty. Flowing every part through the same columns
 * costs nothing in height and drops that ragged seam.
 *
 * The only rule on the page sits under a category heading. Headings above that
 * level are separated by space alone — the type sizes already rank them, and
 * stacking a rule under each one turned a reading order into a stack of tables.
 *
 * No entrance animation, deliberately. Fading every group in from 4px below read
 * as the layout still settling rather than as an entrance: the offset was too
 * small and the 500ms too slow to register as intent, every group moved in
 * unison against a sticky hero column that never moves, and `animate-in` leaves
 * `animation-fill-mode: none`, so a first paint that beat the animation's first
 * frame snapped the block down before easing it back.
 */
export function HomeRegistryIndex({
  parts,
  className,
}: {
  parts: HomeRegistryIndexPart[];
  className?: string;
}) {
  if (parts.length === 0) {
    return null;
  }

  return (
    <section
      aria-labelledby="registry-index-title"
      className={cn(
        "relative min-w-0 text-foreground",
        homeIndexPaddingClassName,
        className,
      )}
    >
      {/*
       * The eyebrow names what this page *is* and the title names the line it
       * indexes, the way the Styles page opens on the style's name. Mirrors
       * the hero column's "Built on" eyebrow, so both columns open the same
       * way.
       */}
      <header className="flex flex-col gap-2.5">
        <p className="font-mono text-[11px] font-medium tracking-[0.08em] text-muted-foreground uppercase">
          Index
        </p>
        <h2
          id="registry-index-title"
          className="text-3xl font-semibold tracking-[-0.035em] text-balance sm:text-4xl"
        >
          {motionNav.label}
        </h2>
        <p className="max-w-md text-sm leading-6 text-muted-foreground">
          {motionNav.description}
        </p>
      </header>

      <div className="mt-12 flex flex-col gap-16">
        {parts.map((part) => (
          <RegistryPart key={part.kind} part={part} />
        ))}
      </div>
    </section>
  );
}

function RegistryPart({ part }: { part: HomeRegistryIndexPart }) {
  return (
    <section aria-labelledby={`registry-part-${part.kind}`}>
      {/*
       * `inline-flex`, so the link is only as wide as its own text. Stretching
       * it across the row would put most of the hit area over empty surface,
       * and the arrow would land at the far right, unattached to the title it
       * points at. The arrow keeps its slot in flow at rest and only fades in,
       * so revealing it cannot reflow the row.
       */}
      <Link
        href={`/${getRegistryKindSegment(part.kind)}`}
        className="group mb-7 inline-flex min-w-0 items-center gap-3 rounded-sm text-foreground transition-colors duration-150 hover:text-foreground/65 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-registry-surface focus-visible:outline-none"
      >
        <RegistryKindIcon
          kind={part.kind}
          className="size-5 text-muted-foreground transition-colors duration-150 group-hover:text-foreground/65"
        />
        <h3
          id={`registry-part-${part.kind}`}
          className="min-w-0 text-2xl font-semibold tracking-[-0.025em] text-balance sm:text-3xl"
        >
          {getRegistryKindGroupLabel(part.kind)}
        </h3>
        <ArrowRight
          aria-hidden="true"
          className="size-4 shrink-0 opacity-0 transition-opacity duration-150 group-hover:opacity-100"
        />
      </Link>

      {/*
       * `column-width`, not a breakpoint ladder. The column count has to follow
       * the *panel*, and the panel is 60% of the viewport minus padding that
       * itself changes at three breakpoints — so `sm:columns-2 xl:columns-3` was
       * guessing at a width it never actually measured, and the guess put three
       * columns at 12.3rem each near the `xl` threshold, narrower than the
       * longest title. At 15rem the browser fits as many columns as clear the
       * longest item ("Expandable Segmented Tabs", 14.4rem with its arrow) and
       * drops to fewer rather than truncating.
       */}
      <div className="columns-[15rem] gap-x-10">
        {part.groups.map((group, groupIndex) => (
          <HomeRegistryGroup
            key={group.label}
            group={group}
            groupIndex={groupIndex}
            idPrefix={`registry-${part.kind}`}
          />
        ))}
      </div>
    </section>
  );
}
