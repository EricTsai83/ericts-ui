import type { ReactNode } from "react";
import Link from "next/link";

import { primaryNavItems, styleNavItems } from "@/lib/navigation";
import { HeaderActions } from "@/components/header-actions";
import { HeaderStylesMenu } from "@/components/header-styles-menu";
import { LogoIcon } from "@/components/icons";
import { MobileHeaderMenu } from "@/components/mobile-header-menu";
import { SiteFonts } from "@/components/site-fonts";

export default function AppLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteFonts />
      <header className="sticky top-0 z-40 h-14 border-b bg-background/95 text-foreground shadow-none backdrop-blur supports-backdrop-filter:bg-background/80 dark:shadow-sm">
        <div className="relative flex h-full w-full items-center px-4 sm:px-6">
          <MobileHeaderMenu items={primaryNavItems} styles={styleNavItems} />
          <Link
            href="/"
            className="hidden h-full items-center gap-2 text-sm leading-none font-semibold text-foreground transition-colors hover:text-accent-foreground lg:mr-5 lg:flex lg:min-w-28"
          >
            <LogoIcon className="block size-5 shrink-0" aria-hidden="true" />
            <span className="text-base">ericts/ui</span>
          </Link>
          <nav className="hidden items-center gap-1 text-sm font-medium text-foreground lg:flex">
            {primaryNavItems.map((item) => (
              <Link
                key={`${item.href}-${item.label}`}
                href={item.href}
                className="rounded-md px-3 py-2 transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
              >
                {item.label}
              </Link>
            ))}
            <HeaderStylesMenu />
          </nav>
          <HeaderActions />
        </div>
      </header>
      <div className="surface-grain flex-1 bg-background">{children}</div>
    </div>
  );
}
