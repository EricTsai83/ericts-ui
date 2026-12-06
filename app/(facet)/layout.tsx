import type { ReactNode } from "react";
import Link from "next/link";

import { LogoIcon } from "@/components/icons";

/**
 * Facet's own chrome. It is one dark material in every page theme, so the
 * subtree is pinned to `.dark` (any shadcn token inside resolves to its dark
 * value) and paints its own background rather than the site's.
 */
export default function FacetLayout({ children }: { children: ReactNode }) {
  return (
    <div className="dark flex min-h-screen flex-col bg-facet-background text-facet-foreground [color-scheme:dark] selection:bg-facet-primary/30">
      <header className="absolute inset-x-0 top-0 z-40">
        <div className="mx-auto flex h-16 w-full max-w-6xl items-center gap-6 px-4 sm:px-8">
          <Link
            href="/"
            className="flex items-center gap-2 text-sm font-semibold outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-facet-accent"
          >
            <LogoIcon className="size-5 shrink-0" aria-hidden="true" />
            <span className="text-base">ericts/ui</span>
          </Link>
          <span className="hidden font-mono text-xs tracking-[0.2em] text-facet-muted-foreground uppercase sm:inline">
            Facet
          </span>
          <nav className="ms-auto flex items-center gap-4 text-sm whitespace-nowrap text-facet-muted-foreground sm:gap-5">
            <Link
              href="/facet/components"
              className="outline-none hover:text-facet-foreground focus-visible:text-facet-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-facet-accent"
            >
              Components
            </Link>
            <Link
              href="/"
              className="outline-none hover:text-facet-foreground focus-visible:text-facet-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-facet-accent"
            >
              Default style
            </Link>
          </nav>
        </div>
      </header>
      {children}
    </div>
  );
}
