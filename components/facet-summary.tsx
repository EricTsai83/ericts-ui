import type { ReactNode } from "react";
import { ChevronRight } from "lucide-react";

import { cn } from "@/lib/utils";

/**
 * The summary of a Facet disclosure: a lucide chevron that turns a quarter
 * as the `<details>` opens, in place of the browser's own triangle, and a
 * label set like the page's jump links, mono caps. The parent `<details>`
 * carries `group`.
 */
export function FacetSummary({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <summary
      className={cn(
        "flex w-fit cursor-pointer list-none items-center gap-1.5 font-mono text-xs tracking-[0.08em] text-muted-foreground uppercase outline-none select-none hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring focus-visible:outline-solid [&::-webkit-details-marker]:hidden",
        className,
      )}
    >
      <ChevronRight
        aria-hidden="true"
        className="size-3.5 transition-transform duration-150 ease-out group-open:rotate-90 motion-reduce:transition-none"
      />
      {children}
    </summary>
  );
}
