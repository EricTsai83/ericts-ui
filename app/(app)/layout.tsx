import type { ReactNode } from "react";
import Link from "next/link";

import { docsNavItem, mobileNavGroups } from "@/lib/navigation";
import { HeaderActions } from "@/components/header-actions";
import { HeaderNavMenu } from "@/components/header-nav-menu";
import { LogoIcon } from "@/components/icons";
import { MobileHeaderMenu } from "@/components/mobile-header-menu";
import { SiteFonts } from "@/components/site-fonts";

export default function AppLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteFonts />
      <header className="sticky top-0 z-40 h-14 border-b bg-background/95 text-foreground shadow-none backdrop-blur supports-backdrop-filter:bg-background/80 dark:shadow-sm">
        <div className="relative flex h-full w-full items-center px-4 sm:px-6">
          <MobileHeaderMenu items={[docsNavItem]} groups={mobileNavGroups} />
          <Link
            href="/"
            className="hidden h-full items-center gap-2 text-sm leading-none font-semibold text-foreground transition-colors hover:text-accent-foreground lg:mr-5 lg:flex lg:min-w-28"
          >
            <LogoIcon className="block size-5 shrink-0" aria-hidden="true" />
            <span className="text-base">ericts/ui</span>
          </Link>
          <nav className="hidden items-center lg:flex">
            <HeaderNavMenu />
          </nav>
          <HeaderActions />
        </div>
      </header>
      <div className="surface-grain flex-1 bg-background">{children}</div>
    </div>
  );
}
