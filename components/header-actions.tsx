"use client";

import { Fragment, type ReactNode } from "react";
import { useSearchContext } from "fumadocs-ui/contexts/search";
import { Search } from "lucide-react";

import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import { GitHubIcon } from "@/components/icons";
import { ThemeModeToggle } from "@/components/theme-mode-toggle";

export function HeaderActions({
  searchClassName,
  renderKey,
}: {
  /** Classes for the search button, for a section cut in its own style. */
  searchClassName?: string;
  /** Sets each key of the search shortcut, for a section with its own keys. */
  renderKey?: (key: ReactNode) => ReactNode;
} = {}) {
  const { enabled, hotKey, setOpenSearch } = useSearchContext();

  return (
    <div className="ml-auto flex min-w-0 items-center gap-2">
      {enabled ? (
        <>
          <button
            type="button"
            data-search-full=""
            className={cn(
              "relative hidden h-8 w-full items-center justify-start gap-2 rounded-lg border-none bg-muted px-3 text-left text-sm font-normal text-foreground shadow-none transition-colors hover:bg-muted/50 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none md:inline-flex md:w-48 lg:w-40 xl:w-64 dark:bg-card",
              searchClassName,
            )}
            onClick={() => setOpenSearch(true)}
          >
            <Search
              className="size-4 shrink-0 text-foreground"
              aria-hidden="true"
            />
            <span className="truncate">search...</span>
            {hotKey.length > 0 ? (
              <span className="ml-auto hidden items-center gap-1 text-[0.7rem] text-muted-foreground lg:inline-flex">
                {hotKey.map((key, index) =>
                  renderKey ? (
                    <Fragment key={index}>{renderKey(key.display)}</Fragment>
                  ) : (
                    <kbd
                      key={index}
                      className={cn(
                        "min-w-4 rounded border bg-background px-1 text-center font-mono leading-4 shadow-sm",
                        index > 0 && "-ml-0.5",
                      )}
                    >
                      {key.display}
                    </kbd>
                  ),
                )}
              </span>
            ) : null}
          </button>
          <HeaderActionSeparator className="hidden md:block" />
          {/* Below md the full field has no room, so the same search opens
              from an icon key beside GitHub. */}
          <button
            type="button"
            aria-label="Search"
            title="Search"
            className={cn(
              buttonVariants({ variant: "ghost", size: "icon" }),
              "md:hidden",
            )}
            onClick={() => setOpenSearch(true)}
          >
            <Search aria-hidden="true" />
          </button>
        </>
      ) : null}
      <a
        href="https://github.com/EricTsai83/ericts-ui"
        target="_blank"
        rel="noreferrer"
        aria-label="Open GitHub repository"
        title="Open GitHub repository"
        className={buttonVariants({ variant: "ghost", size: "icon" })}
      >
        <GitHubIcon aria-hidden="true" />
      </a>
      <HeaderActionSeparator />
      <ThemeModeToggle />
    </div>
  );
}

function HeaderActionSeparator({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn("h-4 w-px shrink-0 bg-foreground/15", className)}
    />
  );
}
