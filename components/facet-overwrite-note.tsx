import { TriangleAlert } from "lucide-react";

import { facetType } from "@/lib/facet-type";
import { cn } from "@/lib/utils";

/**
 * What to know before installing a Facet component over shadcn's file of
 * the same name: a warning set on the page directly over the install
 * command, never inside its well, so the well holds only what is run. The
 * first line states the risk; the list under it gives the two ways to stay
 * safe, so neither is buried mid-sentence. Its flags are in the mono the
 * command is. One note for every such command, on a component's page and on
 * the home page.
 */
export function FacetOverwriteNote({ className }: { className?: string }) {
  return (
    <div
      role="note"
      className={cn(facetType.body, "flex gap-2 text-foreground", className)}
    >
      {/* On the first line's centre: 23px leading, a 14px mark. */}
      <TriangleAlert
        className="mt-[0.28125rem] size-3.5 shrink-0 text-destructive"
        aria-hidden="true"
      />
      <div className="min-w-0">
        <p>
          <code className="font-mono whitespace-nowrap">--overwrite</code>{" "}
          replaces existing files, and any edits you made to them are lost.
          Before you run it:
        </p>
        <ul className="list-disc pl-4 text-muted-foreground marker:text-muted-foreground/60">
          <li>Commit your changes, or</li>
          <li>
            add <code className="font-mono whitespace-nowrap">--dry-run</code>{" "}
            to list the files it would replace.
          </li>
        </ul>
      </div>
    </div>
  );
}
