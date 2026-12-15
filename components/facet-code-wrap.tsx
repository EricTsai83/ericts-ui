"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { WrapText } from "lucide-react";

import { cn } from "@/lib/utils";
import { Toggle } from "@/registry/facet/ui/toggle";

/**
 * Wraps the long lines of a code well's scroller (`[data-code-scroll]`
 * inside it). It shows a Wrap toggle (Facet's flat Toggle: a
 * hover tint, the accent while on) on the well's top lip, beside Copy,
 * while a line runs past its edge (and while it is wrapped, to unwrap).
 * That key is the well's one sign of a long line: it draws no edge fade
 * and hides its scrollbar, since a phone showed the key and a fade over
 * the last characters as two signals for one fact. It still scrolls
 * sideways by drag, wheel or trackpad.
 * Wrapped, each line breaks at the well's width and its continuation hangs
 * two characters past the line's own indent (the `--code-indent` each
 * tokenized line carries), so a broken line never reads as the next one.
 * A line breaks only at a space: each run between spaces (`[data-code-run]`,
 * grouped on the server) is set as one box, and only a run wider than the
 * well breaks inside itself.
 * Only the view changes: Copy still copies the source. `defaultWrapped`
 * opens the well wrapped, its key shown on while a line breaks, so a
 * folded excerpt holds whole lines; the key still unwraps it.
 * Place it directly in a `relative` well, after the well's header.
 */
export function FacetCodeWrap({
  defaultWrapped = false,
  children,
}: {
  /** Open wrapped. */
  defaultWrapped?: boolean;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  // Whether a line runs past the well's edge: one that scrolls, or, while
  // wrapped, one that breaks.
  const [overflows, setOverflows] = useState(false);
  const [wrapped, setWrapped] = useState(defaultWrapped);

  useEffect(() => {
    const scroller =
      ref.current?.querySelector<HTMLElement>("[data-code-scroll]");
    if (!scroller) return;

    const update = () => {
      setOverflows(
        wrapped
          ? breaksLine(scroller)
          : scroller.scrollWidth - scroller.clientWidth > 1,
      );
    };

    update();
    const observer = new ResizeObserver(update);
    observer.observe(scroller);
    for (const child of Array.from(scroller.children)) observer.observe(child);

    return () => observer.disconnect();
  }, [wrapped]);

  // A well opened wrapped shows its key only while a line breaks; one the
  // reader wrapped keeps it, to unwrap.
  const showsToggle = overflows || (wrapped && wrapped !== defaultWrapped);

  return (
    <>
      {showsToggle ? (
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
        data-wrapped={wrapped ? "" : undefined}
        className={cn(
          "relative",
          "data-wrapped:[&_.line]:inline-block! data-wrapped:[&_.line]:w-full data-wrapped:[&_.line]:ps-[calc(var(--padding-left,1rem)+var(--code-indent,0ch)+2ch)]! data-wrapped:[&_.line]:-indent-[calc(var(--code-indent,0ch)+2ch)] data-wrapped:[&_[data-code-run]]:inline-block data-wrapped:[&_[data-code-run]]:max-w-full data-wrapped:[&_[data-code-run]]:indent-0 data-wrapped:[&_pre]:w-auto! data-wrapped:[&_pre]:wrap-anywhere data-wrapped:[&_pre]:whitespace-pre-wrap",
          "[&_[data-code-scroll]]:[scrollbar-width:none] [&_[data-code-scroll]]:[&::-webkit-scrollbar]:hidden",
        )}
      >
        {children}
      </div>
    </>
  );
}

/**
 * Whether a wrapped scroller breaks any line: a block of code set on more
 * rows than it has lines.
 */
function breaksLine(scroller: HTMLElement) {
  return Array.from(scroller.querySelectorAll("pre")).some((pre) => {
    const style = getComputedStyle(pre);
    const row = Number.parseFloat(style.lineHeight);
    if (!(row > 0)) return false;
    const rows =
      (pre.clientHeight -
        Number.parseFloat(style.paddingTop) -
        Number.parseFloat(style.paddingBottom)) /
      row;
    const lines = (pre.textContent ?? "").split("\n").length;

    return rows > lines + 0.5;
  });
}
