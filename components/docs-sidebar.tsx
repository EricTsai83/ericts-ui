"use client";

import type { ComponentProps } from "react";
import { useTreeContext } from "fumadocs-ui/contexts/tree";
import {
  SidebarProvider,
  SidebarTrigger,
  useSidebar,
  type SidebarProviderProps,
} from "fumadocs-ui/layouts/docs/slots/sidebar";

import { buildDocsGroups, type DocsNavItem } from "@/lib/docs-navigation";
import { cn } from "@/lib/utils";
import { NavLink } from "@/registry/base/ui/nav-link";

export function CustomDocsSidebarProvider(props: SidebarProviderProps) {
  return <SidebarProvider {...props} />;
}

export function CustomDocsSidebarTrigger(props: ComponentProps<"button">) {
  return <SidebarTrigger {...props} />;
}

export function useCustomDocsSidebar() {
  return useSidebar();
}

export function CustomDocsSidebar() {
  const { root } = useTreeContext();
  const groups = buildDocsGroups(root);

  return (
    <aside
      className="sticky top-14 hidden h-[calc(100dvh-3.5rem)] w-(--fd-sidebar-width) shrink-0 justify-self-end overflow-hidden text-foreground [grid-area:sidebar] lg:block"
      aria-label="Documentation sidebar"
    >
      <nav className="flex h-full min-h-0 flex-col gap-9 overflow-y-auto px-4 py-10 text-sm">
        {groups.map((group) => (
          <section key={group.title} className="flex flex-col gap-2">
            <h2 className="mb-1 text-sm font-normal text-muted-foreground">
              {group.title}
            </h2>
            <div className="flex flex-col gap-1">
              {group.items.map((item) => (
                <SidebarLink
                  key={`${group.title}-${item.url}-${String(item.title)}`}
                  item={item}
                />
              ))}
            </div>
          </section>
        ))}
      </nav>
    </aside>
  );
}

function SidebarLink({ item }: { item: DocsNavItem }) {
  return (
    <NavLink
      href={item.url}
      match="exact"
      className={({ isActive }) =>
        cn(
          "self-start rounded-md px-2 py-1.5 text-foreground transition-colors hover:bg-accent hover:text-accent-foreground",
          isActive && "bg-accent font-semibold text-accent-foreground",
          item.disabled && "pointer-events-none opacity-35",
        )
      }
    >
      {item.title}
    </NavLink>
  );
}
