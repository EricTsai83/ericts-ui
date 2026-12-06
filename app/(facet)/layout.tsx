import type { ReactNode } from "react";
import Link from "next/link";

import { getFacetScopedCss } from "@/lib/facet-theme";
import { LogoIcon } from "@/components/icons";
import { ThemeModeToggle } from "@/components/theme-mode-toggle";

const facetScopedCss = getFacetScopedCss(".facet-theme");

/**
 * The Facet section is the site's own components under the Facet tokens.
 * Nothing here is Facet-specific code: the subtree takes the theme's values
 * for the shadcn tokens and follows the site's light and dark mode like any
 * other page. The header sits over the hero's night scene, so it is pinned to
 * the dark ramp with the hero.
 */
export default function FacetLayout({ children }: { children: ReactNode }) {
  return (
    <div className="facet-theme flex min-h-screen flex-col bg-background text-foreground">
      <style dangerouslySetInnerHTML={{ __html: facetScopedCss }} />
      <header className="dark absolute inset-x-0 top-0 z-40 text-foreground">
        <div className="mx-auto flex h-16 w-full max-w-6xl items-center gap-6 px-4 sm:px-8">
          <Link
            href="/"
            className="flex items-center gap-2 text-sm font-semibold outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <LogoIcon className="size-5 shrink-0" aria-hidden="true" />
            <span className="text-base">ericts/ui</span>
          </Link>
          <span className="hidden font-mono text-xs tracking-[0.2em] text-muted-foreground uppercase sm:inline">
            Facet
          </span>
          <nav className="ms-auto flex items-center gap-4 text-sm whitespace-nowrap text-muted-foreground sm:gap-5">
            <Link
              href="/components"
              className="outline-none hover:text-foreground focus-visible:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
            >
              Components
            </Link>
            <ThemeModeToggle />
          </nav>
        </div>
      </header>
      {children}
    </div>
  );
}
