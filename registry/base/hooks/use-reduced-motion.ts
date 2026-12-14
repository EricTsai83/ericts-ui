"use client";

import { useCallback, useState, useSyncExternalStore } from "react";

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function createMediaQuery(): MediaQueryList | null {
  return typeof window === "undefined"
    ? null
    : window.matchMedia(REDUCED_MOTION_QUERY);
}

function getServerSnapshot(): boolean {
  return false;
}

export function useReducedMotion(): boolean {
  // `getSnapshot` runs on every render and every store check, and each
  // `matchMedia` call allocates a new list, so one list is created per hook
  // instance and reused. Lazy state keeps it SSR-safe: the server gets `null`.
  const [mediaQuery] = useState(createMediaQuery);

  const subscribe = useCallback(
    (onStoreChange: () => void): (() => void) => {
      if (!mediaQuery) return () => {};

      mediaQuery.addEventListener("change", onStoreChange);

      return () => {
        mediaQuery.removeEventListener("change", onStoreChange);
      };
    },
    [mediaQuery],
  );
  const getSnapshot = useCallback(
    (): boolean => mediaQuery?.matches ?? false,
    [mediaQuery],
  );

  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
