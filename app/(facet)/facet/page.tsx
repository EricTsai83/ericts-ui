import type { ReactNode } from "react";
import type { Metadata } from "next";
import { ArrowRight, Repeat } from "lucide-react";

import { highlightFacetWell } from "@/lib/facet-code";
import { getFacetComponentEntries } from "@/lib/facet-site-nav.server";
import { facetFontVariables, getFacetThemeCss } from "@/lib/facet-theme";
import { facetType } from "@/lib/facet-type";
import { cn } from "@/lib/utils";
import { FacetCodePanel } from "@/components/facet-code-panel";
import { FacetDisclosure } from "@/components/facet-disclosure";
import { FacetExportDemo } from "@/components/facet-export-demo";
import { FacetInstallCommand } from "@/components/facet-install-command";
import { FacetLightAnatomy } from "@/components/facet-light-anatomy";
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
import { Button, buttonVariants } from "@/registry/facet/ui/button";
import { Toggle } from "@/registry/facet/ui/toggle";

export const metadata: Metadata = {
  title: "Facet",
  description:
    "Facet is a style for shadcn/ui from ericts/ui, drawn from one light: it falls from straight above, and it decides what stands up, what is cut in and what changes when you press it.",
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
 * A material cell's art starts on the text inset, the same line as the H3
 * under it, at every width. From md each sits on its row's floor, 40px above
 * the H3 (16px here and the cell's 24px gap), and the stage is as tall as
 * the row's tallest art, 2px over it and that foot under it: the two cells
 * of a row share their stage and caption tracks (`materialCellClassName`),
 * so the tallest piece starts its ink 48px under the rule at lg (the cell's
 * 40px, the 2px, and the ~6px over Tektur's caps).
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
 * The pitch a row of three tiles is laid on: a tile-wide track each, 80px on
 * a phone and between md and xl, where two cells share a narrow column, and
 * 96px otherwise. The tracks fix the pitch rather than the tiles' boxes, so
 * a ring or a caption wider than its tile cannot move a column.
 */
const materialRowClassName =
  "grid grid-cols-[repeat(3,5rem)] items-end gap-x-5 sm:grid-cols-[repeat(3,6rem)] sm:gap-x-6 md:max-xl:grid-cols-[repeat(3,5rem)] md:max-xl:gap-x-5";

/** A part in a material cell, with a mono caption naming what it shows. */
const specimenCaptionClassName =
  "font-mono text-xs tracking-[0.02em] text-muted-foreground lowercase";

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
            One light.{" "}
            <span className="block text-primary [--bevel-ledge:var(--bevel-ledge-primary)] bevel-text">
              Every edge.
            </span>
          </h1>
          <p
            className={cn(
              facetType.lede,
              "mt-5 max-w-[34rem] text-muted-foreground lg:mt-7",
            )}
          >
            Facet draws the shadcn components under one light, straight above.
            It decides what stands up, what is cut in and what changes when you
            press it. The components and their props stay as you know them.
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

      {/* The one idea the rest follows from, drawn: light coming down over
          the band's top edge, and the key it falls on. `--hang` is the
          band's top padding, which the light crosses. */}
      <section
        aria-labelledby="light-heading"
        className="grid items-center gap-x-12 gap-y-8 overflow-x-clip border-b px-4 py-10 sm:px-8 sm:py-14 md:grid-cols-[auto_minmax(0,1fr)] lg:px-12"
      >
        <FacetLightAnatomy className="mx-auto [--hang:2.5rem] sm:[--hang:3.5rem] md:mx-0" />
        {/* Positioned, so it stands over the shade around the light. */}
        <div className="relative">
          <h2
            id="light-heading"
            className="text-2xl font-semibold tracking-[-0.03em] text-balance"
          >
            The light cuts the key
          </h2>
          <p
            className={cn(
              facetType.body,
              "mt-3 max-w-[62ch] text-muted-foreground",
            )}
          >
            The face stays one flat color. Around it, the top edge catches the
            light, the two sides take less and the foot falls in shade, in the
            same steps on every key.
          </p>
        </div>
      </section>

      {/* The three ways a part meets the page, and what each does under a
          press, in one row so they read against each other. */}
      <CellGrid className="border-b" listClassName="xl:grid-cols-3">
        <PressCell
          title="Raised, it keeps its color"
          description="A button springs back. Pressed, it drops and its shadow goes. The light above has not moved, so its color stays."
        >
          <MaterialSpecimen label="press it">
            <Button
              variant="secondary"
              bevel="lg"
              className="size-20 [--bevel-lg:10px] sm:size-24"
            >
              Press
            </Button>
          </MaterialSpecimen>
          <MaterialSpecimen label="down">
            <DisplayKey className="bevel-pressed text-[0.78125rem]/[normal] font-semibold tracking-[0.06em] uppercase">
              Press
            </DisplayKey>
          </MaterialSpecimen>
        </PressCell>
        <PressCell
          title="In a groove, it dims"
          description="A toggle holds a state. Pressed, it sinks between the walls, where less light reaches, and stays there with its legend lit."
        >
          <MaterialSpecimen label="press it">
            <Toggle
              variant="outline"
              size="lg"
              aria-label="Loop"
              bevel="lg"
              className="size-20 p-1.5 [--bevel-lg:10px] sm:size-24"
            >
              <Repeat className="size-5" aria-hidden="true" />
            </Toggle>
          </MaterialSpecimen>
          <MaterialSpecimen label="on">
            <DisplayGroove>
              <DisplayKey className="size-full bevel-down bg-card text-(--bevel-on-ink) [--bevel-face:var(--card)] sm:size-full">
                <Repeat className="size-5" />
              </DisplayKey>
            </DisplayGroove>
          </MaterialSpecimen>
        </PressCell>
        <PressCell
          title="Cut in, it never moves"
          description="A field takes a value, so it is cut into the page, its walls in shade. Empty or filled, its depth stays the same."
        >
          <MaterialSpecimen label="empty">
            <DisplayWell />
          </MaterialSpecimen>
          <MaterialSpecimen label="filled">
            <DisplayWell>48</DisplayWell>
          </MaterialSpecimen>
        </PressCell>
      </CellGrid>

      <CellGrid className="border-b" listClassName="md:grid-cols-2">
        <MaterialCell
          title="Color is a signal"
          description="Depth already says what can be pressed, so color is free to mean something: crimson for the action and what is on, ember for danger, a square ring for focus."
        >
          <div className={materialRowClassName}>
            <MaterialSpecimen label="action">
              <DisplayKey className="bg-primary bevel-tile [--bevel-face:var(--primary)] md:max-xl:size-20" />
            </MaterialSpecimen>
            <MaterialSpecimen label="danger">
              <DisplayKey className="bg-(--destructive-fill) bevel-tile [--bevel-face:var(--destructive-fill)] md:max-xl:size-20" />
            </MaterialSpecimen>
            <MaterialSpecimen label="focus">
              <DisplayKey className="outline-2 outline-offset-2 outline-ring outline-solid md:max-xl:size-20" />
            </MaterialSpecimen>
          </div>
        </MaterialCell>
        <MaterialCell
          title="Type from the same cut"
          description="Tektur's corners are cut on the facets' own diagonals, so a label and its key share one geometry. Kode Mono sets code and readings."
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
 * A key at the size the rules are shown at: the secondary Button's face on
 * 10px facets. `className` puts it down, in a groove or in a color.
 */
function DisplayKey({
  className,
  children,
}: {
  className?: string;
  children?: ReactNode;
}) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "bevel relative flex size-20 items-center justify-center bg-secondary [--bevel-face:var(--secondary)] [--bevel:10px] sm:size-24",
        className,
      )}
    >
      {children}
    </div>
  );
}

/**
 * A field's well at the same size. Its shade is held to 6px over 10px: grown
 * with 10px walls, it ringed the floor as a vignette no real well casts.
 */
function DisplayWell({ children }: { children?: ReactNode }) {
  return (
    <div
      aria-hidden="true"
      className="bevel-inset relative flex size-20 items-center justify-center bg-muted font-mono text-2xl [--bevel:10px] before:shadow-[0_0_0_0_transparent,inset_0_-6px_10px_color-mix(in_oklab,var(--bevel-bottom)_var(--bevel-well-far),transparent),inset_6px_0_10px_color-mix(in_oklab,var(--bevel-well-side)_var(--bevel-well-shade),transparent),inset_-6px_0_10px_color-mix(in_oklab,var(--bevel-well-side)_var(--bevel-well-shade),transparent),inset_0_6px_10px_color-mix(in_oklab,var(--bevel-bottom)_var(--bevel-well-shade),transparent),inset_0_3px_6px_color-mix(in_oklab,var(--bevel-cast)_40%,transparent)]! sm:size-24"
    >
      {children}
    </div>
  );
}

/** A Toggle's socket around a display key, its collar grown with the key. */
function DisplayGroove({ children }: { children: ReactNode }) {
  return (
    <div className="bevel-inset relative size-20 bg-muted p-1.5 text-card-foreground [--bevel-crease:transparent] [--bevel-far:transparent] [--bevel-near:transparent] [--bevel-well-lip:0px] [--bevel:var(--bevel-xs)] sm:size-24">
      {children}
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

/**
 * A pair of tiles and the rule they show. Three stand side by side from xl;
 * below it each is a row of its own, its tiles beside its words from sm.
 */
function PressCell({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <Cell className="gap-6 px-4 py-8 sm:flex-row sm:items-center sm:gap-10 sm:px-8 lg:px-12 xl:flex-col xl:items-start xl:gap-6 xl:px-8 xl:py-10 xl:first:pl-12">
      <div className="flex shrink-0 gap-5 sm:gap-6">{children}</div>
      <CellCaption title={title} description={description} />
    </Cell>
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
