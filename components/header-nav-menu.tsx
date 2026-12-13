"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CheckIcon } from "lucide-react";

import { docsNavItem, motionNav, stylesNav } from "@/lib/navigation";
import { cn } from "@/lib/utils";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/registry/base/ui/navigation-menu";

type HeaderNavMenuProps = {
  className?: string;
  /** Sets the top-level labels in a section's own type. */
  labelClassName?: string;
};

type NavEntry = { href: string; label: string; description: string };

function isCurrent(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

/**
 * The header's navigation, built on the registry's own Navigation Menu: Docs,
 * then the site's two lines side by side. Each panel opens with one sentence
 * on what the line is, so Motion and Styles read as two kinds of thing rather
 * than two lists of the same kind, and the page being browsed is checked.
 * Inside a style's own section, Styles carries a short tick under its label,
 * as the sidebar marks its page, so a page whose components share their
 * names with the Motion line still says which line it belongs to.
 */
export function HeaderNavMenu({
  className,
  labelClassName,
}: HeaderNavMenuProps) {
  const pathname = usePathname();

  return (
    <NavigationMenu align="start" className={className}>
      <NavigationMenuList className="gap-1">
        <NavigationMenuItem>
          <NavigationMenuLink
            active={isCurrent(pathname, docsNavItem.href)}
            render={<Link href={docsNavItem.href} />}
            className={cn(
              navigationMenuTriggerStyle(),
              "leading-normal data-active:bg-transparent",
              labelClassName,
            )}
          >
            {docsNavItem.label}
          </NavigationMenuLink>
        </NavigationMenuItem>
        {[motionNav, stylesNav].map((line) => (
          <NavigationMenuItem key={line.label} value={line.label}>
            <NavigationMenuTrigger
              data-current={
                line === stylesNav &&
                line.items.some((item) => isCurrent(pathname, item.href))
                  ? ""
                  : undefined
              }
              className={cn(
                "relative data-current:after:absolute data-current:after:bottom-0.5 data-current:after:left-3 data-current:after:h-0.5 data-current:after:w-3 data-current:after:bg-primary",
                labelClassName,
              )}
            >
              {line.label}
            </NavigationMenuTrigger>
            <NavigationMenuContent>
              <div className="w-80">
                {"description" in line ? (
                  <p className="px-3 pt-2 pb-1.5 text-xs leading-snug text-muted-foreground">
                    {line.description}
                  </p>
                ) : null}
                <ul className="grid gap-1">
                  {line.items.map((item: NavEntry) => (
                    <NavItem
                      key={item.href}
                      item={item}
                      active={isCurrent(pathname, item.href)}
                    />
                  ))}
                </ul>
              </div>
            </NavigationMenuContent>
          </NavigationMenuItem>
        ))}
      </NavigationMenuList>
    </NavigationMenu>
  );
}

function NavItem({ item, active }: { item: NavEntry; active: boolean }) {
  return (
    <li>
      <NavigationMenuLink
        active={active}
        closeOnClick
        render={<Link href={item.href} />}
        className="grid grid-cols-[1fr_auto] items-center gap-x-3 gap-y-1"
      >
        <span className="font-medium">{item.label}</span>
        {active ? (
          <CheckIcon
            aria-hidden="true"
            className="row-span-2 text-muted-foreground"
          />
        ) : null}
        <span className="col-start-1 text-xs leading-snug text-muted-foreground">
          {item.description}
        </span>
      </NavigationMenuLink>
    </li>
  );
}
