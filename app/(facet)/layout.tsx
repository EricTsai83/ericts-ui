import type { ReactNode } from "react";
import Link from "next/link";

import { getFacetScopedCss } from "@/lib/facet-theme";
import { HeaderActions } from "@/components/header-actions";
import { HeaderStylesMenu } from "@/components/header-styles-menu";
import { LogoIcon } from "@/components/icons";

const facetScopedCss = getFacetScopedCss(".facet-theme");

/**
 * The Facet section is the site's own components under the Facet tokens.
 * Nothing here is Facet-specific code: the subtree takes the theme's values
 * for the shadcn tokens and follows the site's light and dark mode like any
 * other page. The header keeps the site's shape, so moving between styles
 * changes the material, not the navigation.
 */
export default function FacetLayout({ children }: { children: ReactNode }) {
  return (
    <div className="facet-theme flex min-h-screen flex-col bg-background text-foreground">
      <style dangerouslySetInnerHTML={{ __html: facetScopedCss }} />
      <header className="sticky top-0 z-40 h-14 border-b bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/80">
        <div className="mx-auto flex h-full w-full max-w-6xl items-center gap-3 px-4 sm:px-8">
          <Link
            href="/"
            className="flex shrink-0 items-center gap-2 text-sm font-semibold outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <LogoIcon className="size-5 shrink-0" aria-hidden="true" />
            <span className="text-base">ericts/ui</span>
          </Link>
          <Link
            href="/facet"
            className="hidden font-mono text-xs tracking-[0.2em] text-muted-foreground uppercase outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring sm:inline"
          >
            Facet
          </Link>
          <nav className="flex items-center gap-1 text-sm font-medium sm:ms-3">
            <Link
              href="/facet/components"
              className="rounded-md px-3 py-2 transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
            >
              Components
            </Link>
            <HeaderStylesMenu className="hidden md:flex" />
          </nav>
          <HeaderActions />
        </div>
      </header>
      {children}
    </div>
  );
}
