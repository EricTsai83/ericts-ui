"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { WrapText } from "lucide-react";

import { cn } from "@/lib/utils";
import { Toggle } from "@/registry/facet/ui/toggle";

/**
 * The sideways edges of a code well's scroller (`[data-code-scroll]`
 * inside it): a 20px fade on an edge only while code is hidden past it, so
 * a line that runs on says so and a line that fits is never dimmed. It
 * reads the scroller on scroll and on resize, and stops both on unmount.
 *
 * A `wrappable` well instead shows a Wrap toggle (Facet's flat Toggle: a
 * hover tint, the accent while on) on its top lip, beside Copy,
 * while a line runs past its edge (and while it is wrapped, to unwrap).
 * That key is the well's one sign of a long line: it draws no edge fade
 * and hides its scrollbar, since a phone showed the key and a fade over
 * the last characters as two signals for one fact. It still scrolls
 * sideways by drag, wheel or trackpad.
 * Wrapped, each line breaks at the well's width and its continuation hangs
 * two characters past the line's own indent, so a broken line never reads
 * as the next one. Only the view changes: Copy still copies the source.
 * Place it directly in a `relative` well, after the well's header.
 */
export function FacetCodeEdges({
  wrappable = false,
  className,
  children,
}: {
  /** Offer a Wrap toggle while a line runs past the well's edge. */
  wrappable?: boolean;
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({ start: false, end: false });
  const [overflows, setOverflows] = useState(false);
  const [wrapped, setWrapped] = useState(false);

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
      setOverflows(hidden > 1);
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

  // Each line's own indent, in characters, for its continuation to hang from.
  useEffect(() => {
    if (!wrapped) return;
    const lines = ref.current?.querySelectorAll<HTMLElement>(
      "[data-code-scroll] .line",
    );
    lines?.forEach((line) => {
      const indent = /^ */.exec(line.textContent ?? "")?.[0].length ?? 0;
      line.style.setProperty("--code-indent", `${indent}ch`);
    });
  }, [wrapped]);

  return (
    <>
      {wrappable && (overflows || wrapped) ? (
        <Toggle
          size="sm"
          data-wrap-toggle=""
          pressed={wrapped}
          onPressedChange={setWrapped}
          title={wrapped ? "Scroll long lines" : "Wrap long lines"}
          className="absolute top-2 right-(--well-wrap-end,--spacing(11)) z-10"
        >
          <WrapText aria-hidden="true" />
          Wrap
        </Toggle>
      ) : null}
      <div
        ref={ref}
        data-fade-start={!wrappable && edges.start ? "" : undefined}
        data-fade-end={!wrappable && edges.end ? "" : undefined}
        data-wrapped={wrapped ? "" : undefined}
        className={cn(
          "relative before:pointer-events-none before:absolute before:inset-y-0 before:start-0 before:z-[1] before:w-5 before:bg-linear-to-r before:from-(--bevel-code-floor) before:opacity-0 before:transition-opacity before:duration-150 before:content-[''] after:pointer-events-none after:absolute after:inset-y-0 after:end-0 after:z-[1] after:w-5 after:bg-linear-to-l after:from-(--bevel-code-floor) after:opacity-0 after:transition-opacity after:duration-150 after:content-[''] data-fade-end:after:opacity-100 data-fade-start:before:opacity-100 motion-reduce:before:transition-none motion-reduce:after:transition-none rtl:before:bg-linear-to-l rtl:after:bg-linear-to-r",
          "data-wrapped:[&_.line]:inline-block! data-wrapped:[&_.line]:w-full data-wrapped:[&_.line]:ps-[calc(var(--padding-left,1rem)+var(--code-indent,0ch)+2ch)]! data-wrapped:[&_.line]:-indent-[calc(var(--code-indent,0ch)+2ch)] data-wrapped:[&_pre]:w-auto! data-wrapped:[&_pre]:wrap-anywhere data-wrapped:[&_pre]:whitespace-pre-wrap",
          wrappable &&
            "[&_[data-code-scroll]]:[scrollbar-width:none] [&_[data-code-scroll]]:[&::-webkit-scrollbar]:hidden",
          className,
        )}
      >
        {children}
      </div>
    </>
  );
}
