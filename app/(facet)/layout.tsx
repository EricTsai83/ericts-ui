import type { ReactNode } from "react";
import Link from "next/link";

import { getFacetScopedCss } from "@/lib/facet-theme";
import { styleNavItems } from "@/lib/navigation";
import { FacetBodyScope } from "@/components/facet-body-scope";
import { HeaderActions } from "@/components/header-actions";
import { HeaderStylesMenu } from "@/components/header-styles-menu";
import { LogoIcon } from "@/components/icons";
import { MobileHeaderMenu } from "@/components/mobile-header-menu";

/**
 * The site's radius scale is resolved once at :root from the default
 * `--radius`, so scoping `--radius: 0` alone leaves the site chrome in this
 * section (code panels, install tabs, menus) with the default corners.
 * Zeroing the scale here squares them up like the components they frame.
 */
const facetSiteRadiusCss = `.facet-theme { ${[
  "sm",
  "md",
  "lg",
  "xl",
  "2xl",
  "3xl",
  "4xl",
]
  .map((size) => `--radius-${size}: 0px;`)
  .join(" ")} }`;

const facetScopedCss = `${getFacetScopedCss(".facet-theme")}\n${facetSiteRadiusCss}`;

const facetNavItems = [
  { href: "/facet", label: "Overview" },
  { href: "/facet/components", label: "Components" },
  { href: "/", label: "Default style" },
] as const;

/**
 * The Facet section is the site's own components under the Facet tokens.
 * Nothing here is Facet-specific code: the subtree takes the theme's values
 * for the shadcn tokens and follows the site's light and dark mode like any
 * other page. The header keeps the site's shape, mobile menu included, so
 * moving between styles changes the material, not the navigation.
 */
export default function FacetLayout({ children }: { children: ReactNode }) {
  return (
    <div className="facet-theme flex min-h-screen flex-col bg-background text-foreground">
      <style dangerouslySetInnerHTML={{ __html: facetScopedCss }} />
      <FacetBodyScope className="facet-theme" />
      <header className="sticky top-0 z-40 h-14 border-b bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/80">
        <div className="mx-auto flex h-full w-full max-w-6xl items-center gap-3 px-4 sm:px-8">
          <MobileHeaderMenu items={facetNavItems} styles={styleNavItems} />
          <Link
            href="/"
            className="hidden shrink-0 items-center gap-2 text-sm font-semibold outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring focus-visible:outline-solid lg:flex"
          >
            <LogoIcon className="size-5 shrink-0" aria-hidden="true" />
            <span className="text-base">ericts/ui</span>
          </Link>
          <Link
            href="/facet"
            className="ms-1 font-mono text-xs tracking-[0.2em] text-muted-foreground uppercase outline-none hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring focus-visible:outline-solid"
          >
            Facet
          </Link>
          <nav className="ms-3 hidden items-center gap-1 text-sm font-medium lg:flex">
            <Link
              href="/facet/components"
              className="px-3 py-2 transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring focus-visible:outline-solid"
            >
              Components
            </Link>
            <HeaderStylesMenu />
          </nav>
          <HeaderActions />
        </div>
      </header>
      {children}
    </div>
  );
}
