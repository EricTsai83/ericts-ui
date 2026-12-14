import { TriangleAlert } from "lucide-react";

import type { RegistryItem } from "@/lib/registry";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

/**
 * What a page's header adds under the description: the work the item was
 * designed with reference to, and a warning when it runs only on the
 * Next.js App Router.
 */
export function RegistryItemDetails({
  item,
  isNextJsOnly,
}: {
  item: RegistryItem;
  isNextJsOnly: boolean;
}) {
  const references = item.meta?.references ?? [];

  return (
    <>
      {references.length > 0 ? (
        <div className="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-sm text-muted-foreground">
          <span>Designed with reference to</span>
          {references.map((reference) => (
            <a
              key={reference.href}
              href={reference.href}
              target="_blank"
              rel="noreferrer"
              className="font-medium text-foreground underline decoration-border underline-offset-4 transition-colors hover:decoration-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
            >
              {reference.label}
            </a>
          ))}
        </div>
      ) : null}
      {isNextJsOnly ? (
        <Alert variant="warning" className="mt-1">
          <TriangleAlert aria-hidden="true" />
          <AlertTitle>Next.js App Router only</AlertTitle>
          <AlertDescription>
            Built on <code>next/link</code> and <code>next/navigation</code>.
            Not compatible with the Pages Router or other frameworks.
          </AlertDescription>
        </Alert>
      ) : null}
    </>
  );
}
