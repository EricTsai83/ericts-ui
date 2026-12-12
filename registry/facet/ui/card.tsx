import * as React from "react";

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

/**
 * The shadcn Card on Facet: one flat face for its content, ringed by the
 * theme's four beveled facets (`--bevel-sm`), with square corners. It is
 * never pressed, so it is a panel (`bevel-panel`): just a soft shadow, lying
 * flat on the page. `bevel` picks another facet width. The footer is a tray
 * below a groove (`bevel-tray`), so its actions sit apart from the content
 * without a second border. It is set inside the facets, so the groove ends
 * at the face on both sides rather than notching the lit facet and running
 * through the shaded one.
 * The description is set at 92% width, so a paragraph of Tektur reads easily.
 */
function Card({
  className,
  size = "default",
  bevel,
  ...props
}: React.ComponentProps<"div"> & {
  size?: "default" | "sm";
  /** Facet width from the theme's scale, in place of the component's own. */
  bevel?: keyof typeof bevelWidths;
}) {
  return (
    <div
      data-slot="card"
      data-size={size}
      className={cn(
        "group/card bevel-panel relative flex flex-col gap-4 rounded-none bg-card py-4 text-sm text-card-foreground [--bevel:var(--bevel-sm)] not-dark:[--bevel-panel-face:var(--card)] has-[>[data-slot=card-footer]]:pb-0 data-[size=sm]:gap-3 data-[size=sm]:py-3",
        bevel && bevelWidths[bevel],
        className,
      )}
      {...props}
    />
  );
}

function CardHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-header"
      className={cn(
        "group/card-header @container/card-header grid auto-rows-min items-start gap-1 px-4 group-data-[size=sm]/card:px-3 has-data-[slot=card-action]:grid-cols-[1fr_auto]",
        className,
      )}
      {...props}
    />
  );
}

function CardTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-title"
      className={cn(
        "text-base leading-snug font-medium group-data-[size=sm]/card:text-sm",
        className,
      )}
      {...props}
    />
  );
}

function CardDescription({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-description"
      className={cn(
        "text-sm leading-normal text-balance text-muted-foreground font-stretch-[92%]",
        className,
      )}
      {...props}
    />
  );
}

function CardAction({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-action"
      className={cn(
        "col-start-2 row-span-2 row-start-1 self-start justify-self-end",
        className,
      )}
      {...props}
    />
  );
}

function CardContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-content"
      className={cn("px-4 group-data-[size=sm]/card:px-3", className)}
      {...props}
    />
  );
}

function CardFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-footer"
      className={cn(
        "mx-(--bevel) mb-(--bevel) flex items-center bg-muted/60 p-4 bevel-tray group-data-[size=sm]/card:p-3 dark:bg-muted",
        className,
      )}
      {...props}
    />
  );
}

export {
  Card,
  CardHeader,
  CardFooter,
  CardTitle,
  CardAction,
  CardDescription,
  CardContent,
};
