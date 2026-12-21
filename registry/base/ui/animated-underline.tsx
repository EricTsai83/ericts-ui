import type { ComponentProps, CSSProperties } from "react";

import "./animated-underline.css";

export type AnimatedUnderlineProps = ComponentProps<"span"> & {
  variant?: "fade" | "solid" | "center" | "sweep";
  /** Omit to follow hover and keyboard focus on the label or its control. */
  active?: boolean;
  /** Full travel time in milliseconds. */
  duration?: number;
};

export function AnimatedUnderline({
  variant = "fade",
  active,
  duration = 650,
  style,
  ...props
}: AnimatedUnderlineProps) {
  return (
    <span
      {...props}
      data-slot="animated-underline"
      data-variant={variant}
      data-active={active}
      style={
        {
          "--animated-underline-duration": `${Number.isFinite(duration) ? Math.max(0, duration) : 650}ms`,
          ...style,
        } as CSSProperties
      }
    />
  );
}
