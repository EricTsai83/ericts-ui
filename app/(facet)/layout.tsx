import type { ReactNode } from "react";
import { Kode_Mono, Tektur } from "next/font/google";
import Link from "next/link";

import { getFacetNavGroups } from "@/lib/facet-site-nav.server";
import {
  facetFonts,
  facetFontVariables,
  getFacetScopedCss,
} from "@/lib/facet-theme";
import { styleNavItems } from "@/lib/navigation";
import { cn } from "@/lib/utils";
import { FacetBodyScope } from "@/components/facet-body-scope";
import { FacetSidebar } from "@/components/facet-sidebar";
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

/**
 * The theme's faces, loaded for this section only. The width axis is what
 * lets a headline set Tektur condensed.
 */
const tektur = Tektur({ subsets: ["latin"], axes: ["wdth"] });
const kodeMono = Kode_Mono({ subsets: ["latin"] });

/**
 * The site's `font-sans` and `font-mono` resolve to the Geist variables at
 * build time (`@theme inline` in app/globals.css), so the section points
 * those variables at the theme's stacks, and the stacks at the faces loaded
 * above, rather than redefining `--font-sans`. The scope sets its own
 * `font-family` too: inherited text would otherwise keep the face resolved
 * at the root, and the body carries the scope for popups.
 */
const facetSiteFontCss = `.facet-theme {
  ${facetFontVariables.sans}: ${tektur.style.fontFamily};
  ${facetFontVariables.mono}: ${kodeMono.style.fontFamily};
  --font-geist-sans: ${facetFonts["font-sans"]};
  --font-geist-mono: ${facetFonts["font-mono"]};
  font-family: var(--font-geist-sans);
}`;

const facetScopedCss = [
  getFacetScopedCss(".facet-theme"),
  facetSiteRadiusCss,
  facetSiteFontCss,
].join("\n");

/**
 * The frame's width. With the sidebar's 16rem it leaves the content column
 * about 60rem: two cells of a comfortable demo width side by side.
 */
const frameClassName = "mx-auto w-full max-w-[76rem] lg:border-x";

/**
 * The Facet section is the site's own components under the Facet tokens.
 * Nothing here is Facet-specific code: the subtree takes the theme's values
 * for the shadcn tokens and follows the site's light and dark mode like any
 * other page.
 *
 * The section reads like a design system's reference: one framed column,
 * ruled top to bottom, with a sidebar listing every page by category. The
 * vertical rules run through the header so the frame reads as one piece; the
 * logo cell matches the sidebar's width so both edges line up.
 */
export default function FacetLayout({ children }: { children: ReactNode }) {
  const groups = getFacetNavGroups();

  return (
    <div className="facet-theme flex min-h-screen flex-col bg-background text-foreground">
      <style dangerouslySetInnerHTML={{ __html: facetScopedCss }} />
      <FacetBodyScope className="facet-theme" />
      <header className="sticky top-0 z-40 h-14 border-b bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/80">
        <div className={cn(frameClassName, "flex h-full items-center")}>
          <div className="flex h-full shrink-0 items-center gap-3 ps-4 sm:ps-6 lg:w-64 lg:px-7">
            <MobileHeaderMenu
              items={[]}
              styles={styleNavItems}
              sections={groups}
            />
            {/* The wordmark and the style label differ in face and size, so
                centering their boxes leaves the small caps floating above the
                wordmark. They share a baseline instead; the icon alone is
                centered, since it has no baseline of its own. */}
            <div className="flex items-baseline gap-3">
              <Link
                href="/"
                className="hidden shrink-0 items-baseline gap-2 text-sm font-semibold outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring focus-visible:outline-solid lg:flex"
              >
                <LogoIcon
                  className="size-5 shrink-0 self-center"
                  aria-hidden="true"
                />
                <span className="text-base">ericts/ui</span>
              </Link>
              <Link
                href="/facet"
                className="ms-1 font-mono text-xs tracking-[0.2em] text-muted-foreground uppercase outline-none hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring focus-visible:outline-solid"
              >
                Facet
              </Link>
            </div>
          </div>
          <div className="flex h-full min-w-0 flex-1 items-center gap-1 px-4 sm:px-6">
            <nav className="hidden items-center text-sm font-medium lg:flex">
              <HeaderStylesMenu />
            </nav>
            <HeaderActions />
          </div>
        </div>
      </header>
      <div className={cn(frameClassName, "flex flex-1")}>
        <aside className="sticky top-14 hidden h-[calc(100dvh-3.5rem)] w-64 shrink-0 [scrollbar-width:thin] overflow-y-auto overscroll-contain border-e bg-card lg:block">
          <FacetSidebar groups={groups} />
        </aside>
        <div className="flex min-w-0 flex-1 flex-col">{children}</div>
      </div>
    </div>
  );
}
