import type { ReactNode } from "react";

/**
 * The pair's shared header: one 13px medium mono line per column, in the
 * foreground, so "try it" and "reference" read as the heads of two columns
 * rather than as captions of their parts.
 */
const captionClassName =
  "font-mono whitespace-nowrap text-[0.8125rem] font-medium tracking-[0.01em] text-foreground lowercase";

/**
 * The lead demo of a component whose look is the popup it opens: the live
 * demo beside the same popup frozen open, so the first screen shows the
 * component doing its job while the live one stays a click away. The frozen
 * copy is taken out of the tab order and the accessibility tree; it only
 * looks open, and a rule sets it apart from the live one. Each column's head
 * sits on its demo's left edge on one line, so the two heads, triggers and
 * popups start level, and both columns give their demo the same width, so
 * a scene that fills its column fills it on both sides; `note`, a prop both are shown with, is one muted line
 * under the pair rather than a second line on one head.
 */
export function LeadPair({
  live,
  open,
  note,
}: {
  live: ReactNode;
  open: ReactNode;
  note?: ReactNode;
}) {
  return (
    <div className="flex w-full flex-col gap-6">
      <div className="grid w-full items-start gap-x-10 gap-y-8 md:grid-cols-2">
        <figure className="flex min-w-0 flex-col items-start gap-3">
          <figcaption className={captionClassName}>try it · live</figcaption>
          {live}
        </figure>
        <figure className="flex min-w-0 flex-col items-start gap-3 max-md:border-t max-md:pt-8 md:border-s md:ps-10">
          <figcaption className={captionClassName}>reference · open</figcaption>
          <div inert aria-hidden="true" className="w-full">
            {open}
          </div>
        </figure>
      </div>
      {note ? (
        <p className="font-mono text-xs text-muted-foreground">{note}</p>
      ) : null}
    </div>
  );
}
