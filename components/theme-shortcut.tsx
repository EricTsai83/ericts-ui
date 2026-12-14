"use client";

import * as React from "react";
import { useTheme } from "fumadocs-ui/provider/base";

import { hasCommandModifier, isTypingTarget } from "@/lib/dom-events";

export function ThemeShortcut() {
  const { resolvedTheme, setTheme } = useTheme();

  React.useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (
        (event.key !== "d" && event.key !== "D") ||
        hasCommandModifier(event) ||
        isTypingTarget(event.target)
      ) {
        return;
      }

      event.preventDefault();
      setTheme(resolvedTheme === "dark" ? "light" : "dark");
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [resolvedTheme, setTheme]);

  return null;
}
