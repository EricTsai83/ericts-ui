/**
 * The shadcn Kbd on Facet: a keycap, a small control-shaded tile on the
 * narrowest `--bevel-xs` facets, its legend in caps as a keycap prints it;
 * inside a 16px tooltip key, half that, keeping its facets but casting no
 * shadow: a shadow under a cap that small read as a smudge on the tooltip's
 * inverted face. There it lies on the theme's `--bevel-tooltip-kbd`, a step
 * off the tooltip's face, its label the tooltip's ink. `bevel` picks
 * another width.
 */
import { cn } from "@/lib/utils";

// The facet widths a `bevel` prop picks, from the theme's scale. It is
// applied after the component's own width, so it wins.
const bevelWidths = {
  none: "[--bevel:0px]",
  xs: "[--bevel:var(--bevel-xs)]",
  sm: "[--bevel:var(--bevel-sm)]",
  md: "[--bevel:var(--bevel-md)]",
  lg: "[--bevel:var(--bevel-lg)]",
} as const;

function Kbd({
  className,
  bevel,
  ...props
}: React.ComponentProps<"kbd"> & {
  /** Facet width from the theme's scale, in place of the component's own. */
  bevel?: keyof typeof bevelWidths;
}) {
  return (
    <kbd
      data-slot="kbd"
      className={cn(
        "bevel pointer-events-none relative inline-flex h-5 w-fit min-w-5 items-center justify-center gap-1 rounded-none bg-secondary px-1 font-sans text-[0.6875rem]/[normal] font-semibold text-secondary-foreground uppercase select-none [--bevel:var(--bevel-xs)] not-dark:[--bevel-face:var(--secondary)] in-data-[slot=tooltip-content]:h-4 in-data-[slot=tooltip-content]:min-w-4 in-data-[slot=tooltip-content]:bg-(--bevel-tooltip-kbd) in-data-[slot=tooltip-content]:text-background in-data-[slot=tooltip-content]:[--bevel-crease:transparent] in-data-[slot=tooltip-content]:[--bevel-far:transparent] in-data-[slot=tooltip-content]:[--bevel-near:transparent] in-data-[slot=tooltip-content]:[--bevel:calc(var(--bevel-xs)/2)] not-dark:in-data-[slot=tooltip-content]:[--bevel-face:initial] [&_svg:not([class*='size-'])]:size-3",
        bevel && bevelWidths[bevel],
        className,
      )}
      {...props}
    />
  );
}

function KbdGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <kbd
      data-slot="kbd-group"
      className={cn("inline-flex items-center gap-1", className)}
      {...props}
    />
  );
}

export { Kbd, KbdGroup };
