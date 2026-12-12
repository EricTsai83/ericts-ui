import type { ReactNode } from "react";

/**
 * The pair's shared header: one 13px mono line per column, so "try it" and
 * "reference" read as the heads of two columns rather than as captions of
 * their parts. The live head is medium in the foreground and names the one
 * thing to do with the demo ("choose a sample rate"), since the two sides
 * look alike; the reference head is regular and muted, and says the copy
 * is frozen, so the column a reader can use is the one that stands out.
 */
const captionClassName =
  "font-mono whitespace-nowrap text-[0.8125rem] tracking-[0.01em] lowercase";
const liveCaptionClassName = `${captionClassName} font-medium text-foreground`;
const referenceCaptionClassName = `${captionClassName} text-muted-foreground`;

/**
 * The lead demo of a component whose look is the popup it opens: the live
 * demo beside the same popup frozen open, so the first screen shows the
 * component doing its job while the live one stays a click away. The frozen
 * copy is taken out of the tab order and the accessibility tree; it only
 * looks open, and a rule sets it apart from the live one. Each column's head
 * sits on its demo's left edge, so the two heads, triggers and popups start
 * level. The rule stands in the middle with 40px on each side, so both
 * columns give their demo the same width and a scene that fills its column
 * fills it on both sides. `note`, the prop both are shown with, is a muted
 * second line of the reference head, not a footnote on the stage: the heads
 * share one row of the pair's grid, so the live demo still starts level
 * with the reference one under it, and the stage ends under the demos.
 */
export function LeadPair({
  live,
  open,
  action,
  note,
}: {
  live: ReactNode;
  open: ReactNode;
  /** What to do with the live demo, lowercase: "choose a sample rate". */
  action: string;
  note?: ReactNode;
}) {
  return (
    <div className="grid w-full items-start gap-y-8 md:grid-cols-2 md:grid-rows-[auto_auto]">
      <figure className="flex min-w-0 flex-col items-start gap-3 md:row-span-2 md:grid md:grid-rows-subgrid md:justify-items-start md:pe-10">
        <figcaption className={liveCaptionClassName}>
          try it · {action}
        </figcaption>
        {live}
      </figure>
      <figure className="flex min-w-0 flex-col items-start gap-3 max-md:border-t max-md:pt-8 md:row-span-2 md:grid md:grid-rows-subgrid md:justify-items-start md:border-s md:ps-10">
        <figcaption className="flex flex-col gap-1">
          <span className={referenceCaptionClassName}>
            reference · frozen open
          </span>
          {note ? (
            <span className="font-mono text-xs text-pretty text-muted-foreground">
              {note}
            </span>
          ) : null}
        </figcaption>
        <div inert aria-hidden="true" className="w-full">
          {open}
        </div>
      </figure>
    </div>
  );
}
