"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

import { cn } from "@/lib/utils";

/**
 * The sideways edges of a code well's scroller (`[data-code-scroll]`
 * inside it): a 20px fade on an edge only while code is hidden past it, so
 * a line that runs on says so and a line that fits is never dimmed. It
 * reads the scroller on scroll and on resize, and stops both on unmount.
 */
export function FacetCodeEdges({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({ start: false, end: false });

  useEffect(() => {
    const scroller =
      ref.current?.querySelector<HTMLElement>("[data-code-scroll]");
    if (!scroller) return;

    const update = () => {
      const hidden = scroller.scrollWidth - scroller.clientWidth;
      // scrollLeft runs negative in a right-to-left scroller.
      const scrolled = Math.abs(scroller.scrollLeft);
      const start = scrolled > 1;
      const end = hidden - scrolled > 1;
      setEdges((current) =>
        current.start === start && current.end === end
          ? current
          : { start, end },
      );
    };

    update();
    scroller.addEventListener("scroll", update, { passive: true });
    const observer = new ResizeObserver(update);
    observer.observe(scroller);
    for (const child of Array.from(scroller.children)) observer.observe(child);

    return () => {
      scroller.removeEventListener("scroll", update);
      observer.disconnect();
    };
  }, []);

  return (
    <div
      ref={ref}
      data-fade-start={edges.start ? "" : undefined}
      data-fade-end={edges.end ? "" : undefined}
      className={cn(
        "relative before:pointer-events-none before:absolute before:inset-y-0 before:start-0 before:z-[1] before:w-5 before:bg-linear-to-r before:from-muted before:opacity-0 before:transition-opacity before:duration-150 before:content-[''] after:pointer-events-none after:absolute after:inset-y-0 after:end-0 after:z-[1] after:w-5 after:bg-linear-to-l after:from-muted after:opacity-0 after:transition-opacity after:duration-150 after:content-[''] data-fade-end:after:opacity-100 data-fade-start:before:opacity-100 motion-reduce:before:transition-none motion-reduce:after:transition-none rtl:before:bg-linear-to-l rtl:after:bg-linear-to-r",
        className,
      )}
    >
      {children}
    </div>
  );
}
