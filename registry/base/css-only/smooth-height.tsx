"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

import "./smooth-height.css";

export type SmoothHeightProps = React.ComponentProps<"div"> & {
  children: React.ReactNode;
  innerClassName?: string;
};

export function SmoothHeight({
  children,
  className,
  innerClassName,
  style,
  ...props
}: SmoothHeightProps) {
  const [height, setHeight] = React.useState<number | null>(null);
  const contentRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const content = contentRef.current;

    if (!content) return;

    const updateHeight = (nextHeight: number) => {
      setHeight((currentHeight) => {
        if (currentHeight === null) return nextHeight;

        return Math.abs(currentHeight - nextHeight) > 0.5
          ? nextHeight
          : currentHeight;
      });
    };

    // The layout border box for every read, never the painted one, so a
    // transformed ancestor or child stays out of it. The observer reports it
    // unrounded (`offsetHeight` rounds to a whole pixel, which would clip a
    // fraction under `overflow: hidden`) and fires once on `observe`,
    // refining this first read.
    updateHeight(content.offsetHeight);

    if (typeof ResizeObserver === "undefined") return;

    const observer = new ResizeObserver(([entry]) => {
      updateHeight(
        entry?.borderBoxSize?.[0]?.blockSize ?? content.offsetHeight,
      );
    });

    observer.observe(content);

    return () => observer.disconnect();
  }, []);

  return (
    <div
      {...props}
      data-slot="smooth-height"
      className={cn("smooth-height", className)}
      style={height === null ? style : { ...style, height: `${height}px` }}
    >
      <div
        ref={contentRef}
        data-slot="smooth-height-content"
        className={innerClassName}
      >
        {children}
      </div>
    </div>
  );
}
