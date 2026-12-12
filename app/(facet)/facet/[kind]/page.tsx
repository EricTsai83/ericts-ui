import type { ComponentType } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowDown, ArrowRight } from "lucide-react";

import { getFacetShape } from "@/lib/facet-shape.server";
import { facetType } from "@/lib/facet-type";
import { getRegistryItem } from "@/lib/registry";
import { getStaticRegistryBrowseModel } from "@/lib/registry-browse.server";
import { getRegistryDisplayItems } from "@/lib/registry-display";
import {
  getRegistryKindFromSegment,
  getRegistryKindSegment,
  registryKindSegments,
  type RegistryKind,
} from "@/lib/registry-kind";
import { registryStyleSurfaces } from "@/lib/registry-style-surfaces";
import { cn } from "@/lib/utils";
import { OpenDialog } from "@/components/facet-specimens/dialog";
import { OpenDropdownMenu } from "@/components/facet-specimens/dropdown-menu";
import { ShortcutSheet } from "@/components/facet-specimens/kbd";
import { OpenPopoverMeasure } from "@/components/facet-specimens/popover";
import { OpenBitDepthSelect } from "@/components/facet-specimens/select";
import { OpenToasts } from "@/components/facet-specimens/sonner";
import {
  OpenTooltip,
  OpenTooltipBar,
} from "@/components/facet-specimens/tooltip";
import {
  Cell,
  CellGrid,
  framedJumpListClassName,
  FramedPageHeader,
  framedPageLinkClassName,
  PagePager,
} from "@/components/framed-page";
import { RegistryPreview } from "@/components/registry-preview";

type PageProps = {
  params: Promise<{
    kind: string;
  }>;
};

const kindTitles = {
  component: "Components",
  hook: "Hooks",
  block: "Blocks",
} as const satisfies Record<RegistryKind, string>;

/**
 * Items whose look is the popup they open. A grid can't hold several open at
 * once, and closed they read as a row of buttons, so their cells show the
 * popup frozen open, from the same class recipe as the live one; the demo
 * on their page is the live one.
 */
const openSpecimens: Partial<Record<string, ComponentType>> = {
  "facet-dialog": FilledOpenDialog,
  "facet-dropdown-menu": TakeRowDropdownMenu,
  "facet-popover": OpenPopoverMeasure,
  "facet-select": OpenBitDepthSelect,
  "facet-sonner": OpenToasts,
  "facet-tooltip": OpenTooltip,
};

/**
 * What a wide cell's stage shows in place of the cell demo, for items whose
 * demo is a few small parts: a stage three fifths of the row left a lone
 * tooltip or four keycaps adrift, so the wide stage gets a fuller scene from
 * the item's own page.
 */
const wideSpecimens: Partial<Record<string, ComponentType>> = {
  "facet-kbd": ShortcutSheet,
  "facet-tooltip": OpenTooltipBar,
};

/**
 * Frozen popups that fill their stage edge to edge and so have no height of
 * their own: their stage holds a fixed height. Every other frozen popup
 * sizes its stage, 32px above it and 32px below, so the popup hanging under
 * its trigger fills the stage between the caption and the stage's end.
 */
const fillOpenSpecimens = { "facet-dialog": true } as const;

/** The dialog's scrim covers its stage edge to edge, as it covers a page, the tile centred on it. */
function FilledOpenDialog() {
  return <OpenDialog fill />;
}

/** The menu hung from a Take 7 row on the cell's measure, as the live demo's card opens it. */
function TakeRowDropdownMenu() {
  return <OpenDropdownMenu trigger="row" />;
}

export const dynamic = "error";
export const dynamicParams = false;

/** Only the kinds Facet has items of, so the rest stay 404s. */
export function generateStaticParams() {
  return registryKindSegments
    .filter((segment) => {
      const kind = getRegistryKindFromSegment(segment);

      return kind && getRegistryDisplayItems(kind, "facet").length > 0;
    })
    .map((segment) => ({ kind: segment }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { kind: segment } = await params;
  const kind = getRegistryKindFromSegment(segment);

  if (!kind) {
    return {};
  }

  return {
    title: `Facet ${kindTitles[kind]}`,
    description: `Every ${getRegistryKindSegment(kind).replace(/s$/, "")} in the Facet style.`,
  };
}

export default async function FacetKindPage({ params }: PageProps) {
  const { kind: segment } = await params;
  const kind = getRegistryKindFromSegment(segment);

  if (!kind) {
    notFound();
  }

  // One band per category, in taxonomy order, each heading named once so the
  // cells under it don't repeat it.
  const groups = getStaticRegistryBrowseModel(kind, "facet").groups.flatMap(
    (group) => {
      const items = group.items.flatMap((entry) => {
        const item = getRegistryItem(entry.name);

        return item ? [item] : [];
      });

      return items.length > 0 ? [{ label: group.label, items }] : [];
    },
  );
  const items = groups.flatMap((group) => group.items);
  const first = items[0];

  return (
    <main className="flex flex-1 flex-col">
      {/* The header and the pager keep the 48px gutter every other Facet
          page's header starts on, so the masthead holds still between
          pages; the category titles take the cells' 32px inset, so each
          starts on the line the cell names under it do. */}
      <FramedPageHeader
        eyebrow={`Facet · ${items.length} ${kindTitles[kind].toLowerCase()}`}
        title={kindTitles[kind]}
        description="The shadcn components you know, cut as Facet tiles. Same props, same parts; each installs on its own and brings the Facet theme with it."
      >
        {/* One jump per category, so the index works as a lookup as well as
            a gallery. */}
        <nav aria-label="Categories">
          <ul className={framedJumpListClassName}>
            {groups.map((group) => (
              <li key={group.label}>
                <a
                  href={`#${groupId(group.label)}`}
                  className={cn(framedPageLinkClassName, "min-h-8")}
                >
                  <ArrowDown className="size-3.5" aria-hidden="true" />
                  {group.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </FramedPageHeader>

      {groups.map((group) => {
        const sectionId = groupId(group.label);
        const headingId = `${sectionId}-heading`;

        return (
          <section
            key={group.label}
            id={sectionId}
            aria-labelledby={headingId}
            className="scroll-mt-14 border-b"
          >
            {/* A category is a section heading, so it is set in Tektur like
                every heading, at 28px on a 32px line, 14px above and below
                it, a clear step over the cells' 20px names, which the band's
                tint and full width rank it over too; its count is a reading,
                in the muted mono of a specimen's caption. Dark takes the
                whole muted step, 0.022 L over the page, since 60% of it
                vanished there; light keeps 60%. */}
            <h2
              id={headingId}
              className="flex items-baseline gap-3 border-b bg-muted/60 px-4 py-3.5 text-[1.75rem]/8 font-semibold tracking-tight text-foreground sm:px-8 dark:bg-muted"
            >
              {group.label}
              <span className="font-mono text-[0.8125rem]/5 font-normal tracking-[0.01em] text-muted-foreground tabular-nums">
                {String(group.items.length).padStart(2, "0")}
              </span>
            </h2>
            <CellGrid listClassName="md:grid-cols-2">
              {group.items.map((item, index) => (
                <FacetItemCell
                  key={item.name}
                  name={item.name}
                  title={item.title ?? item.name}
                  description={item.description}
                  href={item.href}
                  wide={
                    group.items.length % 2 === 1 &&
                    index === group.items.length - 1
                  }
                />
              ))}
            </CellGrid>
          </section>
        );
      })}

      <PagePager
        label="Facet pages"
        previous={{ href: "/facet", label: "Introduction" }}
        next={
          first
            ? {
                href: first.href,
                label: stripStylePrefix(first.title ?? first.name),
              }
            : undefined
        }
      />
    </main>
  );
}

/** The anchor of a category's section, linked from the header. */
function groupId(label: string) {
  return `group-${label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
}

function stripStylePrefix(title: string) {
  return title.replace(/^Facet /, "");
}

/**
 * Every cell has one anatomy: the name and its description over a stage
 * on the same
 * faint grid the item's own page draws its demo on, the demo centered 32px
 * in from its edges. The name, at 20px, is the strongest type in the cell
 * and the first thing in it, so a scan down the page reads names, and finds
 * one, before it reads demos. Two cells side by side share a caption row
 * and a stage row (a subgrid over the list's rows), so their captions are
 * as tall as the taller one and their stages start level with no space
 * held for a second line neither has; a cell alone in its row, on one
 * column, sizes to its own caption. Caption and stage share the stage's 32px
 * side inset. A control's stage pads 20px over its demo and 44px under it,
 * so with the caption's 20px foot the demo sits 40px under the caption's
 * last line and 44px over the cell's rule, optically centred between them
 * rather than dropped toward the rule. A stage is at least one height for
 * controls; a popup frozen open sets its own, 32px above it and 32px
 * below, and the frozen dialog, which fills its stage, a fixed taller one. Each stage stretches to its row, so
 * the stages of a row end on one line. In a live cell only the caption is
 * the link: the demo stays usable, and hovering the link lights the whole
 * cell so the target still reads as one. A cell whose stage is a popup
 * frozen open notes "frozen open" beside its name, in the mono, so a reader
 * knows before clicking it that it will not answer; its picture does nothing
 * of its own, so the whole cell is the link (the title's link stretched over
 * the frozen stage), one tab stop with its focus ring on the cell's edge,
 * and it keeps its face under the pointer, as a raised tile does.
 *
 * A category with an odd count ends on a `wide` cell spanning the row, so
 * no half row is left empty. Where the row is two cells wide it sets its
 * stage beside its caption, three fifths to two, rather than under it: a
 * stage the width of the row left its few controls adrift in it, far from
 * its caption. The caption top-aligns on the stage's 32px inset; a rule ends the stage, so its grid meets an edge
 * rather than stopping in the open. It gives the component's shape in one
 * muted mono line, `6 variants · 8 sizes`, read from its registry file
 * (`getFacetShape`) so it stays true: the wide caption has the room, and
 * the line says what the one scene beside it leaves out. Beside the stage
 * that line sits on the cell's bottom inset, 32px up, so the caption column
 * frames the stage top and bottom, and every wide stage is at least 275px,
 * the tallest wide scene (Tabs', 211px) inside the inset, so the line lands
 * there in each and the open run between description and shape line is one
 * length across the wide cells; on one
 * column it follows the
 * description, and the cell is a cell like any other.
 */
function FacetItemCell({
  name,
  title,
  description,
  href,
  wide = false,
}: {
  name: string;
  title: string;
  description?: string;
  href: string;
  wide?: boolean;
}) {
  const WideSpecimen = wide ? wideSpecimens[name] : undefined;
  const shape = wide ? getFacetShape(name) : "";
  const OpenSpecimen = WideSpecimen ?? openSpecimens[name];
  const fillStage = !WideSpecimen && name in fillOpenSpecimens;
  const frozen = name in openSpecimens;

  return (
    <Cell
      className={cn(
        !frozen &&
          "transition-colors duration-100 ease-out has-[[data-cell-link]:hover]:bg-accent/40 has-[[data-cell-link]:hover]:duration-0 motion-reduce:transition-none",
        wide
          ? "md:col-span-2 md:grid md:grid-cols-[3fr_2fr]"
          : "md:row-span-2 md:grid md:grid-rows-subgrid",
      )}
    >
      <div
        className={cn(
          "flex flex-col gap-1.5 px-4 pt-6 pb-5 sm:px-8",
          // A frozen cell's link reaches over the whole cell, so only a
          // live cell's caption holds it.
          !frozen && "relative",
          // Beside a wide stage, the caption starts on the stage's 32px
          // inset, level with the top of what the stage holds, rather
          // than centred down the row, and runs the row's height, so its
          // shape line can sit on the bottom inset.
          wide && "md:order-last md:self-stretch md:py-8",
        )}
      >
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <Link
            href={href}
            data-cell-link=""
            className={cn(
              "inline-flex w-fit items-center gap-2 text-xl font-semibold tracking-tight outline-none after:absolute after:inset-0",
              frozen
                ? "after:z-10 focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-ring focus-visible:after:outline-solid"
                : "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring focus-visible:outline-solid",
            )}
          >
            {stripStylePrefix(title)}
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
          {frozen ? (
            // The stage is a picture of the popup, inert, so the cell says
            // so before a click on it gets no answer; the live one is on
            // the item's page. Hidden with the stage it describes.
            <span
              aria-hidden="true"
              className="font-mono text-xs text-muted-foreground lowercase"
            >
              frozen open
            </span>
          ) : null}
        </div>
        {description ? (
          <p
            className={cn(facetType.caption, "max-w-[52ch] text-foreground/75")}
          >
            {description}
          </p>
        ) : null}
        {shape ? (
          <p className="mt-1 font-mono text-xs text-muted-foreground tabular-nums md:mt-auto md:pt-1">
            {shape}
          </p>
        ) : null}
      </div>
      <div
        className={cn(
          "relative flex flex-1 items-center justify-center overflow-hidden",
          // A control sits 40px under the caption's last line (its 20px
          // foot and 20px here) and 44px over the rule; a frozen popup
          // keeps 32px each way, and a wide stage beside its caption the
          // caption's own 32px inset, stacking like any other cell on a
          // phone.
          frozen ? "p-8" : wide ? "px-8 pt-5 pb-11 md:py-8" : "px-8 pt-5 pb-11",
          fillStage ? "min-h-80" : "min-h-44",
          registryStyleSurfaces.facet.stage,
          // Every wide stage beside its caption is one height at least, the
          // tallest wide scene (Tabs', 211px) inside the 32px inset, so the
          // caption column's shape line lands on the bottom inset in each
          // of them and the gap over it is the same in every wide cell,
          // where a 240px floor let it run 78px under Button and Tooltip,
          // 86px under Kbd and 113px under Tabs. Stacked on a phone, each
          // stage keeps its own height.
          wide && "md:min-h-[17.1875rem] md:border-e",
        )}
      >
        {/* One measure per stage width, centred: two cells of a row pair
            objects of one width, whatever each demo's own width is on its
            page, so a live demo spans the measure. A frozen popup is set
            as a fragment of the measure too, a 352px row, tile or toast,
            so the overlay cells hold the line the form cells draw; the
            Tooltip, wide, keeps its own scene. */}
        <div
          data-slot="cell-measure"
          className={cn(
            "flex w-full justify-center",
            wide ? "max-w-[28rem]" : "max-w-[22rem]",
            !frozen && "*:w-full *:max-w-none",
          )}
        >
          {OpenSpecimen ? (
            <div
              inert
              aria-hidden="true"
              className={cn(
                "flex w-full justify-center",
                WideSpecimen && "*:max-w-none",
                WideSpecimen && !frozen && "*:w-full",
              )}
            >
              <OpenSpecimen />
            </div>
          ) : (
            <RegistryPreview name={name} />
          )}
        </div>
      </div>
    </Cell>
  );
}
