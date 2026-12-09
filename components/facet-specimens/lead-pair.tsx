import type { ReactNode } from "react";

const captionClassName =
  "font-mono text-[0.8125rem] tracking-[0.01em] text-muted-foreground lowercase";

/**
 * The lead demo of a component whose look is the popup it opens: the live
 * demo beside the same popup frozen open, so the first screen shows the
 * component doing its job while the live one stays a click away. The frozen
 * copy is taken out of the tab order and the accessibility tree; it only
 * looks open, and a rule sets it apart from the live one. Each column's caption sits on its demo's left edge.
 */
export function LeadPair({ live, open }: { live: ReactNode; open: ReactNode }) {
  return (
    <div className="grid w-full items-start gap-x-10 gap-y-8 md:grid-cols-2">
      <figure className="flex min-w-0 flex-col items-start gap-3">
        <figcaption className={captionClassName}>live · try it</figcaption>
        {live}
      </figure>
      <figure className="flex min-w-0 flex-col items-start gap-3 max-md:border-t max-md:pt-8 md:border-s md:ps-10">
        <figcaption className={captionClassName}>open · reference</figcaption>
        <div inert aria-hidden="true">
          {open}
        </div>
      </figure>
    </div>
  );
}
