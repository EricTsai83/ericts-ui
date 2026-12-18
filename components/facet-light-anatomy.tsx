import type { CSSProperties, ReactNode } from "react";

import { facetStageGridLines } from "@/lib/registry-style-surfaces";
import { cn } from "@/lib/utils";
import styles from "@/components/facet-light-anatomy.module.css";

type Shaft = {
  /** Degrees off straight down; positive leans to the left. */
  at: number;
  /** How far it spreads either side, in degrees. */
  spread: number;
  strength: number;
};

/**
 * The light as shafts rather than one even beam: a broad wash, and a few
 * swells of uneven width and strength over it. Each is wide enough to run
 * into the next, so the light is felt as uneven rather than counted as
 * streaks; the softness is in the shafts themselves, not a blur filter, which
 * the drift would have the browser redo every frame. The second set is laid
 * over the first and drifts, so the light is never quite still.
 */
const shafts: Shaft[] = [
  { at: 0, spread: 12, strength: 0.5 },
  { at: -13, spread: 4, strength: 0.11 },
  { at: -7.2, spread: 4.6, strength: 0.28 },
  { at: 0.6, spread: 5.2, strength: 0.48 },
  { at: 7, spread: 4.2, strength: 0.25 },
  { at: 13.4, spread: 4.2, strength: 0.11 },
];
const driftingShafts: Shaft[] = [
  { at: -10.2, spread: 4, strength: 0.14 },
  { at: -3.6, spread: 3.8, strength: 0.18 },
  { at: 4, spread: 3.8, strength: 0.2 },
  { at: 10.2, spread: 4.2, strength: 0.14 },
];

/**
 * A mask for a set of shafts: a conic gradient turning about a point well
 * above the drawing, so every shaft falls from one place and widens on its
 * way down. Each is a bell curve, sampled every half degree.
 */
function shaftMask(set: readonly Shaft[]) {
  const reach = 24;
  const stops: string[] = [];

  for (let angle = -reach; angle <= reach; angle += 0.5) {
    const light = set.reduce(
      (sum, { at, spread, strength }) =>
        sum + strength * Math.exp(-(((angle - at) / spread) ** 2)),
      0,
    );
    // The far edges reach nothing, however wide a shaft is.
    const edge = Math.min(1, (reach - Math.abs(angle)) / 8);
    stops.push(
      `rgb(0 0 0 / ${Math.min(1, light * edge).toFixed(3)}) ${angle + reach}deg`,
    );
  }

  return `conic-gradient(from ${180 - reach}deg at 50% calc(var(--u) * -230), ${stops.join(", ")}, transparent 0deg)`;
}

const shaftStyle: CSSProperties = { maskImage: shaftMask(shafts) };
const driftingShaftStyle: CSSProperties = {
  maskImage: shaftMask(driftingShafts),
};

/**
 * Where the light lands, as a mask over the stage's grid: a soft wash with no
 * shape to it, full where the light is strongest above the key and thinning
 * on eased stops to nothing, with a fainter pool where it settles on the
 * floor round the key's foot. Noise pushes the outline in and out so it
 * never closes as an ellipse. It is drawn on the `.lit` layer's box, 368 by
 * about 240 units with the key's foot near y 193, and stretched to it, so it
 * is rasterised once and never moves.
 */
const litMask = `url("data:image/svg+xml,${encodeURIComponent(
  [
    "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 368 240' preserveAspectRatio='none'>",
    "<radialGradient id='w'>",
    "<stop offset='0'/><stop offset='0.3' stop-opacity='0.94'/><stop offset='0.5' stop-opacity='0.74'/><stop offset='0.68' stop-opacity='0.46'/><stop offset='0.84' stop-opacity='0.18'/><stop offset='1' stop-opacity='0'/>",
    "</radialGradient>",
    "<filter id='e' filterUnits='userSpaceOnUse' x='0' y='0' width='368' height='240'>",
    "<feTurbulence type='fractalNoise' baseFrequency='0.012' numOctaves='3' seed='4'/>",
    "<feDisplacementMap in='SourceGraphic' scale='40' xChannelSelector='R' yChannelSelector='G'/>",
    "<feGaussianBlur stdDeviation='6'/>",
    "</filter>",
    "<g filter='url(#e)' fill='url(#w)'>",
    "<ellipse cx='184' cy='112' rx='166' ry='110'/>",
    "<ellipse cx='184' cy='188' rx='150' ry='36' opacity='0.7'/>",
    "</g></svg>",
  ].join(""),
)}")`;
const litStyle: CSSProperties = { maskImage: litMask };

/**
 * The light and the key it falls on, on the stage every Facet demo is shown
 * on: shafts of light coming down from above it, and a key with each part
 * labelled on a leader line. The key is a real secondary one at a display
 * width, so the steps it shows from the lit top through the sides to the
 * shaded foot are the ones every key keeps.
 *
 * A light shows by being brighter than what is behind it. The page around
 * the stage is left as it is, unlit, so what the light reaches stands out
 * from it in both modes.
 *
 * The stage has no edge of its own: its grid shows only where the light
 * falls on it, in a soft wash around the key, and the
 * page stays bare around that. The light is what makes the stage.
 *
 * It is laid out in units of `--u`, 1.5px where it has the room and 1px on a
 * phone and beside its words from md to xl, on a block 288 wide: the key
 * fills x 96 to 192, y 60 to 156, its facets 14 wide. The light is drawn
 * behind the key and reaches past its foot, where the key's own shadow cuts
 * it. `--hang` is the stage's top padding, which the light crosses to come
 * from beyond the stage rather than from a point inside it.
 */
export function FacetLightAnatomy({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        styles.stage,
        "relative flex justify-center overflow-clip px-4 pt-(--hang) pb-7 [--hang:2.5rem] sm:pb-10 sm:[--hang:3.5rem] md:px-6 xl:px-10",
        className,
      )}
    >
      <div className="relative isolate h-[calc(var(--u)*188)] w-[calc(var(--u)*288)] shrink-0 [--u:1px] sm:[--u:1.5px] md:[--u:1px] xl:[--u:1.5px]">
        <div
          className={cn(
            styles.lit,
            facetStageGridLines,
            "-z-10 bg-size-[24px_24px] bg-center [--stage-grid-line:color-mix(in_oklab,var(--foreground)_7%,transparent)]",
          )}
          style={litStyle}
        />
        <div className={cn(styles.light, "-z-10")}>
          <div className={styles.shafts} style={shaftStyle} />
          <div
            className={cn(styles.shafts, styles.drifting)}
            style={driftingShaftStyle}
          />
        </div>
        <div className={cn(styles.umbra, "-z-10")} />
        <div className="bevel absolute top-[calc(var(--u)*60)] left-[calc(var(--u)*96)] size-[calc(var(--u)*96)] bg-secondary [--bevel-face:var(--secondary)] [--bevel:calc(var(--u)*14)]" />
        <AnatomyLabel y={22} reach={128}>
          light
        </AnatomyLabel>
        <AnatomyLabel y={67} reach={116}>
          lit edge
        </AnatomyLabel>
        <AnatomyLabel y={108} reach={103}>
          side
        </AnatomyLabel>
        <AnatomyLabel y={164} reach={122}>
          shadow
        </AnatomyLabel>
        <AnatomyLabel y={108} reach={120} side="right">
          face
        </AnatomyLabel>
        <AnatomyLabel y={149} reach={116} side="right">
          shade
        </AnatomyLabel>
      </div>
    </div>
  );
}

/**
 * One part's name at the block's edge, its leader running in to end on the
 * part in a 3px mark: `y` down the block and `reach` in from that edge, in
 * the block's units. In light the muted ink fades into the stone and the
 * cream key, so there both take the foreground.
 */
function AnatomyLabel({
  y,
  reach,
  side = "left",
  children,
}: {
  y: number;
  reach: number;
  side?: "left" | "right";
  children: ReactNode;
}) {
  return (
    <span
      style={{ "--y": y, "--reach": reach } as CSSProperties}
      className={cn(
        "absolute top-[calc(var(--u)*var(--y))] flex w-[calc(var(--u)*var(--reach))] -translate-y-1/2 items-center gap-1.5 font-mono text-[0.6875rem] leading-none tracking-[0.12em] whitespace-nowrap text-muted-foreground uppercase not-dark:text-foreground",
        side === "left" ? "left-0" : "right-0 flex-row-reverse",
      )}
    >
      {children}
      <span
        className={cn(
          "relative h-px flex-1 bg-muted-foreground/45 not-dark:bg-foreground/55 after:absolute after:top-1/2 after:size-[3px] after:-translate-y-1/2 after:bg-muted-foreground after:content-[''] not-dark:after:bg-foreground/80",
          side === "left" ? "after:right-0" : "after:left-0",
        )}
      />
    </span>
  );
}
