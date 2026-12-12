import { Fragment, type CSSProperties, type ReactNode } from "react";
import { FileCode } from "lucide-react";

import { cn } from "@/lib/utils";
import { FacetCappedCode } from "@/components/facet-capped-code";
import { FacetCodeEdges } from "@/components/facet-code-edges";
import { CopyButton } from "@/registry/base/ui/copy-button";

/**
 * The one code well Facet's section draws, wherever code sits on a page: the
 * install command, a usage snippet, a file to copy. One sunk well, a label on
 * its top lip beside Copy, the code at 13.5px in the mono. A well this long
 * takes the narrow facets so its cast stays a lip, not a slab. It takes no
 * input, so its edge is the border's rather than a field's 3:1 edge: in dark
 * the brighter field edge drew a pale outline round the well and read as a
 * bordered box, where the shaded walls inside the border's edge read as
 * sunk. In the light its shaded walls are paler still: at full strength they
 * ran the length of an 860px block as a grey bracket, the darkest edge on
 * the page; at 0.16 with a cast they still outweighed the demo stage the
 * code documents, so they sit at about half that with no cast, as near the
 * page as the dark well's are. The parts are exported for a
 * well whose top lip holds controls of its own.
 */
/** The code's own type in a well: 13.5px in the mono. */
export const facetCodeType = "font-mono text-[0.84375rem]/[1.6]";

export const facetCodeWell = {
  root: "group/well relative max-w-full min-w-0 bevel-field bg-muted [--bevel:var(--bevel-xs)] not-dark:[--bevel-bottom:oklch(0.2_0.02_268/0.09)] not-dark:[--bevel-cast:transparent] not-dark:[--bevel-right:oklch(0.2_0.02_268/0.07)] [--input:var(--border)]",
  /** 44px, so the 28px Copy sits 8px from its top and bottom. */
  header:
    "flex h-11 items-center gap-2 border-b ps-4 pe-12 font-mono text-xs text-muted-foreground group-has-[[data-wrap-toggle]]/well:pe-24",
  body: `px-4 py-3.5 ${facetCodeType}`,
  copy: "absolute top-2 right-3 z-10 size-7",
} as const;

/**
 * A labelled well of code with a Copy button. `highlighted` is the source
 * already tokenized on the server, set without padding of its own; without
 * it the source is set as plain text. Lines keep their indentation and
 * scroll: a 20px fade on an edge while code is hidden past it says a line
 * runs on, since a phone hides the scrollbar until a drag, and a Wrap
 * toggle beside Copy, shown only then, breaks the lines at the well's width
 * with their continuations hanging under their indent. A well capped by
 * `maxHeightClassName` fades at its foot above a grooved footer tray whose
 * button shows every line. Copy is the one icon key at the lip's far end,
 * the same on every well, Wrap immediately before it; `copyLabel` is its
 * accessible name and says what it copies ("Copy components/ui/button.tsx").
 * A path too long for the lip breaks after a slash onto a second line
 * rather than being cut, since a path cut to its first letters names no
 * file. `lineNumbers` sets each line's number in a gutter
 * before it (hidden while wrapped, where a number would break the hanging
 * indent), and a capped well given a `preview` shows that part of the file
 * until it is expanded, numbered from its `startLine`, so a source file
 * folded to its first import says where in the file it starts; Copy always
 * copies the whole source.
 */
const lineNumberClassName =
  "[counter-reset:line_var(--line-start,0)] [&_.line]:[counter-increment:line] [&_.line]:before:me-[2ch] [&_.line]:before:inline-block [&_.line]:before:w-[3ch] [&_.line]:before:text-end [&_.line]:before:text-muted-foreground/60 [&_.line]:before:content-[counter(line)] in-data-wrapped:[&_.line]:before:hidden";

function Numbered({
  enabled,
  startLine = 1,
  children,
}: {
  enabled: boolean;
  startLine?: number;
  children: ReactNode;
}) {
  if (!enabled) return children;
  return (
    <div
      className={lineNumberClassName}
      style={{ "--line-start": startLine - 1 } as CSSProperties}
    >
      {children}
    </div>
  );
}

export function FacetCodePanel({
  label,
  icon,
  source,
  highlighted,
  copyLabel,
  copyTitle = "Copy code",
  maxHeightClassName,
  preview,
  lineNumbers = false,
  className,
}: {
  label: ReactNode;
  /** Before the label; a file icon unless given. */
  icon?: ReactNode;
  source: string;
  highlighted?: ReactNode;
  copyLabel: string;
  copyTitle?: string;
  maxHeightClassName?: string;
  /** What a capped well shows until expanded, and its first line's number. */
  preview?: { highlighted: ReactNode; startLine: number };
  /** Numbers the lines in a gutter. */
  lineNumbers?: boolean;
  className?: string;
}) {
  return (
    <div className={cn(facetCodeWell.root, className)}>
      <p
        className={cn(
          facetCodeWell.header,
          // Grows to a second line for a long path; one line is 44px tall.
          "h-auto min-h-11 items-start py-3.5",
        )}
      >
        {icon ?? (
          <FileCode
            className="size-3.5 shrink-0 translate-y-px"
            aria-hidden="true"
          />
        )}
        <span className="min-w-0">
          {typeof label === "string" ? breakAfterSlashes(label) : label}
        </span>
      </p>
      <FacetCodeEdges wrappable>
        {maxHeightClassName ? (
          <FacetCappedCode
            lineCount={source.trimEnd().split("\n").length}
            maxHeightClassName={maxHeightClassName}
            folded={
              preview ? (
                <Numbered enabled={lineNumbers} startLine={preview.startLine}>
                  {preview.highlighted}
                </Numbered>
              ) : undefined
            }
          >
            <Numbered enabled={lineNumbers}>
              {highlighted ?? (
                <pre className={facetCodeWell.body}>
                  <code>{source}</code>
                </pre>
              )}
            </Numbered>
          </FacetCappedCode>
        ) : highlighted ? (
          <div
            data-code-scroll=""
            className="[scrollbar-width:thin] overflow-auto"
          >
            {highlighted}
          </div>
        ) : (
          <pre
            data-code-scroll=""
            className={cn(
              "[scrollbar-width:thin] overflow-auto",
              facetCodeWell.body,
            )}
          >
            <code>{source}</code>
          </pre>
        )}
      </FacetCodeEdges>
      <CopyButton
        value={source}
        variant="ghost"
        className={facetCodeWell.copy}
        aria-label={copyLabel}
        title={copyTitle}
      />
    </div>
  );
}

/** A path that may break only after a slash, never inside a name. */
function breakAfterSlashes(path: string) {
  const parts = path.split("/");

  return parts.map((part, index) => (
    <Fragment key={index}>
      <span className="whitespace-nowrap">
        {part}
        {index < parts.length - 1 ? "/" : null}
      </span>
      {index < parts.length - 1 ? <wbr /> : null}
    </Fragment>
  ));
}
