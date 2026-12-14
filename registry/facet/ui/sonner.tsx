"use client";

/**
 * The shadcn Sonner Toaster on Facet: each toast is a popover tile raised on
 * the theme's facets (`--bevel-sm`; `bevel` picks another width) with a
 * drop shadow, its actions are Facet Buttons, and
 * an error marks only its icon, like Facet Alert. Its actions are centred
 * down the text block, the icon kept on the title line. Sonner keeps doing the
 * stacking, swiping and timing, and stills its motion when reduced motion is
 * asked for. Call `toast()` from `sonner` as usual.
 *
 * Sonner's stylesheet sets a system font stack on its toaster, which wins
 * over the inherited face even with `unstyled`, so each toast names the
 * theme's sans (`font-sans`) itself; its buttons inherit it from there. The
 * description is set at 92% width, like every Facet description.
 *
 * The facets and shadow are drawn on the toast's ::before and its grain on
 * ::after. Sonner's stylesheet uses those same pseudo-elements as invisible
 * hit areas: it stretches ::before to three times the toast while it is
 * pressed (a swipe starting) and scales it while a toast leaves, and lifts
 * ::after above an expanded toast. On a Facet toast that grew the tile on a
 * click, so both are pinned to the toast's box (`!`, since Sonner's sheet is
 * unlayered). Swiping still works: Sonner captures the pointer on press.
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

import { buttonVariants } from "./button";

// The facet widths a `bevel` prop picks, from the theme's scale. It is
// applied after the component's own width, so it wins.
const bevelWidths = {
  none: "[--bevel:0px]",
  xs: "[--bevel:var(--bevel-xs)]",
  sm: "[--bevel:var(--bevel-sm)]",
  md: "[--bevel:var(--bevel-md)]",
  lg: "[--bevel:var(--bevel-lg)]",
} as const;

function Toaster({
  toastOptions,
  bevel,
  ...props
}: ToasterProps & {
  /** Each toast's facet width from the theme's scale, in place of its own. */
  bevel?: keyof typeof bevelWidths;
}) {
  return (
    <Sonner
      icons={{
        success: <CircleCheckIcon className="size-4" />,
        info: <InfoIcon className="size-4" />,
        warning: <TriangleAlertIcon className="size-4" />,
        error: <OctagonXIcon className="size-4 text-destructive" />,
        loading: (
          <Loader2Icon className="size-4 animate-spin motion-reduce:animate-none" />
        ),
      }}
      toastOptions={{
        unstyled: true,
        ...toastOptions,
        classNames: {
          toast: cn(
            "bevel-popup flex w-(--width) items-start gap-2.5 rounded-none bg-popover p-3.5 font-sans text-sm text-popover-foreground shadow-md [--bevel:var(--bevel-sm)] not-dark:[--bevel-panel-face:var(--popover)] dark:shadow-lg",
            "before:inset-0! before:h-auto! before:w-auto! before:transform-none! after:inset-0! after:h-auto! after:w-auto!",
            bevel && bevelWidths[bevel],
          ),
          content: "flex flex-1 flex-col gap-0.5",
          title: "font-medium",
          description:
            "leading-normal font-stretch-[92%] text-pretty text-muted-foreground",
          icon: "mt-0.5 flex size-4 shrink-0 items-center justify-center",
          // Centred down the toast's text block, so on a two-line toast an
          // action sits between the title and description rather than on
          // the title line; the icon keeps to the title.
          actionButton: cn(buttonVariants({ size: "xs" }), "self-center"),
          cancelButton: cn(
            buttonVariants({ variant: "ghost", size: "xs" }),
            "self-center",
          ),
          ...toastOptions?.classNames,
        },
      }}
      {...props}
    />
  );
}

export { Toaster };
