import { Fragment, type ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";

import { highlightFacetWell } from "@/lib/facet-code";
import type { FacetApiPart, FacetDoc } from "@/lib/facet-docs";
import { facetType } from "@/lib/facet-type";
import { getFacetUsageSource } from "@/lib/facet-usage.server";
import { cn } from "@/lib/utils";
import { FacetCodePanel, facetCodeWell } from "@/components/facet-code-panel";
import { facetJumpTargetClassName } from "@/components/facet-page-links";

/**
 * A section of a Facet component page under the demo, titled like
 * Installation at 24px, a step over the 18px specimen rows between them, so
 * the page's major sections stand out from its comparisons. The heading
 * goes straight to its content: a line that was the same on every page was
 * read once and skipped after.
 */
function FacetDocSection({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  const headingId = `${id}-heading`;

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={cn("flex min-w-0 flex-col gap-5", facetJumpTargetClassName)}
    >
      <h2 id={headingId} className="text-2xl font-semibold tracking-tight">
        {title}
      </h2>
      {children}
    </section>
  );
}

/** A PascalCase name in kebab case: `DropdownMenu` as `dropdown-menu`. */
function toKebabCase(name: string) {
  return name.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
}

/** `export function BounceActions` names the file `bounce-actions.tsx`. */
function getUsageFileName(source: string) {
  const name = /export function (\w+)/.exec(source)?.[1];

  return name ? `${toKebabCase(name)}.tsx` : "usage.tsx";
}

/**
 * How the component is used, as code that imports it from the path shadcn's
 * file already has. Tokenized on the server in the site's two Shiki themes,
 * and set in the well's own type: the lines bring their side padding. It
 * folds by the rules every well does (`lib/facet-code-fold.ts`): an import
 * block of 4 lines or more stands as one row that opens it in place, and a
 * file that still runs past the Usage height is cut there over a `show all
 * N lines` row. Copy copies the whole file either way.
 */
export async function FacetUsage({ name }: { name: string }) {
  const source = await getFacetUsageSource(name);

  return (
    <FacetDocSection id="usage" title="Usage">
      <FacetCodePanel
        label={getUsageFileName(source)}
        source={source}
        code={await highlightFacetWell(source, "tsx")}
        fold="usage"
        copyLabel="Copy usage example"
      />
    </FacetDocSection>
  );
}

/** Base UI's page for the primitive a part wraps. */
function getPrimitiveHref(primitive: string) {
  if (primitive === "useRender") {
    return "https://base-ui.com/react/utils/use-render";
  }

  return `https://base-ui.com/react/components/${toKebabCase(primitive.split(".")[0])}`;
}

/**
 * A description with its backticked props, values and variables set as
 * inline code, in the mono the Installation paragraphs set them in.
 */
function withInlineCode(text: string) {
  return text.split(/`([^`]+)`/).map((part, index) =>
    index % 2 === 1 ? (
      <code key={index} className="font-mono text-[0.92em]">
        {part}
      </code>
    ) : (
      part
    ),
  );
}

/**
 * A type's top-level union members, so a long union breaks only before a
 * `|`; pipes inside brackets, parentheses or quotes stay with their member.
 */
function splitUnion(type: string) {
  const members: string[] = [];
  let depth = 0;
  let quote: string | null = null;
  let start = 0;

  for (let index = 0; index < type.length; index += 1) {
    const char = type[index];
    if (quote) {
      if (char === quote) quote = null;
    } else if (char === '"' || char === "'" || char === "`") {
      quote = char;
    } else if ("([{<".includes(char)) {
      depth += 1;
    } else if (")]}>".includes(char) && type[index - 1] !== "=") {
      depth -= 1;
    } else if (char === "|" && depth === 0) {
      members.push(type.slice(start, index).trim());
      start = index + 1;
    }
  }
  members.push(type.slice(start).trim());

  return members.filter(Boolean);
}

/**
 * One part's props in the code panels' sunk well (`facetCodeWell.root`:
 * pale walls and no cast in light, the dark well in dark), under a header
 * bar at the file bar's 44px and 16px inset, the rows parted by the theme's
 * groove at the menus' 60% lip, stopping 16px short of each wall, so the
 * one docs surface outside the material joins it. Its header is the part's
 * name, a heading in Tektur semibold at 16px
 * like every heading, so it reads over the mono prop names it heads; the
 * link to its primitive's props names where they live ("Base UI Button
 * props") and is underlined as a link. A row each in two
 * lines: the name (14px), its type and its default (13px on a 20px line) on
 * the first, the default floated to the right edge of the first line so a
 * column of them can be scanned, and the description under them. A prop
 * with no default holds that column with a muted dash, so the column never
 * reads as a gap.
 *
 * The name and its type share a line at every width, a phone's included:
 * the type is a column of its own beside the name, which only drops under
 * the name when its widest member does not fit there. A long union wraps
 * inside that column, hanging from the type's start, and only before a
 * `|`: a member never breaks inside itself and carries its own `|`, so each
 * wrapped line starts on a separator set under the first member and none is
 * left at the end of the line above. The default floats at the column's
 * end, so continuation lines run on under it. The type is set near the
 * name's ink, so it reads as the row's second fact; only the word "default"
 * is muted.
 */
function FacetApiTable({ part }: { part: FacetApiPart }) {
  return (
    <div className={facetCodeWell.root}>
      <div className="flex min-h-11 flex-wrap items-center justify-between gap-x-4 gap-y-1 border-b px-4 py-2.5">
        <h3 className="text-base font-semibold">{part.part}</h3>
        {part.primitive ? (
          <a
            href={getPrimitiveHref(part.primitive)}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 font-mono text-xs text-muted-foreground underline decoration-muted-foreground/50 underline-offset-4 outline-none hover:text-foreground hover:decoration-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring focus-visible:outline-solid"
          >
            Base UI {part.primitive} props
            <ArrowUpRight className="size-3" aria-hidden="true" />
          </a>
        ) : null}
      </div>
      <dl>
        {part.props.map((prop) => (
          <div
            key={prop.name}
            className="relative flex flex-col gap-1 px-4 py-2.5 not-first:before:pointer-events-none not-first:before:absolute not-first:before:inset-x-4 not-first:before:top-0 not-first:before:h-0.5 not-first:before:bevel-groove not-first:before:[--bevel-groove-lip:60%]"
          >
            <dt className="flex flex-wrap items-baseline gap-x-3 font-mono text-[0.8125rem]/5 text-muted-foreground">
              <code className="text-sm font-semibold text-foreground">
                {prop.name}
              </code>
              {/* The type's column: as wide as the line leaves it, never
                  narrower than its widest member, so it wraps to the next
                  line whole rather than overflow beside the name. */}
              <span className="flow-root min-w-min flex-[1_1_0]">
                {prop.default ? (
                  <span className="float-right ms-4 whitespace-nowrap">
                    default{" "}
                    <code className="text-foreground">{prop.default}</code>
                  </span>
                ) : (
                  <span className="float-right ms-4 text-muted-foreground/60">
                    <span aria-hidden="true">—</span>
                    <span className="sr-only">no default</span>
                  </span>
                )}
                <code className="min-w-0 break-words text-foreground/80">
                  {splitUnion(prop.type).map((member, index) => (
                    <Fragment key={index}>
                      {index > 0 ? " " : null}
                      <span
                        className={cn(
                          member.length <= 40 &&
                            "inline-block whitespace-nowrap",
                        )}
                      >
                        {index > 0 ? "| " : null}
                        {member}
                      </span>
                    </Fragment>
                  ))}
                </code>
              </span>
            </dt>
            <dd className={cn(facetType.body, "text-foreground/80")}>
              {withInlineCode(prop.description)}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

/**
 * What the file adds over Base UI, part by part: the variants and sizes it
 * defines and the props it gives a default or reads. The rest of each part's
 * props are its primitive's, linked from the part's header.
 */
export function FacetApiReference({ doc }: { doc: FacetDoc }) {
  return (
    <FacetDocSection id="api" title="API">
      <div className="grid min-w-0 gap-4">
        {doc.api.map((part) => (
          <FacetApiTable key={part.part} part={part} />
        ))}
      </div>
    </FacetDocSection>
  );
}
