import { TriangleAlert } from "lucide-react";

import { facetType } from "@/lib/facet-type";
import { cn } from "@/lib/utils";

/**
 * What to know before installing a Facet component over shadcn's file of
 * the same name: a warning line set on the page directly over the install
 * command, never inside its well, so the well holds only what is run. Its
 * flags are in the mono the command is. One sentence for every such
 * command, on a component's page and on the home page.
 */
export function FacetOverwriteNote({ className }: { className?: string }) {
  return (
    <p className={cn(facetType.body, "flex gap-2 text-foreground", className)}>
      {/* On the first line's centre: 23px leading, a 14px mark. */}
      <TriangleAlert
        className="mt-[0.28125rem] size-3.5 shrink-0 text-destructive"
        aria-hidden="true"
      />
      <span className="min-w-0">
        <code className="font-mono whitespace-nowrap">--overwrite</code>{" "}
        replaces the files, and edits made to them are lost: commit first, or
        add <code className="font-mono whitespace-nowrap">--dry-run</code> to
        list them.
      </span>
    </p>
  );
}
