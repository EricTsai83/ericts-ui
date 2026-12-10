import type { ReactNode } from "react";
import { Geist, Kode_Mono, Tektur } from "next/font/google";
import Link from "next/link";

import { getFacetSiteCss } from "@/lib/facet-site-css";
import { getFacetNavGroups } from "@/lib/facet-site-nav.server";
import { docsNavItem, mobileNavGroups } from "@/lib/navigation";
import { cn } from "@/lib/utils";
import { FacetBodyScope } from "@/components/facet-body-scope";
import { FacetSidebar } from "@/components/facet-sidebar";
import { HeaderActions } from "@/components/header-actions";
import { HeaderNavMenu } from "@/components/header-nav-menu";
import { FacetLogoIcon } from "@/components/icons";
import { MobileHeaderMenu } from "@/components/mobile-header-menu";

/**
 * The theme's faces, loaded for this section only. The width axis is what
 * lets a headline set Tektur condensed.
 */
const tektur = Tektur({ subsets: ["latin"], axes: ["wdth"] });
const kodeMono = Kode_Mono({ subsets: ["latin"] });
const geist = Geist({ subsets: ["latin"] });

/**
 * What the section adds to the site's Facet scope. Preflight names its own
 * mono stack on `code`, `kbd`, `samp` and `pre`, which the font variables
 * never reach, so the scope names the theme's mono there, in the base layer
 * so a utility on the element still wins.
 *
 * Running prose on these pages (ledes, captions, notes) is set in Geist
 * through `facet-prose`: Tektur's cut corners carry headings, labels and
 * controls, and over a paragraph they tire the eye. Geist is loaded rather
 * than left to the system's sans, so the prose reads the same on every OS.
 * That is the site's choice for its docs, not the theme's; the theme sets
 * Tektur for all text.
 */
const facetSectionCss = `@layer base {
  .facet-theme :where(code, kbd, samp, pre) {
    font-family: var(--font-geist-mono);
  }
}
.facet-theme .facet-prose {
  font-family: ${geist.style.fontFamily}, ui-sans-serif, system-ui, sans-serif;
}`;

const facetScopedCss = [
  getFacetSiteCss(".facet-theme", {
    sans: tektur.style.fontFamily,
    mono: kodeMono.style.fontFamily,
  }),
  facetSectionCss,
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
              items={[docsNavItem]}
              groups={mobileNavGroups}
              sections={groups}
            />
            {/* The mark and the wordmark are one unit, the site's own, and
                lead home. The mark is redrawn in the section's geometry. */}
            <Link
              href="/"
              className="hidden shrink-0 items-center gap-2.5 outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring focus-visible:outline-solid lg:flex"
            >
              <FacetLogoIcon className="size-6 shrink-0" aria-hidden="true" />
              <span className="text-base leading-none font-semibold">
                ericts/ui
              </span>
            </Link>
          </div>
          <div className="flex h-full min-w-0 flex-1 items-center gap-1 px-4 sm:px-6">
            {/* The site's navigation, as on every other page: the section
                restyles the page, not the site, so the way back is where it
                always is. Labels are set in caps, as Facet prints a control. */}
            <nav className="hidden items-center lg:flex">
              <HeaderNavMenu labelClassName="text-[0.8125rem] font-semibold tracking-[0.06em] uppercase" />
            </nav>
            {/* The search opens a field, so it is cut as one: a sunk well
                with the shortcut on Facet keycaps. */}
            <HeaderActions
              searchClassName="border-solid bevel-field bg-muted [--bevel:var(--bevel-sm)] text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:ring-0 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-ring focus-visible:outline-solid dark:bg-muted"
              keyClassName="bevel relative ml-0 h-5 min-w-5 border-0 bg-secondary px-1 font-sans text-[0.625rem] leading-5 font-semibold text-secondary-foreground uppercase shadow-none [--bevel:var(--bevel-xs)]"
            />
          </div>
        </div>
      </header>
      <div className={cn(frameClassName, "flex flex-1")}>
        <aside className="sticky top-14 hidden h-[calc(100dvh-3.5rem)] w-64 shrink-0 [scrollbar-width:thin] overflow-y-auto overscroll-contain border-e bg-sidebar lg:block">
          <FacetSidebar groups={groups} />
        </aside>
        <div className="flex min-w-0 flex-1 flex-col">{children}</div>
      </div>
    </div>
  );
}
