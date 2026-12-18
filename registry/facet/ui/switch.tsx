"use client";

/**
 * The shadcn Switch on Facet: a square track sunk into the page, and a
 * card-faced thumb raised out of it that slides across, both on the
 * narrowest facets (`--bevel-xs`, half that on the small thumb). `bevel`
 * sets the track's width. Checked fills the
 * track with the action color and lights the thumb, so it stays a raised
 * tile on the crimson instead of reading as a hole in it.
 *
 * Off, the thumb takes the card face in light mode and the control face
 * (`--secondary`) in dark mode: a card face is barely a step above the
 * near-black well there, and the thumb all but vanished into its track.
 * In dark the off thumb names that face, so its facets step from it as
 * every key's do; under the white tints they read flatter than a key's.
 */
import { Switch as SwitchPrimitive } from "@base-ui/react/switch";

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

function Switch({
  className,
  size = "default",
  bevel,
  ...props
}: SwitchPrimitive.Root.Props & {
  size?: "sm" | "default";
  /** Facet width from the theme's scale, in place of the component's own. */
  bevel?: keyof typeof bevelWidths;
}) {
  return (
    <SwitchPrimitive.Root
      data-slot="switch"
      data-size={size}
      className={cn(
        "peer group/switch relative inline-flex shrink-0 cursor-pointer items-center rounded-none bevel-field bg-muted px-[2px] transition-colors duration-150 ease-out outline-none [--bevel:var(--bevel-xs)] after:absolute after:-inset-x-3 after:-inset-y-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring focus-visible:outline-solid aria-invalid:border-destructive aria-invalid:focus-visible:outline-destructive data-checked:border-primary data-checked:bg-primary data-checked:aria-invalid:border-destructive data-checked:aria-invalid:outline-1 data-checked:aria-invalid:outline-offset-1 data-checked:aria-invalid:outline-destructive data-checked:aria-invalid:outline-solid data-checked:aria-invalid:focus-visible:outline-2 data-checked:aria-invalid:focus-visible:outline-offset-2 data-disabled:cursor-not-allowed data-disabled:opacity-50 data-readonly:cursor-default data-[size=default]:h-5 data-[size=default]:w-9 data-[size=sm]:h-4 data-[size=sm]:w-7 motion-reduce:transition-none",
        bevel && bevelWidths[bevel],
        className,
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb
        data-slot="switch-thumb"
        className="bevel pointer-events-none relative block rounded-none transition-[translate,background-color] duration-150 ease-out [--bevel:var(--bevel-xs)] group-data-[size=default]/switch:size-3.5 group-data-[size=sm]/switch:size-2.5 group-data-[size=sm]/switch:[--bevel:calc(var(--bevel-xs)/2)] data-checked:bg-primary-foreground group-data-[size=default]/switch:data-checked:translate-x-4 group-data-[size=sm]/switch:data-checked:translate-x-3 data-unchecked:translate-x-0 data-unchecked:bg-card motion-reduce:transition-none dark:data-unchecked:bg-secondary dark:data-unchecked:[--bevel-face:var(--secondary)]"
      />
    </SwitchPrimitive.Root>
  );
}

export { Switch };
