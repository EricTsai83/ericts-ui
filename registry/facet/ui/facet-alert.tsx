/**
 * The default Alert as a Facet tile: a card face on the theme's facets, with
 * no border. The destructive variant keeps the card face and paints the
 * title and icon in destructive, so its description stays fully legible.
 */
import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const facetAlertVariants = cva(
  "group/alert bevel relative grid w-full gap-0.5 rounded-none bg-card px-3.5 py-3 text-left text-sm text-card-foreground has-data-[slot=alert-action]:pr-18 has-[>svg]:grid-cols-[auto_1fr] has-[>svg]:gap-x-2.5 *:[svg]:row-span-2 *:[svg]:translate-y-0.5 *:[svg]:text-current *:[svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: "",
        destructive:
          "*:data-[slot=alert-title]:text-destructive *:[svg]:text-destructive",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

function FacetAlert({
  className,
  variant,
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof facetAlertVariants>) {
  return (
    <div
      data-slot="alert"
      role="alert"
      className={cn(facetAlertVariants({ variant }), className)}
      {...props}
    />
  );
}

function FacetAlertTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-title"
      className={cn(
        "font-medium group-has-[>svg]/alert:col-start-2 [&_a]:underline [&_a]:underline-offset-3 [&_a]:hover:text-foreground",
        className,
      )}
      {...props}
    />
  );
}

function FacetAlertDescription({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-description"
      className={cn(
        "text-sm text-balance text-muted-foreground md:text-pretty [&_a]:underline [&_a]:underline-offset-3 [&_a]:hover:text-foreground [&_p:not(:last-child)]:mb-4",
        className,
      )}
      {...props}
    />
  );
}

function FacetAlertAction({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-action"
      className={cn("absolute top-2.5 right-2.5", className)}
      {...props}
    />
  );
}

export { FacetAlert, FacetAlertTitle, FacetAlertDescription, FacetAlertAction };
