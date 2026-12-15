import type { CSSProperties, ReactNode } from "react";
import type { Metadata } from "next";
import { ArrowDown, ArrowRight, Repeat } from "lucide-react";

import { highlightFacetWell } from "@/lib/facet-code";
import { getFacetComponentEntries } from "@/lib/facet-site-nav.server";
import {
  facetFontVariables,
  facetRamp,
  getFacetThemeCss,
} from "@/lib/facet-theme";
import { facetType } from "@/lib/facet-type";
import { facetStageGridLines } from "@/lib/registry-style-surfaces";
import { cn } from "@/lib/utils";
import { FacetCodePanel } from "@/components/facet-code-panel";
import { FacetDisclosure } from "@/components/facet-disclosure";
import { FacetExportDemo } from "@/components/facet-export-demo";
import { FacetInstallCommand } from "@/components/facet-install-command";
import { FacetLinkButton } from "@/components/facet-link-button";
import { FacetOverwriteNote } from "@/components/facet-overwrite-note";
import { FacetStepHeading } from "@/components/facet-step-heading";
import {
  Cell,
  CellCaption,
  CellGrid,
  framedEyebrowClassName,
  PagePager,
} from "@/components/framed-page";
import { buttonVariants } from "@/registry/facet/ui/button";
import { Toggle } from "@/registry/facet/ui/toggle";

export const metadata: Metadata = {
  title: "Facet",
  description:
    "Facet is a style for shadcn/ui from ericts/ui: the shadcn components cut as tiles, each a flat face ringed by four beveled facets, in graphite, crimson and cream.",
};

const themeCss = getFacetThemeCss();

/**
 * The lines that matter, narrow enough for a phone's code pane without a
 * sideways scroll: the two faces under the theme's variable names, and the
 * class that puts them on the page. The whole file is one disclosure away.
 */
const fontLoadingExcerpt = `const tektur = Tektur({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "${facetFontVariables.sans}",
});
const kodeMono = Kode_Mono({
  subsets: ["latin"],
  variable: "${facetFontVariables.mono}",
});

// on <html>
className={[
  tektur.variable,
  kodeMono.variable,
].join(" ")}`;

/** How a Next.js project loads the faces the theme names. */
const fontLoadingSource = `import type { ReactNode } from "react";
import { Kode_Mono, Tektur } from "next/font/google";

const tektur = Tektur({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "${facetFontVariables.sans}",
});
const kodeMono = Kode_Mono({
  subsets: ["latin"],
  variable: "${facetFontVariables.mono}",
});

const fonts = \`\${tektur.variable} \${kodeMono.variable}\`;

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en" className={fonts}>
      <body>{children}</body>
    </html>
  );
}`;

/**
 * Every band starts its text on one vertical line: 16px, 32px, then 48px from
 * the column's edge, the gutter the framed header and sections use. Cells in
 * the right half keep the same inset from their own rule.
 */
const cellClassName = "gap-6 px-4 py-8 sm:px-8 lg:px-12 lg:py-10";

/**
 * Each swatch is cut as the surface it names sits: a well sunk, the page
 * as the page itself, a flat plate of its own color framed by the theme's
 * groove, a 1px shaded line round it with a 1px lit line inside (in light
 * the page alone all but vanished on the page, and in a mat of the well's
 * color it read as an empty slot between the well and the card), so it
 * reads as a plate cut level with the page, apart from the sunk well and
 * the raised card, the face drawn with the
 * stage's cutting-mat grid at half scale (12px), its lines at 40% of the
 * border where a stage's are at 13% so a mat a few cells wide still shows,
 * and so it reads as the surface everything sits on rather than as a gap,
 * tiles raised as panels, and the faces a pointer presses raised as keys,
 * so the swatches read apart by depth as well as by tone.
 */
const rampSurfaceClassName = {
  sunk: "bevel-inset",
  base: `${facetStageGridLines} bg-size-[12px_12px] bg-center shadow-[inset_0_0_0_1px_var(--bevel-bottom),inset_0_0_0_2px_var(--bevel-top)] [--stage-grid-line:color-mix(in_oklab,var(--border)_40%,transparent)]`,
  raised: "bevel-panel not-dark:[--bevel-panel-face:var(--swatch)]",
  interactive: "bevel [--bevel-face:var(--swatch)]",
} as const satisfies Record<(typeof facetRamp)[number]["group"], string>;

/** The surfaces grouped in the order they are listed. */
const rampGroups = facetRamp.reduce<
  { group: string; steps: (typeof facetRamp)[number][] }[]
>((groups, step) => {
  const last = groups.at(-1);

  if (last?.group === step.group) {
    last.steps.push(step);
  } else {
    groups.push({ group: step.group, steps: [step] });
  }

  return groups;
}, []);
/**
 * A material cell's art starts on the text inset, the same line as the H3
 * under it, at every width. From md each sits on its row's floor, 40px above
 * the H3 (16px here and the cell's 24px gap), and the stage is as tall as
 * the row's tallest art, 2px over it and that foot under it: the two cells
 * of a row share their stage and caption tracks (`materialCellClassName`),
 * so each row's tallest piece starts its ink 48px under the rule at lg (the
 * cell's 40px, the 2px, and the ~6px over Tektur's caps or the light
 * label's), rather than on a stage sized once for the tallest art on the
 * page, which left the Four facets row opening ~45px lower than Type's.
 */
const cellPreviewClassName =
  "flex h-32 items-center justify-start sm:h-44 md:h-auto md:items-end md:pt-0.5 md:pb-4";

/**
 * From md a material cell is a subgrid of two rows of the cell grid, stage
 * over caption, so the stage track takes the taller of the row's two arts
 * and both captions start on one line under it.
 */
const materialCellClassName = "md:row-span-2 md:grid md:grid-rows-subgrid";

/**
 * The pitch Raised or sunk and One action, one ring lay their three tiles
 * on: a tile-wide track each, 80px on a phone and 96px from sm, a tile
 * starting every 100px or 120px, measured from the tiles' unscaled
 * footprints. The tracks fix the pitch rather than the tiles' boxes, so the
 * 0.94 pressed tile, a ring or a caption wider than its tile cannot move a
 * column, and the two rows' captions start at the same x.
 */
const materialRowClassName =
  "grid grid-cols-[repeat(3,5rem)] items-end gap-x-5 sm:grid-cols-[repeat(3,6rem)] sm:gap-x-6";

/** A part in a material cell, with a mono caption naming what it shows. */
const specimenCaptionClassName =
  "font-mono text-xs tracking-[0.02em] text-muted-foreground lowercase";

/** The four facet widths, from `--bevel-xs` to `--bevel-lg`, and the parts
 * each is cut for; `size` is the Button size that wears it. Each `parts` is
 * short enough to hold one line in the band's narrowest cell. */
const facetSizes = [
  {
    size: "xs",
    name: "xs",
    facet: "2px",
    tile: "24px",
    parts: "badges, checkboxes",
  },
  {
    size: "sm",
    name: "sm",
    facet: "3px",
    tile: "28px",
    parts: "fields, menus",
  },
  {
    size: "default",
    name: "md",
    facet: "4px",
    tile: "32px",
    parts: "buttons, dialogs",
  },
  {
    size: "lg",
    name: "lg",
    facet: "5px",
    tile: "36px",
    parts: "large buttons",
  },
] as const;

export default async function FacetPage() {
  // Tokenized once on the server, for the install section's code wells.
  const [themeCssCode, fontLoadingExcerptCode, fontLoadingSourceCode] =
    await Promise.all([
      highlightFacetWell(themeCss, "css"),
      highlightFacetWell(fontLoadingExcerpt, "tsx"),
      highlightFacetWell(fontLoadingSource, "tsx"),
    ]);

  const components = getFacetComponentEntries();

  return (
    <main className="flex flex-1 flex-col">
      {/* The hero is the page's header: one eyebrow, one headline, one lede,
          with the demo beside it, rather than a docs title over a second
          headline that said the same thing again. Below lg the demo follows
          the actions, so a phone reaches the strongest proof first. Beside
          it, the card and the text share their top and bottom lines: the
          row stretches, the card cell starts 3px down, the eyebrow's
          leading over its cap, so the card's top lies on the cap line, and
          the actions are pinned to the text column's end, their keys'
          bottom on the card's. Where the text runs taller than the card,
          the card is centred on it from the cap to the keys' bottom. */}
      <header className="grid gap-8 border-b px-4 py-8 sm:gap-10 sm:px-8 sm:py-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,24rem)] lg:gap-x-12 lg:px-12 lg:py-16">
        <div className="lg:flex lg:flex-col">
          <p className={framedEyebrowClassName}>
            Facet · A style for shadcn/ui
          </p>
          <h1 className="mt-4 text-5xl leading-[0.92] font-black tracking-[0.01em] text-balance uppercase font-stretch-condensed bevel-text sm:text-6xl lg:mt-6">
            Beveled edges,{" "}
            <span className="text-primary [--bevel-ledge:var(--bevel-ledge-primary)] bevel-text">
              flat faces.
            </span>
          </h1>
          <p
            className={cn(
              facetType.lede,
              "mt-5 max-w-[34rem] text-muted-foreground lg:mt-7",
            )}
          >
            Facet cuts the shadcn components as tiles: a flat face ringed by
            four beveled facets, in graphite, crimson and cream. Same props and
            parts as the components you know; one theme decides where the light
            falls.
          </p>
          {/* The page's two actions are its large keys, 28px under the
              lede (at least 36px beside the demo, pinned to the column's
              end); on a phone each is a 44px key across the column. */}
          <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-3 sm:mt-7 lg:mt-auto lg:pt-9">
            <FacetLinkButton
              href="/facet/components"
              size="lg"
              className="max-sm:h-11 max-sm:flex-1"
            >
              Browse {components.length} components
              <ArrowRight data-icon="inline-end" aria-hidden="true" />
            </FacetLinkButton>
            {/* A plain anchor, so the browser jumps in the same task as the
                click. Through Link the jump waited on the router's commit,
                and landed partway through the Button rising. On a phone it
                is a full-width outline key under the one action. */}
            <a
              href="#install"
              className={buttonVariants({
                variant: "outline",
                size: "lg",
                className: "max-sm:h-11 max-sm:w-full",
              })}
            >
              Install the theme
            </a>
          </div>
        </div>
        <div className="flex justify-center lg:items-center lg:justify-end lg:pt-[3px]">
          <FacetExportDemo />
        </div>
      </header>

      {/* The four facet widths as the keys that wear them, a band under
          both columns. Four columns from xl and two below, so its middle
          rule lands on the two-column grid's under it, and no cell is
          narrower than its longest caption. Each key is a real secondary
          Button at that size, so it presses as one does; the keys share a
          floor, so their captions start on one line. Every caption is three
          lines that never wrap (facets, height, uses), so the cells match
          at every width and no value parts from its unit. */}
      <ul
        aria-label="Facet sizes"
        className="grid grid-cols-2 border-b xl:grid-cols-4"
      >
        {facetSizes.map(({ size, name, facet, tile, parts }, index) => (
          <li
            key={name}
            className={cn(
              "flex flex-col gap-3 px-4 py-4 max-[22.5rem]:px-3 sm:gap-4 sm:px-8 sm:py-6 lg:px-12",
              index % 2 === 0 && "border-e",
              index < 2 && "max-xl:border-b",
              index === 1 && "xl:border-e",
            )}
          >
            <div className="flex h-9 items-end" aria-hidden="true">
              <span className={buttonVariants({ variant: "secondary", size })}>
                {name}
              </span>
            </div>
            <div className="flex flex-col gap-1 whitespace-nowrap">
              <p className="font-mono text-sm tabular-nums">{facet} facets</p>
              <p className={specimenCaptionClassName}>{tile} tall</p>
              <p className={specimenCaptionClassName}>{parts}</p>
            </div>
          </li>
        ))}
      </ul>

      <CellGrid className="border-b" listClassName="md:grid-cols-2">
        <MaterialCell
          title="Four facets, one face"
          description="Every surface keeps one flat color under its content. Four facets ring it on true diagonals, lit from straight above: the top catches the light, the two sides take less, the foot falls in shade, in the same steps on every key."
        >
          <BevelAnatomy />
        </MaterialCell>
        <MaterialCell
          title="Raised or sunk"
          description="Controls are keycaps: a toggle that is on, or a chosen tab, stays pressed down, level with the page. Fields, tracks and wells are cut into it and never move; cards lie flat on it."
        >
          <div className={materialRowClassName}>
            {/* The two kinds of depth, magnified: a key at rest, standing
                as a Toggle that is off does (`bevel-up`), and the
                same key pressed down and left there (`bevel-down`, a Toggle
                that is on or a chosen tab), then a well cut into the page,
                a field's: its top and side walls shaded alike (the sides at
                `--bevel-well-side`), its lower lip lit with a very faint
                shade inside it (`--bevel-well-far`). A key only goes
                down; it never turns over into a well. Its shade falls off
                from the rim as any well's does, held to 6px over 10px: grown
                with the 10px walls, it ringed the floor as a vignette no
                real well casts. The keys take the secondary face, the
                same as the anatomy tile beside them, so every display
                key on the page is one color. */}
            <MaterialSpecimen label="raised">
              <div className="bevel relative size-20 bevel-up bg-secondary [--bevel-face:var(--secondary)] [--bevel:10px] sm:size-24" />
            </MaterialSpecimen>
            <MaterialSpecimen label="down">
              <div className="bevel relative size-20 bevel-down bg-secondary [--bevel-face:var(--secondary)] [--bevel:10px] sm:size-24" />
            </MaterialSpecimen>
            <MaterialSpecimen label="sunk">
              <div className="bevel-inset relative size-20 bg-muted [--bevel:10px] before:shadow-[0_0_0_0_transparent,inset_0_-6px_10px_color-mix(in_oklab,var(--bevel-bottom)_var(--bevel-well-far),transparent),inset_6px_0_10px_color-mix(in_oklab,var(--bevel-well-side)_var(--bevel-well-shade),transparent),inset_-6px_0_10px_color-mix(in_oklab,var(--bevel-well-side)_var(--bevel-well-shade),transparent),inset_0_6px_10px_color-mix(in_oklab,var(--bevel-bottom)_var(--bevel-well-shade),transparent),inset_0_3px_6px_color-mix(in_oklab,var(--bevel-cast)_40%,transparent)]! sm:size-24" />
            </MaterialSpecimen>
          </div>
        </MaterialCell>
        <MaterialCell
          title="One action, one ring"
          description="Crimson marks the action; a square ring marks focus. Every text pairing, tints included, is tested for contrast."
        >
          {/* The same 80px tiles on a phone and 96px from sm as Raised or
              sunk's beside it, on its pitch, so the two rows read as one
              scale; the ring keeps its 2px offset and the latched glyph its
              20px. The latched key's socket and facets grow with the tile:
              its 2px collar read as a hairline at 80px. */}
          <div className={materialRowClassName}>
            <MaterialSpecimen label="action">
              <div className="bevel relative size-20 bg-primary bevel-tile [--bevel-face:var(--primary)] [--bevel-ledge:var(--bevel-ledge-primary)] [--bevel:10px] sm:size-24" />
            </MaterialSpecimen>
            <MaterialSpecimen label="focus">
              <div className="bevel relative size-20 bg-secondary outline-2 outline-offset-2 outline-ring outline-solid [--bevel-face:var(--secondary)] [--bevel:10px] sm:size-24" />
            </MaterialSpecimen>
            <MaterialSpecimen label="latched">
              <Toggle
                variant="outline"
                size="lg"
                defaultPressed
                aria-label="Loop"
                bevel="md"
                className="size-20 p-1.5 sm:size-24"
              >
                <Repeat className="size-5" aria-hidden="true" />
              </Toggle>
            </MaterialSpecimen>
          </div>
        </MaterialCell>
        <MaterialCell
          title="Type"
          description="Tektur's corners are cut on the same diagonals as the facets, so the type and the tiles share one geometry. The theme names the faces; your project loads them."
          // Type's two specimens are taller than a phone's 128px stage, so
          // its stage keeps 176px there.
          previewClassName="h-44"
        >
          <div className="flex flex-col gap-6">
            <div>
              <p className="text-5xl leading-[0.9] font-black uppercase font-stretch-condensed bevel-text sm:text-6xl">
                Tektur
              </p>
              <p className={cn(specimenCaptionClassName, "mt-3")}>
                headlines condensed · labels in caps
              </p>
            </div>
            <div>
              <p className="font-mono text-3xl tabular-nums sm:text-4xl">
                −12.40&nbsp;dB
              </p>
              <p className={cn(specimenCaptionClassName, "mt-3")}>
                kode mono · labels, code, readings
              </p>
            </div>
          </div>
        </MaterialCell>
        <Cell className={cn(cellClassName, "md:col-span-2")}>
          {/* The graphite surfaces in four groups by where they sit, each
              group a stepped strip under its name, so the swatches read as
              roles rather than one ramp; the two signal colors stand apart
              from them as tiles, a whole row wide on two columns so their
              tokens have room. Unlike the cells above, the caption leads:
              the swatches are sorted into groups, and the groups mean
              nothing until it says what they sort. */}
          <CellCaption
            className="max-w-[62ch]"
            title="Colors"
            description="Graphite surfaces by where they sit, sunk, page, raised and lit by the pointer; one crimson for the action and one ember for danger, kept apart from them in both modes."
          />
          {/* Every swatch sits on one shared grid, so the swatches of
              every group line up with the ones above and below: two equal
              tracks 16px apart on a phone, and from sm two rows of four
              (sunk, base and raised over interactive and signal), about
              200px a swatch on a wide column, so a token sits in its
              swatch's width with room to spare rather than filling it.
              Each group is a subgrid of its swatches' tracks, its name
              spanning them. A token is never broken: the last track,
              `--destructive-fill`'s, is at least as wide as its token. */}
          <div className="grid grid-cols-2 gap-x-4 gap-y-5 sm:grid-cols-[repeat(3,minmax(0,1fr))_minmax(max-content,1fr)]">
            {rampGroups.map(({ group, steps }) => (
              <SwatchGroup
                key={group}
                name={group}
                members={steps.map((step) => step.role)}
                className={swatchGroupPlacement[group]}
              >
                {steps.map((step) => (
                  <div
                    key={step.token}
                    className={cn(
                      swatchClassName,
                      "text-foreground",
                      rampSurfaceClassName[step.group],
                    )}
                    style={
                      {
                        // The color only, so the Page swatch keeps its grid.
                        backgroundColor: `var(--${step.token})`,
                        "--swatch": `var(--${step.token})`,
                      } as CSSProperties
                    }
                  >
                    Aa
                  </div>
                ))}
                {steps.map((step) => (
                  <SwatchLabel
                    key={step.token}
                    role={step.role}
                    token={step.token}
                  />
                ))}
              </SwatchGroup>
            ))}
            <SwatchGroup
              name="signal"
              members={["Action", "Danger"]}
              className={swatchGroupPlacement.signal}
            >
              <div
                className={cn(
                  swatchClassName,
                  "bevel bg-primary text-primary-foreground bevel-tile [--bevel-face:var(--primary)] [--bevel-ledge:var(--bevel-ledge-primary)]",
                )}
              >
                Aa
              </div>
              <div
                className={cn(
                  swatchClassName,
                  "bevel bg-(--destructive-fill) text-(--destructive-fill-foreground) bevel-tile [--bevel-face:var(--destructive-fill)] [--bevel-ledge:var(--bevel-ledge-destructive)]",
                )}
              >
                Aa
              </div>
              <SwatchLabel role="Action" token="primary" />
              <SwatchLabel role="Danger" token="destructive-fill" />
            </SwatchGroup>
          </div>
        </Cell>
      </CellGrid>

      <section
        id="install"
        aria-labelledby="install-heading"
        className="scroll-mt-14 border-b"
      >
        <div className="px-4 pt-10 pb-8 sm:px-8 sm:pt-12 lg:px-12">
          <h2
            id="install-heading"
            className="text-2xl font-semibold tracking-[-0.03em]"
          >
            <a
              href="#install"
              className="decoration-border underline-offset-4 outline-none hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring focus-visible:outline-solid"
            >
              Install
            </a>
          </h2>
          <p
            className={cn(
              facetType.body,
              "mt-2 max-w-2xl text-muted-foreground",
            )}
          >
            Three steps on a Base UI shadcn project: the theme, the components
            you want, and the two faces.
          </p>
        </div>
        <ol className="divide-y border-t">
          <InstallStep
            number={1}
            title="Theme"
            description={
              <>
                Name the theme first. Named, shadcn writes its colors, radius
                and fonts over yours in{" "}
                <code className="font-mono text-[0.8125rem]">:root</code> and{" "}
                <code className="font-mono text-[0.8125rem]">.dark</code>, and
                adds the bevel utilities; pulled in by a component, it would
                keep yours.
              </>
            }
          >
            <FacetInstallCommand name="facet-theme" />
            <FacetDisclosure label="or paste the css yourself">
              <FacetCodePanel
                label="app/globals.css"
                source={themeCss}
                code={themeCssCode}
                fold="css"
                copyLabel="Copy the Facet theme, app/globals.css"
                copyTitle="Copy theme"
              />
            </FacetDisclosure>
          </InstallStep>
          <InstallStep
            number={2}
            title="Components"
            description={
              <>
                Each installs over shadcn&apos;s file of the same name,{" "}
                <code className="font-mono text-[0.8125rem]">button.tsx</code>{" "}
                or <code className="font-mono text-[0.8125rem]">card.tsx</code>,
                and keeps its exports, so every screen that imports it turns
                Facet without an edit.
              </>
            }
          >
            <FacetOverwriteNote className="mb-3" />
            <FacetInstallCommand
              name="facet-button"
              installWith={["facet-theme"]}
              overwrite
            />
          </InstallStep>
          <InstallStep
            number={3}
            title="Fonts"
            description="The theme names Tektur and Kode Mono but does not ship them. Load them under these variable names; until you do, text falls back to the system faces."
          >
            <FacetCodePanel
              label="app/layout.tsx"
              source={fontLoadingExcerpt}
              code={fontLoadingExcerptCode}
              copyLabel="Copy the font setup"
              copyTitle="Copy font setup"
            />
            <FacetDisclosure label="the whole layout file">
              <FacetCodePanel
                label="app/layout.tsx"
                source={fontLoadingSource}
                code={fontLoadingSourceCode}
                copyLabel="Copy the whole layout file"
                copyTitle="Copy layout file"
              />
            </FacetDisclosure>
          </InstallStep>
        </ol>
      </section>

      <PagePager
        label="Facet pages"
        next={{ href: "/facet/components", label: "Components" }}
      />
    </main>
  );
}

/**
 * The tile the theme is named for, taken apart: the light, the lit and
 * shaded facets, the face, and the shadow it lifts off the page on, each
 * labelled in mono
 * on a leader line. The tile is a real secondary key at a display width,
 * its face and facets the secondary Button's, so the steps it shows from
 * the lit top through the sides to the shaded foot are the ones every key
 * on the site keeps.
 */
function BevelAnatomy() {
  const label =
    "absolute font-mono text-[0.6875rem] leading-none tracking-[0.12em] whitespace-nowrap text-muted-foreground uppercase";
  // A leader runs from its label to the part it names and ends on it in a
  // 3px mark, drawn stronger than the stage's grid so it reads over it. In
  // light the muted ink faded into the cream tile and its grid, so there
  // the line takes the foreground at 55% and its mark at 80%.
  const leader =
    "absolute h-px bg-muted-foreground/45 not-dark:bg-foreground/55 after:absolute after:top-1/2 after:size-[3px] after:-translate-y-1/2 after:bg-muted-foreground after:content-[''] not-dark:after:bg-foreground/80";
  const fromLeft = cn(leader, "after:right-0");
  const fromRight = cn(leader, "after:left-0");

  // The block is 288 wide, its left edge the leftmost labels', and ends on
  // the foot of its lowest label, `shadow` (118px down, 11px tall), so it
  // sits on the cells' shared floor by what it draws rather than by empty
  // space under it. The tile is 96 square, centered across the block, so its
  // edges fall at x 96 and 192 and y 24 and 120, its facets 14px inside them.
  // In dark a raised tile's shadow vanished into the graphite page, leaving
  // the `shadow` leader pointing at nothing, so there the tile stands as an
  // anchored popup does, on the hard 2px `--bevel-popup-edge` and the short
  // `--bevel-popup-cast`. The light falls from straight above, so `light`
  // stands centered over the tile, its arrow pointing down at the top facet
  // from 8px above it, and the left column names what it lights, top to
  // bottom: `lit facet` on the top facet
  // at y 31, `side` on the left facet at its middle, y 65, and `shadow` on
  // the cast at y 123, 3px under the bottom edge (just under the dark edge),
  // ending a third of the way across, where the cast is as deep as at the
  // middle. The right column names the face at y 65 and the `shaded` lower
  // facet at y 113, its leader ending inside the facet clear of its mitre.
  return (
    <div className="relative h-[8.0625rem] w-72" aria-hidden="true">
      <div className="bevel absolute top-6 left-24 size-24 bg-secondary [--bevel-face:var(--secondary)] [--bevel:14px] dark:before:shadow-[0_2px_0_0_var(--bevel-popup-edge),0_1px_1px_0_var(--bevel-crease),0_1px_3px_0_var(--bevel-near),0_2px_6px_0_var(--bevel-near),0_6px_14px_-4px_var(--bevel-popup-cast)]!" />
      <span
        className={cn(
          label,
          "top-1 left-1/2 flex -translate-x-1/2 items-center gap-1",
        )}
      >
        light
        <ArrowDown className="size-3" />
      </span>
      <span className={cn(label, "top-[1.6875rem] left-0")}>lit facet</span>
      <span
        className={cn(fromLeft, "top-[1.9375rem] left-[4.75rem] w-[2.625rem]")}
      />
      <span className={cn(label, "top-[3.75rem] left-0")}>side</span>
      <span
        className={cn(fromLeft, "top-[4.06rem] left-[4.75rem] w-[1.75rem]")}
      />
      <span className={cn(label, "top-[3.75rem] right-0")}>face</span>
      <span
        className={cn(fromRight, "top-[4.06rem] right-[2.5rem] w-[6rem]")}
      />
      <span className={cn(label, "top-[6.7rem] right-0")}>shaded</span>
      <span
        className={cn(
          fromRight,
          "top-[7.0625rem] right-[3.75rem] w-[3.9375rem]",
        )}
      />
      <span className={cn(label, "top-[7.375rem] left-0")}>shadow</span>
      <span
        className={cn(fromLeft, "top-[7.6875rem] left-[4.75rem] w-[3.375rem]")}
      />
    </div>
  );
}

/**
 * A tile over its caption, which starts on the tile's left edge, 12px under
 * it, as every specimen caption in the style starts on its column line; a
 * pressed tile's caption keeps to its footprint's edge, not the 0.94 shrink.
 */
function MaterialSpecimen({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <figure className="flex flex-col items-start gap-3">
      {children}
      <figcaption className={specimenCaptionClassName}>{label}</figcaption>
    </figure>
  );
}

function InstallStep({
  number,
  title,
  description,
  children,
}: {
  number: number;
  title: string;
  description: ReactNode;
  children: ReactNode;
}) {
  return (
    // Numeral and title on one line at every width, and on desktop on the
    // baseline of the paragraph's first line beside them. From md the step
    // lies on the colour swatches' grid above it, four equal tracks 16px
    // apart: the heading takes the first and the paragraph starts on the
    // second swatch column, so the page hangs on one grid. The step's
    // panels run the full content width under that row, from the gutter to
    // the section's end, as a component page's install panels do, so a
    // command like step 02's holds one line rather than leaving its last
    // flag alone on a second.
    <li className="grid gap-4 px-4 py-8 sm:px-8 md:grid-cols-4 md:items-baseline lg:px-12">
      <FacetStepHeading number={number} title={title} />
      <p
        className={cn(
          facetType.body,
          "max-w-[62ch] text-muted-foreground md:col-span-3",
        )}
      >
        {description}
      </p>
      <div className="min-w-0 md:col-span-4">{children}</div>
    </li>
  );
}

function MaterialCell({
  title,
  description,
  previewClassName,
  children,
}: {
  title: string;
  description: string;
  /** Classes merged over the stage's, e.g. a taller phone stage. */
  previewClassName?: string;
  children: ReactNode;
}) {
  return (
    <Cell className={cn(cellClassName, materialCellClassName)}>
      <div className={cn(cellPreviewClassName, previewClassName)}>
        {children}
      </div>
      <CellCaption title={title} description={description} />
    </Cell>
  );
}

/**
 * A swatch is 56px tall on a phone, its label under it, so the
 * section is not a screen of solid tiles; 80px from sm. The colors and
 * their finish are the same at every width. Its facets are cut for its own
 * height rather than the 4px a 32px key takes, which read as a hairline on
 * an 80px tile: 6px, then 8px from sm, a little under the scale's eighth,
 * the padding a step past them so the label stays on the face.
 */
const swatchClassName =
  "relative flex h-14 min-w-0 items-end p-2.5 font-mono text-xs [--bevel:6px] sm:h-20 sm:p-3 sm:[--bevel:8px]";

/** Where each swatch group sits on the shared grid: as many tracks as it has swatches. */
const swatchGroupPlacement: Record<string, string> = {
  sunk: "col-span-1",
  base: "col-span-1",
  raised: "col-span-2",
  interactive: "col-span-2",
  signal: "col-span-2",
};

/**
 * A group of swatches on the shared grid: its name over its swatches, each
 * swatch's label under it, all on the grid's own tracks (a subgrid), so a
 * swatch is as wide as every other one in its column. A group of several
 * swatches names its members after its own name, `raised · card, overlay`,
 * so the label reads as the group's over every swatch it heads rather than
 * as the first one's; a group of one is its one word.
 */
function SwatchGroup({
  name,
  members,
  className,
  children,
}: {
  name: string;
  /** The roles of the group's swatches, in order. */
  members: readonly string[];
  className?: string;
  children: ReactNode;
}) {
  const label =
    members.length > 1
      ? `${name} · ${members.map((member) => member.toLowerCase()).join(", ")}`
      : name;

  return (
    <div
      className={cn(
        "grid min-w-0 grid-cols-subgrid content-start gap-y-2",
        className,
      )}
    >
      <p className={cn(specimenCaptionClassName, "col-span-full")}>{label}</p>
      {children}
    </div>
  );
}

/**
 * A swatch's role over its token, at every width: two lines of one height,
 * the role at 12px on a 16px line and the token in 12px mono on a 16px
 * line, never broken at a hyphen into a word that names no token, so every
 * caption has the same shape.
 */
function SwatchLabel({ role, token }: { role: string; token: string }) {
  return (
    <div className="flex min-w-0 flex-col gap-0.5">
      <span className="truncate text-xs/4 font-medium">{role}</span>
      <code className="font-mono text-xs/4 whitespace-nowrap text-muted-foreground">
        --{token}
      </code>
    </div>
  );
}
