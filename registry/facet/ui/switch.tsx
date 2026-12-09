"use client";

/**
 * The shadcn Switch on Facet: a square track sunk into the page, and a
 * card-faced thumb raised out of it that slides across. Checked fills the
 * track with the action color and lights the thumb, so it stays a raised
 * tile on the crimson instead of reading as a hole in it.
 *
 * Off, the thumb takes the card face in light mode and the control face
 * (`--secondary`) in dark mode: a card face is barely a step above the
 * near-black well there, and the thumb all but vanished into its track.
 */
import { Switch as SwitchPrimitive } from "@base-ui/react/switch";

import { cn } from "@/lib/utils";

function Switch({
  className,
  size = "default",
  ...props
}: SwitchPrimitive.Root.Props & {
  size?: "sm" | "default";
}) {
  return (
    <SwitchPrimitive.Root
      data-slot="switch"
      data-size={size}
      className={cn(
        "peer group/switch relative inline-flex shrink-0 items-center rounded-none bevel-field bg-muted px-[2px] transition-colors duration-150 outline-none after:absolute after:-inset-x-3 after:-inset-y-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring focus-visible:outline-solid aria-invalid:border-destructive aria-invalid:focus-visible:outline-destructive data-checked:border-primary data-checked:bg-primary data-checked:aria-invalid:border-destructive data-checked:aria-invalid:outline-1 data-checked:aria-invalid:outline-offset-1 data-checked:aria-invalid:outline-destructive data-checked:aria-invalid:outline-solid data-checked:aria-invalid:focus-visible:outline-2 data-checked:aria-invalid:focus-visible:outline-offset-2 data-disabled:cursor-not-allowed data-disabled:opacity-50 data-[size=default]:h-5 data-[size=default]:w-9 data-[size=sm]:h-4 data-[size=sm]:w-7 motion-reduce:transition-none",
        className,
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb
        data-slot="switch-thumb"
        className="bevel pointer-events-none relative block rounded-none transition-[translate,background-color] duration-150 ease-out group-data-[size=default]/switch:size-3.5 group-data-[size=sm]/switch:size-2.5 group-data-[size=sm]/switch:[--bevel:var(--bevel-sm)] data-checked:bg-primary-foreground group-data-[size=default]/switch:data-checked:translate-x-4 group-data-[size=sm]/switch:data-checked:translate-x-3 data-unchecked:translate-x-0 data-unchecked:bg-card motion-reduce:transition-none dark:data-unchecked:bg-secondary"
      />
    </SwitchPrimitive.Root>
  );
}

export { Switch };
