/**
 * The shadcn Kbd on Facet: a keycap, a small control-shaded tile on the
 * narrow `--bevel-sm` facets, its legend in caps as a keycap prints it.
 */
import { cn } from "@/lib/utils";

function Kbd({ className, ...props }: React.ComponentProps<"kbd">) {
  return (
    <kbd
      data-slot="kbd"
      className={cn(
        "bevel pointer-events-none relative inline-flex h-5 w-fit min-w-5 items-center justify-center gap-1 rounded-none bg-secondary px-1 font-sans text-[0.6875rem]/[normal] font-semibold text-secondary-foreground uppercase select-none [--bevel:var(--bevel-sm)] in-data-[slot=tooltip-content]:h-4 in-data-[slot=tooltip-content]:min-w-4 in-data-[slot=tooltip-content]:bg-background/20 in-data-[slot=tooltip-content]:text-background dark:in-data-[slot=tooltip-content]:bg-background/10 [&_svg:not([class*='size-'])]:size-3",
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
