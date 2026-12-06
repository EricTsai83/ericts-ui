import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * A card as a Facet tile: one flat face for its content, ringed by the
 * theme's four bevelled facets, with square corners. The footer is a tray
 * sunk below a groove, so its actions sit apart from the content without a
 * second border. The parts follow the shadcn Card.
 */
function FacetCard({
  className,
  size = "default",
  ...props
}: React.ComponentProps<"div"> & { size?: "default" | "sm" }) {
  return (
    <div
      data-slot="card"
      data-size={size}
      className={cn(
        "group/card bevel relative flex flex-col gap-4 rounded-none bg-card py-4 text-sm text-card-foreground has-[>[data-slot=card-footer]]:pb-0 data-[size=sm]:gap-3 data-[size=sm]:py-3",
        className,
      )}
      {...props}
    />
  );
}

function FacetCardHeader({ className, ...props }: React.ComponentProps<"div">) {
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

function FacetCardTitle({ className, ...props }: React.ComponentProps<"div">) {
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

function FacetCardDescription({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-description"
      className={cn("text-sm text-muted-foreground", className)}
      {...props}
    />
  );
}

function FacetCardAction({ className, ...props }: React.ComponentProps<"div">) {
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

function FacetCardContent({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-content"
      className={cn("px-4 group-data-[size=sm]/card:px-3", className)}
      {...props}
    />
  );
}

function FacetCardFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-footer"
      className={cn(
        "flex items-center bg-muted/60 p-4 shadow-[inset_0_1px_0_var(--bevel-bottom,var(--border)),inset_0_2px_0_var(--bevel-top,transparent)] group-data-[size=sm]/card:p-3",
        className,
      )}
      {...props}
    />
  );
}

export {
  FacetCard,
  FacetCardHeader,
  FacetCardFooter,
  FacetCardTitle,
  FacetCardAction,
  FacetCardDescription,
  FacetCardContent,
};
