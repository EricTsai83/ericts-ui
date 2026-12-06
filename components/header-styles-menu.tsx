"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu as MenuPrimitive } from "@base-ui/react/menu";
import { CheckIcon, ChevronDownIcon } from "lucide-react";

import { styleNavItems } from "@/lib/navigation";
import { cn } from "@/lib/utils";
import {
  DropdownMenu,
  DropdownMenuContent,
} from "@/components/ui/dropdown-menu";

type HeaderStylesMenuProps = {
  className?: string;
};

/**
 * The header's Styles entry: a menu of the styles that have their own
 * section, with the one being browsed marked as current.
 */
export function HeaderStylesMenu({ className }: HeaderStylesMenuProps) {
  const pathname = usePathname();

  return (
    <DropdownMenu>
      <MenuPrimitive.Trigger
        className={cn(
          "group flex items-center gap-1 rounded-md px-3 py-2 transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none data-popup-open:bg-accent data-popup-open:text-accent-foreground",
          className,
        )}
      >
        Styles
        <ChevronDownIcon
          aria-hidden="true"
          className="size-3.5 text-muted-foreground transition-transform duration-150 group-data-popup-open:rotate-180 motion-reduce:transition-none"
        />
      </MenuPrimitive.Trigger>
      <DropdownMenuContent sideOffset={6} className="w-72">
        {styleNavItems.map((item) => {
          const current =
            pathname === item.href || pathname.startsWith(`${item.href}/`);

          return (
            <MenuPrimitive.LinkItem
              key={item.href}
              closeOnClick
              aria-current={current ? "page" : undefined}
              render={<Link href={item.href} />}
              className="grid grid-cols-[1fr_auto] items-center gap-x-3 rounded-md px-2.5 py-2 text-sm outline-hidden select-none data-highlighted:bg-accent data-highlighted:text-accent-foreground"
            >
              <span className="font-medium">{item.label}</span>
              {current ? (
                <CheckIcon
                  aria-hidden="true"
                  className="row-span-2 size-4 text-muted-foreground"
                />
              ) : null}
              <span className="col-start-1 text-xs text-muted-foreground">
                {item.description}
              </span>
            </MenuPrimitive.LinkItem>
          );
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
