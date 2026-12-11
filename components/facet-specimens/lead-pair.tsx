import type { ReactNode } from "react";

/**
 * The pair's shared header: one 13px medium mono line per column, in the
 * foreground, so "try it" and "reference" read as the heads of two columns
 * rather than as captions of their parts.
 */
const captionClassName =
  "flex flex-wrap items-baseline gap-x-2 font-mono text-[0.8125rem] font-medium tracking-[0.01em] text-foreground lowercase";

/**
 * The lead demo of a component whose look is the popup it opens: the live
 * demo beside the same popup frozen open, so the first screen shows the
 * component doing its job while the live one stays a click away. The frozen
 * copy is taken out of the tab order and the accessibility tree; it only
 * looks open, and a rule sets it apart from the live one. Each column's head
 * sits on its demo's left edge; `openNote` adds, muted after the reference's
 * head, a prop the frozen copy is shown with.
 */
export function LeadPair({
  live,
  open,
  openNote,
}: {
  live: ReactNode;
  open: ReactNode;
  openNote?: ReactNode;
}) {
  return (
    <div className="grid w-full items-start gap-x-10 gap-y-8 md:grid-cols-2">
      <figure className="flex min-w-0 flex-col items-start gap-3">
        <figcaption className={captionClassName}>try it · live</figcaption>
        {live}
      </figure>
      <figure className="flex min-w-0 flex-col items-start gap-3 max-md:border-t max-md:pt-8 md:border-s md:ps-10">
        <figcaption className={captionClassName}>
          reference · open
          {openNote ? (
            <span className="font-normal text-muted-foreground normal-case">
              {openNote}
            </span>
          ) : null}
        </figcaption>
        <div inert aria-hidden="true">
          {open}
        </div>
      </figure>
    </div>
  );
}
