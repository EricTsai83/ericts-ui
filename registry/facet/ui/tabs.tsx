"use client";

/**
 * The shadcn Tabs on Facet: the track is a well sunk into the page
 * (`--bevel-xs`) and the active tab sits on a card-faced tile raised out of
 * it (`--bevel-sm`), its facets the only edge. `bevel` on the list sets the
 * track's facet width. The line variant stays flat on a 1px rail and marks the active tab
 * with a crimson bar laid on the rail, the color every Facet selection takes;
 * vertical, the rail runs down the leading edge, where the raised tile's
 * lamp, a bar the face's height, sits too. The
 * tile or bar is one Base UI indicator that slides to the chosen tab, so the
 * selection travels instead of jumping. Tab labels are set like a Button's,
 * in caps with a little tracking.
 *
 * A tab is chosen as the pointer goes down on it, as the Radix tabs under
 * shadcn's original do, so the tile starts toward it at the press rather
 * than at the release, and arrow keys choose as they move focus. Pass
 * `activateOnFocus={false}` to choose with Enter or Space instead.
 *
 * A label changes color on the tile's clock, 200ms ease-out, so the label
 * leaving goes dim as the tile slides out from under it and the label
 * arriving lights as the tile reaches it; on a faster clock both read half
 * lit while the tile sits between them, a flash. Hover lands at once.
 *
 * A focused tab's ring is drawn inside its own footprint in the sunk track
 * (2px wide, -2px off its edge), so it lies on the tab and clears the
 * track's facets rather than standing 2px proud of the track; the line
 * variant, with no track to clear, keeps the ring 2px off the tab.
 */
import { Tabs as TabsPrimitive } from "@base-ui/react/tabs";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

function Tabs({
  className,
  orientation = "horizontal",
  ...props
}: TabsPrimitive.Root.Props) {
  return (
    <TabsPrimitive.Root
      data-slot="tabs"
      orientation={orientation}
      data-horizontal={orientation === "horizontal" ? "" : undefined}
      data-vertical={orientation === "vertical" ? "" : undefined}
      className={cn(
        "group/tabs flex gap-2 data-horizontal:flex-col",
        className,
      )}
      {...props}
    />
  );
}

const tabsListVariants = cva(
  "group/tabs-list relative isolate inline-flex w-fit items-center justify-center rounded-none text-muted-foreground group-data-horizontal/tabs:h-8 group-data-vertical/tabs:h-fit group-data-vertical/tabs:flex-col",
  {
    variants: {
      variant: {
        default: "bevel-inset gap-0.5 bg-muted p-0.5 [--bevel:var(--bevel-xs)]",
        line: "gap-1 bg-transparent group-data-horizontal/tabs:border-b group-data-vertical/tabs:border-s",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

// The raised tile takes the card face; in the dark a card sits too close to
// the sunk track's floor, so it takes the lighter secondary face to read as
// lifted at a glance. It carries a short crimson lamp: horizontal, 24px wide
// under the label; vertical, a 2px bar on the face's left edge just inside
// the facet, running the face's height less 3px at each end, the label set
// 10px clear of it, and each vertical tab padded at its end to match, so every
// label clears the right wall as in the horizontal one. The lamp reads as
// a mark on the tile rather than a caret in the text, so the choice reads
// as latched, apart from hover's brighter label on an accent tint (a tab's
// label is flat, so it may light) and focus's ring. Hover is carried mainly by ink, a muted label
// rising to full foreground; the tint is 40% of the accent in light and 45%
// in dark, where it lands about 0.27 L over the sunk floor, 0.06 under the
// lifted tile's 0.33, so a hovered tab never reads as a second choice.
const tabsIndicatorVariants = cva(
  "absolute top-0 left-0 -z-10 translate-x-(--active-tab-left) translate-y-(--active-tab-top) transition-[translate,width,height] duration-200 ease-out motion-reduce:transition-none",
  {
    variants: {
      variant: {
        default:
          "bevel h-(--active-tab-height) w-(--active-tab-width) bg-card [--bevel:var(--bevel-sm)] not-dark:[--bevel-face:var(--card)] after:absolute after:bottom-[3px] after:left-1/2 after:h-0.5 after:w-6 after:-translate-x-1/2 after:bg-primary after:content-[''] group-data-vertical/tabs:after:top-[calc(var(--bevel)+3px)] group-data-vertical/tabs:after:bottom-[calc(var(--bevel)+3px)] group-data-vertical/tabs:after:left-(--bevel) group-data-vertical/tabs:after:h-auto group-data-vertical/tabs:after:w-0.5 group-data-vertical/tabs:after:translate-x-0 dark:bg-secondary",
        line: "bg-primary group-data-horizontal/tabs:top-auto group-data-horizontal/tabs:-bottom-px group-data-horizontal/tabs:h-0.5 group-data-horizontal/tabs:w-(--active-tab-width) group-data-horizontal/tabs:translate-y-0 group-data-vertical/tabs:-left-px group-data-vertical/tabs:h-(--active-tab-height) group-data-vertical/tabs:w-0.5 group-data-vertical/tabs:translate-x-0",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

// The facet widths a `bevel` prop picks, from the theme's scale. It is
// applied after the component's own width, so it wins.
const bevelWidths = {
  none: "[--bevel:0px]",
  xs: "[--bevel:var(--bevel-xs)]",
  sm: "[--bevel:var(--bevel-sm)]",
  md: "[--bevel:var(--bevel-md)]",
  lg: "[--bevel:var(--bevel-lg)]",
} as const;

function TabsList({
  className,
  variant = "default",
  activateOnFocus = true,
  bevel,
  children,
  ...props
}: TabsPrimitive.List.Props &
  VariantProps<typeof tabsListVariants> & {
    /** Facet width from the theme's scale, in place of the component's own. */
    bevel?: keyof typeof bevelWidths;
  }) {
  return (
    <TabsPrimitive.List
      data-slot="tabs-list"
      data-variant={variant}
      activateOnFocus={activateOnFocus}
      className={cn(
        tabsListVariants({ variant }),
        bevel && bevelWidths[bevel],
        className,
      )}
      {...props}
    >
      {children}
      <TabsPrimitive.Indicator
        data-slot="tabs-indicator"
        renderBeforeHydration
        className={tabsIndicatorVariants({ variant })}
      />
    </TabsPrimitive.List>
  );
}

function TabsTrigger({ className, ...props }: TabsPrimitive.Tab.Props) {
  return (
    <TabsPrimitive.Tab
      data-slot="tabs-trigger"
      className={cn(
        "relative inline-flex h-full flex-1 items-center justify-center gap-1.5 rounded-none px-2.5 py-0.5 text-[0.78125rem]/[normal] font-semibold tracking-[0.06em] whitespace-nowrap text-muted-foreground uppercase transition-colors duration-200 ease-out outline-none group-data-vertical/tabs:w-full group-data-vertical/tabs:justify-start group-data-vertical/tabs:py-1.5 group-data-vertical/tabs:group-data-[variant=default]/tabs-list:pr-[calc(var(--bevel-sm)+0.75rem)] group-data-vertical/tabs:group-data-[variant=default]/tabs-list:pl-[calc(var(--bevel-sm)+0.75rem)] hover:text-foreground hover:duration-0 not-data-active:hover:bg-accent/40 focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring focus-visible:outline-solid group-data-[variant=default]/tabs-list:focus-visible:-outline-offset-2 disabled:pointer-events-none disabled:opacity-50 has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 aria-disabled:pointer-events-none aria-disabled:opacity-50 data-active:text-foreground motion-reduce:transition-none dark:not-data-active:hover:bg-accent/45 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className,
      )}
      {...props}
    />
  );
}

function TabsContent({ className, ...props }: TabsPrimitive.Panel.Props) {
  return (
    <TabsPrimitive.Panel
      data-slot="tabs-content"
      className={cn(
        "flex-1 text-sm outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring focus-visible:outline-solid",
        className,
      )}
      {...props}
    />
  );
}

export { Tabs, TabsList, TabsTrigger, TabsContent, tabsListVariants };
