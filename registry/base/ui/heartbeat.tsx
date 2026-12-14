"use client";

import * as React from "react";
import { motion, useReducedMotion, type HTMLMotionProps } from "motion/react";

import { cn } from "@/lib/utils";

const heartbeatScale = [1, 1.24, 0.93, 1.19, 0.96, 1, 1];
const heartbeatLift = ["0%", "-4.2%", "1.1%", "-3.2%", "0.7%", "0%", "0%"];
const heartbeatRotate = [0, -1.15, 0.62, -0.85, 0.34, 0, 0];
const heartbeatTimes = [0, 0.055, 0.13, 0.23, 0.34, 0.5, 1];
const maxHeartbeatLift = Math.max(...heartbeatScale) - 1;
/** How far a keyframe lifts the heart, from 0 at rest to 1 at its peak. */
const projectHeartbeat = (scale: number) =>
  Math.max(scale - 1, 0) / maxHeartbeatLift;
const heartbeatProjection = heartbeatScale.map(projectHeartbeat);
const heartbeatShadowScale = heartbeatScale.map(
  (scale) => scale + projectHeartbeat(scale) * 0.055,
);

const heartbeatAnimation = {
  rotate: heartbeatRotate,
  scale: heartbeatScale,
  y: heartbeatLift,
};

const heartbeatShadowAnimation = {
  opacity: heartbeatProjection.map((distance) => 0.13 - distance * 0.04),
  scale: heartbeatShadowScale,
  x: heartbeatProjection.map((distance) => `${distance * -20}%`),
  y: heartbeatProjection.map((distance) => `${distance * -5}%`),
};

const heartbeatTransition = {
  duration: 1.18,
  times: heartbeatTimes,
  ease: "easeOut" as const,
  repeat: Infinity,
  repeatDelay: 0.9,
};

type HeartbeatTransition = NonNullable<HTMLMotionProps<"span">["transition"]>;

/**
 * Note: `children` is rendered twice — once as the blurred shadow layer and
 * once as the visible target. Keep it a simple icon or glyph: anything
 * carrying an `id`, or a heavy node like an `img`/`video`, would be duplicated
 * in the DOM. The shadow copy is `aria-hidden` and `inert`, so interactive
 * children never become an extra tab stop. Set `showShadow={false}` to render
 * it only once.
 */
export type HeartbeatProps = React.ComponentProps<"span"> & {
  /** Classes applied to the visible animated child wrapper. */
  targetClassName?: string;
  /** Classes applied to the projected shadow layer. */
  shadowClassName?: string;
  /** Render the projected shadow layer. Defaults to true. */
  showShadow?: boolean;
  /** Override the default double-thump transition. */
  transition?: HeartbeatTransition;
};

export function Heartbeat({
  className,
  children,
  shadowClassName,
  showShadow = true,
  targetClassName,
  transition = heartbeatTransition,
  ...props
}: HeartbeatProps) {
  const reduceMotion = useReducedMotion();
  const resolvedTransition = reduceMotion ? { duration: 0 } : transition;

  return (
    <span
      data-slot="heartbeat"
      className={cn(
        "relative inline-flex items-center justify-center",
        className,
      )}
      {...props}
    >
      {showShadow ? (
        <motion.span
          aria-hidden="true"
          inert
          data-slot="heartbeat-shadow"
          className={cn(
            "pointer-events-none absolute inset-0 z-0 text-current blur-[5px]",
            shadowClassName,
          )}
          style={{ transformOrigin: "center 62%" }}
          animate={reduceMotion ? undefined : heartbeatShadowAnimation}
          transition={resolvedTransition}
        >
          {children}
        </motion.span>
      ) : null}

      <motion.span
        data-slot="heartbeat-target"
        className={cn(
          "relative z-10 inline-flex text-current",
          targetClassName,
        )}
        style={{ transformOrigin: "center 62%" }}
        animate={reduceMotion ? undefined : heartbeatAnimation}
        transition={resolvedTransition}
      >
        {children}
      </motion.span>
    </span>
  );
}
