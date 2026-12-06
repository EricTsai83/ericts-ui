/**
 * The default Kbd as a Facet keycap: a small control-shaded tile on the
 * narrow `--bevel-sm` facets.
 */
import { cn } from "@/lib/utils";

function FacetKbd({ className, ...props }: React.ComponentProps<"kbd">) {
  return (
    <kbd
      data-slot="kbd"
      className={cn(
        "bevel pointer-events-none relative inline-flex h-5 w-fit min-w-5 items-center justify-center gap-1 rounded-none bg-secondary px-1 font-sans text-xs font-medium text-secondary-foreground select-none [--bevel:var(--bevel-sm)] in-data-[slot=tooltip-content]:bg-background/20 in-data-[slot=tooltip-content]:text-background dark:in-data-[slot=tooltip-content]:bg-background/10 [&_svg:not([class*='size-'])]:size-3",
        className,
      )}
      {...props}
    />
  );
}

function FacetKbdGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <kbd
      data-slot="kbd-group"
      className={cn("inline-flex items-center gap-1", className)}
      {...props}
    />
  );
}

export { FacetKbd, FacetKbdGroup };
