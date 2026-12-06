"use client";

import { useEffect } from "react";

/**
 * Puts the Facet scope on <body> while a Facet page is mounted, so popups
 * that portal to the body (Select, Dialog) take the Facet tokens like the
 * page they open from. The layout's own wrapper carries the scope for the
 * server render; this only covers what is rendered outside it.
 */
export function FacetBodyScope({ className }: { className: string }) {
  useEffect(() => {
    document.body.classList.add(className);

    return () => document.body.classList.remove(className);
  }, [className]);

  return null;
}
