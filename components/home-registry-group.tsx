import { ArrowRight } from "lucide-react";

import { DemoPreloadLink } from "@/components/demo-preload-link";

/**
 * The index pages' padding, shared so the page switcher's bar lines up with
 * the page under it.
 */
export const homeIndexPaddingClassName =
  "px-5 py-8 sm:px-8 sm:py-10 lg:px-10 lg:py-10 xl:px-12";

/** The horizontal half of the padding, for the switcher's bar. */
export const homeIndexInlinePaddingClassName = "px-5 sm:px-8 lg:px-10 xl:px-12";

export type HomeRegistryIndexItem = {
  name: string;
  title: string;
  href: string;
};

export type HomeRegistryIndexGroup = {
  /** A semantic category inside one registry kind. */
  label: string;
  description: string;
  items: HomeRegistryIndexItem[];
};

/**
 * One category of the index: a numbered, ruled heading over its items. The
 * Styles page lists a style's components with it too, so both pages of the
 * index read the same way. Set it inside a `columns-*` flow.
 */
export function HomeRegistryGroup({
  group,
  groupIndex,
  idPrefix,
}: {
  group: HomeRegistryIndexGroup;
  groupIndex: number;
  /** Keeps heading ids unique across every list on the page. */
  idPrefix: string;
}) {
  const headingId = `${idPrefix}-chapter-${groupIndex + 1}`;

  return (
    <section
      aria-labelledby={headingId}
      className="mb-9 break-inside-avoid last:mb-0"
    >
      {/*
       * Uppercase and a step *smaller* than the items it labels. A category is
       * signposting, not content, so sizing it above the titles — as a plain
       * `text-base` heading did — made the eye read the taxonomy first and the
       * registry second. Letterspacing carries the emphasis instead of size.
       *
       * Its rule is what gives each column a left-to-right edge to hang from,
       * so the gutter beside a two-word title reads as margin rather than as
       * space the layout failed to fill.
       */}
      <h4
        id={headingId}
        className="flex items-center gap-2.5 border-b border-border/60 pb-2 text-[13px] font-semibold tracking-[0.07em] uppercase"
      >
        <span className="font-mono text-[11px] font-normal text-muted-foreground tabular-nums">
          {String(groupIndex + 1).padStart(2, "0")}
        </span>
        <span className="min-w-0 truncate">{group.label}</span>
      </h4>

      <p className="mt-2 mb-2.5 text-xs leading-5 text-muted-foreground">
        {group.description}
      </p>

      <ol className="flex flex-col">
        {group.items.map((item) => (
          <li key={item.name} className="min-w-0">
            <DemoPreloadLink
              name={item.name}
              href={item.href}
              className="group -mx-2 flex min-h-8 items-center gap-3 rounded-md px-2 text-sm leading-5 text-foreground transition-colors duration-150 hover:bg-background/70 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
            >
              <span className="min-w-0 shrink truncate">{item.title}</span>
              {/*
               * `ml-auto` puts the arrow on the row's trailing edge, which the
               * row's `-mx-2 px-2` lands exactly under the right terminus of the
               * category heading's rule — so the whole column shares one right
               * margin. It keeps its slot in flow at rest and only fades in,
               * so revealing it cannot reflow the row.
               */}
              <ArrowRight
                aria-hidden="true"
                className="ml-auto size-3.5 shrink-0 text-muted-foreground opacity-0 transition-opacity duration-150 group-hover:opacity-100"
              />
            </DemoPreloadLink>
          </li>
        ))}
      </ol>
    </section>
  );
}
