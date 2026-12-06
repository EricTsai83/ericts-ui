"use client";

/**
 * The shadcn Toggle Group on Facet, built from Facet Toggles, so each item
 * is a tile that sinks when pressed. With `spacing={0}` the items share one
 * tile: the outline facets ring the group instead of every item, so no seam
 * doubles, and a pressed item sinks into it.
 */
import * as React from "react";
import { Toggle as TogglePrimitive } from "@base-ui/react/toggle";
import { ToggleGroup as ToggleGroupPrimitive } from "@base-ui/react/toggle-group";
import { type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

import { facetToggleVariants } from "./facet-toggle";

const FacetToggleGroupContext = React.createContext<
  VariantProps<typeof facetToggleVariants> & {
    spacing?: number;
    orientation?: "horizontal" | "vertical";
  }
>({
  size: "default",
  variant: "default",
  spacing: 2,
  orientation: "horizontal",
});

function FacetToggleGroup({
  className,
  variant,
  size,
  spacing = 2,
  orientation = "horizontal",
  children,
  ...props
}: ToggleGroupPrimitive.Props &
  VariantProps<typeof facetToggleVariants> & {
    spacing?: number;
    orientation?: "horizontal" | "vertical";
  }) {
  return (
    <ToggleGroupPrimitive
      data-slot="toggle-group"
      orientation={orientation}
      data-variant={variant}
      data-size={size}
      data-spacing={spacing}
      data-horizontal={orientation === "horizontal" ? "" : undefined}
      data-vertical={orientation === "vertical" ? "" : undefined}
      style={{ "--gap": spacing } as React.CSSProperties}
      className={cn(
        "group/toggle-group relative flex w-fit flex-row items-center gap-[--spacing(var(--gap))] rounded-none data-vertical:flex-col data-vertical:items-stretch",
        spacing === 0 &&
          variant === "outline" &&
          "bevel bg-card data-[size=sm]:[--bevel:var(--bevel-sm)]",
        className,
      )}
      {...props}
    >
      <FacetToggleGroupContext.Provider
        value={{ variant, size, spacing, orientation }}
      >
        {children}
      </FacetToggleGroupContext.Provider>
    </ToggleGroupPrimitive>
  );
}

function FacetToggleGroupItem({
  className,
  children,
  variant = "default",
  size = "default",
  ...props
}: TogglePrimitive.Props & VariantProps<typeof facetToggleVariants>) {
  const context = React.useContext(FacetToggleGroupContext);
  const resolvedVariant = context.variant || variant;
  // Joined items share the group's tile, so each one drops its own facets
  // and only sinks when pressed.
  const joined = context.spacing === 0;

  return (
    <TogglePrimitive
      data-slot="toggle-group-item"
      data-variant={resolvedVariant}
      data-size={context.size || size}
      data-spacing={context.spacing}
      className={cn(
        "shrink-0 focus:z-10 focus-visible:z-10",
        facetToggleVariants({
          variant: joined ? "default" : resolvedVariant,
          size: context.size || size,
        }),
        joined && "px-2",
        className,
      )}
      {...props}
    >
      {children}
    </TogglePrimitive>
  );
}

export { FacetToggleGroup, FacetToggleGroupItem };
