"use client";

/**
 * The default Sonner Toaster on Facet: each toast is a popover tile raised on
 * the theme's facets with a drop shadow, its actions are Facet Buttons, and
 * an error marks only its icon, like Facet Alert. Sonner keeps doing the
 * stacking, swiping and timing, and stills its motion when reduced motion is
 * asked for. Call `toast()` from `sonner` as usual.
 */
import {
  CircleCheckIcon,
  InfoIcon,
  Loader2Icon,
  OctagonXIcon,
  TriangleAlertIcon,
} from "lucide-react";
import { Toaster as Sonner, type ToasterProps } from "sonner";

import { cn } from "@/lib/utils";

import { facetButtonVariants } from "./facet-button";

function FacetToaster({ className, toastOptions, ...props }: ToasterProps) {
  return (
    <Sonner
      className={cn("toaster group", className)}
      icons={{
        success: <CircleCheckIcon className="size-4" />,
        info: <InfoIcon className="size-4" />,
        warning: <TriangleAlertIcon className="size-4" />,
        error: <OctagonXIcon className="size-4 text-destructive" />,
        loading: <Loader2Icon className="size-4 animate-spin" />,
      }}
      toastOptions={{
        unstyled: true,
        ...toastOptions,
        classNames: {
          toast:
            "bevel flex w-(--width) items-start gap-2.5 rounded-none bg-popover p-3.5 text-sm text-popover-foreground shadow-lg",
          content: "flex flex-1 flex-col gap-0.5",
          title: "font-medium",
          description: "text-muted-foreground",
          icon: "mt-0.5 flex size-4 shrink-0 items-center justify-center",
          actionButton: facetButtonVariants({ size: "xs" }),
          cancelButton: facetButtonVariants({ variant: "ghost", size: "xs" }),
          ...toastOptions?.classNames,
        },
      }}
      {...props}
    />
  );
}

export { FacetToaster };
