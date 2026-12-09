import type { ReactNode } from "react";
import { highlight } from "fumadocs-core/highlight";
import { ArrowUpRight } from "lucide-react";

import type { FacetApiPart, FacetDoc } from "@/lib/facet-docs";
import { facetType } from "@/lib/facet-type";
import { cn } from "@/lib/utils";
import { FacetCodePanel } from "@/components/facet-code-panel";

/**
 * A section of a Facet component page under the demo, titled like
 * Installation: one more section of the sheet, so the sheet's heading size.
 */
function FacetDocSection({
  id,
  title,
  description,
  children,
}: {
  id: string;
  title: string;
  description: ReactNode;
  children: ReactNode;
}) {
  const headingId = `${id}-heading`;

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className="flex min-w-0 scroll-mt-14 flex-col gap-5"
    >
      <div className="flex max-w-3xl flex-col gap-2">
        <h2 id={headingId} className="text-xl font-semibold tracking-tight">
          {title}
        </h2>
        <p className={cn(facetType.body, "max-w-[68ch] text-muted-foreground")}>
          {description}
        </p>
      </div>
      {children}
    </section>
  );
}

/** `export function BounceActions` names the file `bounce-actions.tsx`. */
function getUsageFileName(source: string) {
  const name = /export function (\w+)/.exec(source)?.[1];

  return name
    ? `${name.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase()}.tsx`
    : "usage.tsx";
}

/**
 * How the component is used, as code that imports it from the path shadcn's
 * file already has. Tokenized on the server in the site's two Shiki themes,
 * and set in the well's own type: the lines bring their side padding.
 */
export async function FacetUsage({ doc }: { doc: FacetDoc }) {
  const source = doc.usage.trimEnd();
  const highlighted = await highlight(source, {
    lang: "tsx",
    defaultColor: false,
    components: {
      pre: ({ className, ...props }) => (
        <pre
          {...props}
          className={cn(
            className,
            "w-max min-w-full py-3.5 font-mono text-[0.84375rem]/[1.6]",
          )}
        />
      ),
    },
  });

  return (
    <FacetDocSection
      id="usage"
      title="Usage"
      description="It imports from the path shadcn's file already has, so code written for shadcn's component reads the same."
    >
      <FacetCodePanel
        label={getUsageFileName(source)}
        source={source}
        highlighted={highlighted}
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

  const component = primitive
    .split(".")[0]
    .replace(/([a-z0-9])([A-Z])/g, "$1-$2")
    .toLowerCase();

  return `https://base-ui.com/react/components/${component}`;
}

function FacetApiTable({ part }: { part: FacetApiPart }) {
  return (
    <div className="min-w-0 border bg-background">
      <div className="flex min-h-11 flex-wrap items-center justify-between gap-x-4 gap-y-1 border-b bg-card px-4 py-2">
        <h3 className="font-mono text-sm font-medium">{part.part}</h3>
        {part.primitive ? (
          <a
            href={getPrimitiveHref(part.primitive)}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 font-mono text-xs text-muted-foreground decoration-border underline-offset-4 outline-none hover:text-foreground hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring focus-visible:outline-solid"
          >
            + {part.primitive} props
            <ArrowUpRight className="size-3" aria-hidden="true" />
          </a>
        ) : null}
      </div>
      <dl className="divide-y">
        {part.props.map((prop) => (
          <div key={prop.name} className="flex flex-col gap-1.5 px-4 py-3.5">
            <dt className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5">
              <code className="font-mono text-[0.84375rem] font-medium text-foreground">
                {prop.name}
              </code>
              {prop.default ? (
                <span className="font-mono text-xs text-muted-foreground">
                  default{" "}
                  <code className="text-foreground">{prop.default}</code>
                </span>
              ) : null}
            </dt>
            <dd className="flex flex-col gap-1">
              <code className="font-mono text-xs/5 break-words text-muted-foreground">
                {prop.type}
              </code>
              <span className={cn(facetType.body, "text-foreground/80")}>
                {prop.description}
              </span>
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
    <FacetDocSection
      id="api"
      title="API"
      description="The props this file adds or gives a default. Every part also takes the props of the Base UI primitive it wraps."
    >
      <div className="grid min-w-0 gap-4">
        {doc.api.map((part) => (
          <FacetApiTable key={part.part} part={part} />
        ))}
      </div>
    </FacetDocSection>
  );
}
