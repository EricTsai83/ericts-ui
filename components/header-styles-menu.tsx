"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CheckIcon } from "lucide-react";

import { styleNavItems } from "@/lib/navigation";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/registry/base/ui/navigation-menu";

type HeaderStylesMenuProps = {
  className?: string;
};

/**
 * The header's Styles entry, built on the registry's own Navigation Menu: the
 * styles that have their own section, with the one being browsed marked
 * active.
 */
export function HeaderStylesMenu({ className }: HeaderStylesMenuProps) {
  const pathname = usePathname();

  return (
    <NavigationMenu align="start" className={className}>
      <NavigationMenuList>
        <NavigationMenuItem value="styles">
          <NavigationMenuTrigger>Styles</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="grid w-72 gap-1">
              {styleNavItems.map((item) => {
                const active =
                  pathname === item.href ||
                  pathname.startsWith(`${item.href}/`);

                return (
                  <li key={item.href}>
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
              })}
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  );
}
