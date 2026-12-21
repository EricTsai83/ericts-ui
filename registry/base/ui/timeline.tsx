"use client";

import * as React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { cn } from "@/lib/utils";

import "./timeline.css";

export type TimelineItem = {
  /** Unique, stable key. */
  value: string;
  /** ISO calendar date (YYYY-MM-DD). Equal dates keep their input order. */
  date: string;
  label: string;
  content: React.ReactNode;
};

export type TimelineProps = Omit<
  React.ComponentProps<"div">,
  "children" | "defaultValue" | "onChange"
> & {
  items: readonly TimelineItem[];
  value?: string;
  /** Opens at the latest event if omitted. */
  defaultValue?: string;
  onValueChange?: (value: string, item: TimelineItem) => void;
  formatDate?: (date: string) => string;
  previousLabel?: string;
  nextLabel?: string;
};

const formatter = new Intl.DateTimeFormat("en-US", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

const markerWidth = 128;

function arrange(items: readonly TimelineItem[]) {
  let offset = 0;
  return [...items]
    .sort((a, b) => a.date.localeCompare(b.date))
    .map((item, index, sorted) => {
      const previous = sorted[index - 1];
      const time = Date.parse(item.date);
      if (
        !Number.isFinite(time) ||
        new Date(time).toISOString().slice(0, 10) !== item.date
      ) {
        throw new RangeError(`Expected a YYYY-MM-DD date for "${item.value}".`);
      }
      // Reserve space for same-day labels and cap long gaps at one year.
      if (previous) {
        const days = (time - Date.parse(previous.date)) / 86_400_000;
        offset += markerWidth + Math.min(365, days) * 0.5;
      }
      return { item, offset };
    });
}

type Drag = {
  id: number;
  x: number;
  y: number;
  origin: number | null;
};

type Motion = "instant" | "center" | "wheel";

/** Drag or scroll to scrub. Click a date or use the keyboard to center it. */
export function Timeline({
  items,
  value,
  defaultValue,
  onValueChange,
  formatDate = (date) => formatter.format(new Date(date)),
  previousLabel = "Previous event",
  nextLabel = "Next event",
  className,
  "aria-label": label = "Timeline",
  ...props
}: TimelineProps) {
  const id = React.useId();
  const points = React.useMemo(() => arrange(items), [items]);
  const [local, setLocal] = React.useState(defaultValue);
  const selected = value === undefined ? local : value;
  const last = points.length - 1;
  const found = points.findIndex(({ item }) => item.value === selected);
  const active = found < 0 ? last : found;
  const activeValue = points[active]?.item.value;
  const activeOffset = points[active]?.offset;
  const stage = React.useRef<HTMLDivElement>(null);
  const track = React.useRef<HTMLDivElement>(null);
  const drag = React.useRef<Drag | null>(null);
  const position = React.useRef(0);
  const pending = React.useRef<{ value: string; center: boolean } | null>(null);

  function translate(offset: number, motion: Motion = "instant") {
    position.current = offset;
    if (!track.current) return;
    track.current.dataset.motion = motion;
    track.current.style.transform = `translate3d(${-offset}px,0,0)`;
  }

  // A gesture can interrupt a slide before it reaches its destination.
  function visibleOffset() {
    const rail = track.current;
    if (!rail?.getAnimations?.().length) return position.current;
    return -new DOMMatrixReadOnly(getComputedStyle(rail).transform).m41;
  }

  // Wait for controlled selections to be accepted. Echoing a scrub must
  // preserve the exact position between markers.
  React.useLayoutEffect(() => {
    const request = pending.current;
    pending.current = null;
    if (activeOffset === undefined) return;
    if (request?.value !== activeValue) translate(activeOffset);
    else if (request?.center) translate(activeOffset, "center");
  }, [activeValue, activeOffset]);

  function choose(index: number, center = true) {
    const point = points[index];
    if (!point) return;
    if (index === active) {
      if (center) translate(point.offset, "center");
      return;
    }
    pending.current = { value: point.item.value, center };
    if (value === undefined) setLocal(point.item.value);
    onValueChange?.(point.item.value, point.item);
  }

  function pan(offset: number, motion: "instant" | "wheel") {
    const x = Math.max(0, Math.min(offset, points[last]?.offset ?? 0));
    translate(x, motion);
    const closest = points.reduce(
      (best, point, index) =>
        Math.abs(point.offset - x) < Math.abs(points[best]!.offset - x)
          ? index
          : best,
      0,
    );
    choose(closest, false);
  }

  const handleWheel = React.useEffectEvent((event: WheelEvent) => {
    if (
      event.ctrlKey ||
      !event.cancelable ||
      Math.abs(event.deltaX) <= Math.abs(event.deltaY) ||
      !track.current?.getClientRects().length
    )
      return;
    const bounds = stage.current!.getBoundingClientRect();
    if (
      event.clientX < bounds.left ||
      event.clientX >= bounds.right ||
      event.clientY < bounds.top ||
      event.clientY >= bounds.bottom
    )
      return;
    const unit =
      event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? bounds.width : 1;
    // Accumulate wheel deltas against their destination, even while easing.
    const start =
      track.current.dataset.motion === "center"
        ? visibleOffset()
        : position.current;
    if (event.deltaX < 0 ? start <= 0 : start >= points[last]!.offset) return;
    pan(start + event.deltaX * unit, "wheel");
    event.preventDefault();
  });

  const empty = !points.length;
  React.useEffect(() => {
    const node = stage.current;
    if (!node) return;
    function wheel(event: WheelEvent) {
      handleWheel(event);
    }
    function lockSwipe(event: TouchEvent) {
      if (
        drag.current?.origin != null &&
        event.touches.length === 1 &&
        event.cancelable
      )
        event.preventDefault();
    }
    node.addEventListener("wheel", wheel, { passive: false });
    node.addEventListener("touchmove", lockSwipe, { passive: false });
    return () => {
      node.removeEventListener("wheel", wheel);
      node.removeEventListener("touchmove", lockSwipe);
      drag.current = null;
    };
  }, [empty]);

  function endDrag(event: React.PointerEvent) {
    if (drag.current?.id !== event.pointerId) return;
    event.currentTarget.removeAttribute("data-dragging");
    drag.current = null;
  }

  function navigate(
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) {
    let next;
    switch (event.key) {
      case "ArrowLeft":
        next = Math.max(0, index - 1);
        break;
      case "ArrowRight":
        next = Math.min(last, index + 1);
        break;
      case "Home":
        next = 0;
        break;
      case "End":
        next = last;
        break;
      default:
        return;
    }
    event.preventDefault();
    choose(next);
    if (track.current?.contains(event.currentTarget)) {
      track.current
        .querySelectorAll("button")
        [next]?.focus({ preventScroll: true });
    }
  }

  if (empty) return null;
  return (
    <div
      data-slot="timeline"
      role="group"
      aria-label={label}
      className={cn("w-full min-w-0", className)}
      {...props}
    >
      <div
        ref={stage}
        data-slot="timeline-stage"
        onPointerDown={(event) => {
          if (
            !event.isPrimary ||
            event.button !== 0 ||
            !track.current?.getClientRects().length
          )
            return;
          if (
            event.pointerType === "mouse" &&
            !(event.target as Element).closest('[data-slot="timeline-scale"]')
          )
            return;
          drag.current = {
            id: event.pointerId,
            x: event.clientX,
            y: event.clientY,
            origin: null,
          };
        }}
        onPointerMove={(event) => {
          const start = drag.current;
          if (!start || event.pointerId !== start.id || !event.buttons) return;
          const dx = start.x - event.clientX;
          if (start.origin === null) {
            const dy = Math.abs(start.y - event.clientY);
            if (Math.max(Math.abs(dx), dy) < 6) return;
            if (Math.abs(dx) <= dy) return endDrag(event);
            start.origin = visibleOffset();
            event.currentTarget.setPointerCapture(event.pointerId);
            event.currentTarget.setAttribute("data-dragging", "");
          }
          pan(start.origin + dx, "instant");
        }}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onLostPointerCapture={(event) => {
          if (event.target === event.currentTarget) endDrag(event);
        }}
      >
        <div data-slot="timeline-navigation">
          <button
            type="button"
            aria-label={previousLabel}
            aria-disabled={active === 0}
            onKeyDown={(event) => navigate(event, active)}
            onClick={() => choose(active - 1)}
          >
            <ChevronLeft aria-hidden className="size-4" />
          </button>
          <div data-slot="timeline-scale">
            <div
              ref={track}
              data-slot="timeline-track"
              style={{ width: points[last]!.offset }}
            >
              {points.map(({ item, offset }, i) => (
                <button
                  type="button"
                  key={item.value}
                  style={{ left: offset, width: markerWidth }}
                  aria-current={i === active ? "step" : undefined}
                  aria-controls={`${id}-event-${i}`}
                  tabIndex={i === active ? 0 : -1}
                  onKeyDown={(event) => navigate(event, i)}
                  onClick={() => choose(i)}
                >
                  <time dateTime={item.date}>{formatDate(item.date)}</time>
                  <span aria-hidden data-slot="timeline-marker" />
                  <span className="max-w-full truncate px-1 font-medium">
                    {item.label}
                  </span>
                </button>
              ))}
            </div>
          </div>
          <button
            type="button"
            aria-label={nextLabel}
            aria-disabled={active === last}
            onKeyDown={(event) => navigate(event, active)}
            onClick={() => choose(active + 1)}
          >
            <ChevronRight aria-hidden className="size-4" />
          </button>
        </div>
        <ol data-slot="timeline-events" aria-live="polite">
          {points.map(({ item }, i) => (
            <li
              key={item.value}
              id={`${id}-event-${i}`}
              data-state={
                i === active ? "active" : i < active ? "past" : "future"
              }
            >
              <div data-slot="timeline-caption">
                <time dateTime={item.date}>{formatDate(item.date)}</time> ·{" "}
                {item.label}
              </div>
              {item.content}
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
