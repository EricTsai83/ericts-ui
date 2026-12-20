"use client";

import * as React from "react";
import { Heart, Pointer } from "lucide-react";

import { cn } from "@/lib/utils";

import "./double-tap-like.css";

export type DoubleTapLikeProps = React.ComponentProps<"div"> & {
  /** Non-interactive media, such as an image with alt text. */
  children: React.ReactNode;
  /** Overlay along the bottom edge, beside the heart. */
  caption?: React.ReactNode;
  liked?: boolean;
  defaultLiked?: boolean;
  onLikedChange?: (liked: boolean) => void;
  disabled?: boolean;
  /** Set to null to hide the gesture hint. */
  hint?: React.ReactNode;
  likeLabel?: string;
  unlikeLabel?: string;
  /** Total pop and flight time in milliseconds. */
  duration?: number;
};

type Tap = { x: number; y: number; time: number };

export function DoubleTapLike({
  children,
  caption,
  className,
  liked,
  defaultLiked = false,
  onLikedChange,
  disabled = false,
  hint,
  likeLabel = "Like",
  unlikeLabel = "Unlike",
  duration = 870,
  ...props
}: DoubleTapLikeProps) {
  const [internalLiked, setInternalLiked] = React.useState(defaultLiked);
  const isLiked = liked ?? internalLiked;
  const [revealed, setRevealed] = React.useState(false);
  const showHeart = revealed && isLiked;
  const surface = React.useRef<HTMLButtonElement>(null);
  const lastTap = React.useRef<Tap | null>(null);
  const [flight, setFlight] = React.useState<
    (Tap & { wasLiked: boolean }) | null
  >(null);
  const ms = Number.isFinite(duration) ? Math.max(0, duration) : 870;

  // A parent update or a disabled control supersedes a pending gesture.
  if (flight && (disabled || flight.wasLiked !== isLiked)) setFlight(null);

  function change(next: boolean) {
    if (next) setRevealed(true);
    setFlight(null);
    lastTap.current = null;
    if (next === isLiked) return;
    if (liked === undefined) setInternalLiked(next);
    onLikedChange?.(next);
  }

  function tap(event: React.MouseEvent<HTMLButtonElement>) {
    const { clientX: x, clientY: y, timeStamp: time } = event;
    const first = lastTap.current;
    // Keyboard activation has no pointer coordinates. Touch browsers do not
    // consistently emit dblclick, so pair nearby clicks on the media only.
    const keyboard = event.detail === 0;
    if (
      !keyboard &&
      (!first ||
        time - first.time > 350 ||
        Math.hypot(x - first.x, y - first.y) > 24)
    ) {
      lastTap.current = { x, y, time };
      return;
    }
    lastTap.current = null;
    if (
      ms === 0 ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      change(true);
      return;
    }
    const rect = event.currentTarget.getBoundingClientRect();
    setFlight({
      x: keyboard || !rect.width ? 50 : ((x - rect.left) / rect.width) * 100,
      y: keyboard || !rect.height ? 42 : ((y - rect.top) / rect.height) * 100,
      time,
      wasLiked: isLiked,
    });
  }

  return (
    <div
      {...props}
      data-slot="double-tap-like"
      data-liked={isLiked}
      className={cn("double-tap-like", className)}
    >
      <div className="double-tap-like__media">{children}</div>
      <button
        ref={surface}
        className="double-tap-like__surface"
        type="button"
        aria-label={likeLabel}
        disabled={disabled}
        onClick={tap}
      >
        {!disabled &&
          !showHeart &&
          !flight &&
          hint !== null &&
          hint !== false && (
            <span className="double-tap-like__hint" aria-hidden>
              <Pointer size={18} strokeWidth={1.8} />
              {hint ?? (
                <>
                  <span className="double-tap-like__touch">
                    Double-tap to like
                  </span>
                  <span className="double-tap-like__mouse">
                    Double-click to like
                  </span>
                </>
              )}
            </span>
          )}
      </button>
      {caption && <div className="double-tap-like__caption">{caption}</div>}
      {showHeart && (
        <button
          className="double-tap-like__toggle"
          type="button"
          disabled={disabled}
          aria-label={unlikeLabel}
          aria-pressed={isLiked}
          onClick={(event) => {
            if (event.detail === 0)
              surface.current?.focus({ preventScroll: true });
            change(false);
          }}
        >
          <Heart aria-hidden strokeWidth={1.75} fill="currentColor" />
        </button>
      )}
      {flight && (
        <span
          key={flight.time}
          className="double-tap-like__burst"
          aria-hidden
          style={
            {
              "--start-x": `clamp(15cqw, ${flight.x}%, 85cqw)`,
              "--start-y": `clamp(15cqw, ${flight.y}%, calc(100% - 15cqw))`,
              "--duration": ms + "ms",
            } as React.CSSProperties
          }
          onAnimationEnd={(event) => {
            // The ring on ::before emits animationend on this same element.
            if (event.animationName === "double-tap-like-flight") change(true);
          }}
        >
          <Heart fill="currentColor" strokeWidth={1.75} />
          {Array.from({ length: 7 }, (_, index) => (
            <i key={index} style={{ rotate: (index * 360) / 7 - 90 + "deg" }} />
          ))}
        </span>
      )}
    </div>
  );
}
