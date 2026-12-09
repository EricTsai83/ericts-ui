/**
 * The shadcn Button on Facet: the same variants, sizes and props. The solid
 * variants stand up from the page on four beveled facets and a ledge.
 * Pressing drops the face onto that ledge and turns the facets inside out,
 * all at once; letting go eases it back up. A press is a change of height,
 * never of color: the face keeps its own color all the way down. A trigger
 * stays down while the menu or popover it opened is showing. Ghost sinks
 * into a well only while pressed or open, and keeps clear facets at rest so
 * they fade out when it is let go rather than vanishing in a frame; link
 * stays flat. The facets are the only edge a tile
 * has, so no variant paints a border, and focus is a square ring set off
 * from the tile. Labels are printed on the tile in the theme's sans, in caps
 * with a little tracking; link reads as running text, so it keeps its case.
 * A label takes the face's own line height (`text-[…]/[normal]`) rather than
 * the one around it: an inherited 1.5 split its leading unevenly and set the
 * caps a pixel above the middle of the tile. Toggle, Tabs, Badge and Kbd
 * do the same.
 *
 * Outline is cut on the narrow facets, so beside secondary it reads by its
 * lighter edge as well as its card face, the way shadcn's outline is the
 * lighter of the two.
 *
 * Disabled, a tile is taken out rather than faded: its facets, ledge and
 * face go, leaving it flat on the page inside a hairline, its label in muted
 * text. Fading kept the tile's color, which on crimson read as a second, pink
 * variant; a flat well-colored face read as pressed.
 *
 * Destructive is a solid tile like the default one, in vermilion with a
 * white label on its own ledge. It leans orange, away from the crimson
 * action, so a Delete beside a Save reads as a warning, not a second primary.
 * A card face with only an ember label or rim read as an outline painted on
 * a raised key.
 *
 * The colored tiles, default and destructive, take their lit facets from
 * `--bevel-top-solid` and `--bevel-left-solid`: in light mode the page's
 * lit facets are opaque white, which on crimson or vermilion read as a
 * white cap rather than the face catching the light.
 *
 * An invalid tile rings itself in destructive and paints its ledge the same
 * color: the ledge is drawn over the ring's lower edge, so a ring alone read
 * as three-sided.
 */
import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "group/button relative inline-flex shrink-0 items-center justify-center rounded-none text-[0.78125rem]/[normal] font-semibold tracking-[0.06em] whitespace-nowrap uppercase transition duration-100 ease-out outline-none select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring focus-visible:outline-solid active:duration-0 disabled:pointer-events-none disabled:text-muted-foreground disabled:outline-1 disabled:-outline-offset-1 disabled:outline-border disabled:outline-solid disabled:before:hidden aria-invalid:outline-1 aria-invalid:outline-offset-0 aria-invalid:outline-destructive aria-invalid:outline-solid aria-invalid:[--bevel-ledge:var(--destructive)] aria-invalid:focus-visible:outline-2 aria-invalid:focus-visible:outline-offset-2 data-disabled:pointer-events-none data-disabled:text-muted-foreground data-disabled:outline-1 data-disabled:-outline-offset-1 data-disabled:outline-border data-disabled:outline-solid data-disabled:before:hidden motion-reduce:transition-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default:
          "bevel bg-primary text-primary-foreground [--bevel-ledge:var(--bevel-ledge-primary)] [--bevel-left:var(--bevel-left-solid)] [--bevel-top:var(--bevel-top-solid)] hover:bg-(--primary-hover) active:not-aria-[haspopup]:bevel-inset active:not-aria-[haspopup]:translate-y-(--bevel-depth) disabled:bg-transparent aria-expanded:bevel-inset aria-expanded:translate-y-(--bevel-depth) data-disabled:bg-transparent",
        outline:
          "bevel bg-card text-card-foreground [--bevel:var(--bevel-sm)] hover:bg-(--card-hover) active:not-aria-[haspopup]:bevel-inset active:not-aria-[haspopup]:translate-y-(--bevel-depth) disabled:bg-transparent aria-expanded:bevel-inset aria-expanded:translate-y-(--bevel-depth) data-disabled:bg-transparent",
        secondary:
          "bevel bg-secondary text-secondary-foreground hover:bg-(--secondary-hover) active:not-aria-[haspopup]:bevel-inset active:not-aria-[haspopup]:translate-y-(--bevel-depth) disabled:bg-transparent aria-expanded:bevel-inset aria-expanded:translate-y-(--bevel-depth) data-disabled:bg-transparent",
        ghost:
          "before:pointer-events-none before:absolute before:inset-0 before:border-[length:var(--bevel,0px)] before:border-transparent before:content-[''] before:[transition:inherit] hover:bg-accent/50 active:not-aria-[haspopup]:bevel-inset active:not-aria-[haspopup]:translate-y-px aria-expanded:bevel-inset aria-expanded:translate-y-px",
        destructive:
          "bevel bg-(--destructive-fill) text-(--destructive-fill-foreground) [--bevel-ledge:var(--bevel-ledge-destructive)] [--bevel-left:var(--bevel-left-solid)] [--bevel-top:var(--bevel-top-solid)] hover:bg-(--destructive-fill-hover) active:not-aria-[haspopup]:bevel-inset active:not-aria-[haspopup]:translate-y-(--bevel-depth) disabled:bg-transparent aria-expanded:bevel-inset aria-expanded:translate-y-(--bevel-depth) data-disabled:bg-transparent",
        link: "text-sm font-medium tracking-normal text-foreground normal-case underline decoration-primary underline-offset-4 hover:decoration-2 active:not-aria-[haspopup]:translate-y-px",
      },
      size: {
        default:
          "h-8 gap-1.5 px-3 has-data-[icon=inline-end]:pr-2.5 has-data-[icon=inline-start]:pl-2.5",
        xs: "h-6 gap-1 px-2 text-[0.6875rem]/[normal] [--bevel:var(--bevel-sm)] has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3",
        sm: "h-7 gap-1 px-2.5 text-[0.71875rem]/[normal] [--bevel:var(--bevel-sm)] has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2 [&_svg:not([class*='size-'])]:size-3.5",
        lg: "h-9 gap-1.5 px-4 text-[0.8125rem]/[normal] has-data-[icon=inline-end]:pr-3 has-data-[icon=inline-start]:pl-3",
        icon: "size-8",
        "icon-xs":
          "size-6 [--bevel:var(--bevel-sm)] [&_svg:not([class*='size-'])]:size-3",
        "icon-sm": "size-7 [--bevel:var(--bevel-sm)]",
        "icon-lg": "size-9",
      },
    },
    // Link reads as running text, so it keeps shadcn's text sizes rather
    // than the smaller ones the caps labels take.
    compoundVariants: [
      { variant: "link", size: "xs", className: "text-xs" },
      { variant: "link", size: "sm", className: "text-[0.8rem]" },
      { variant: "link", size: "lg", className: "text-sm" },
    ],
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

function Button({
  className,
  variant = "default",
  size = "default",
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Button, buttonVariants };
