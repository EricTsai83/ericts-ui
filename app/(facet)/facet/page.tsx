import type { CSSProperties, ReactNode } from "react";
import type { Metadata } from "next";
import { ArrowDownRight, ArrowRight, FileCode, Repeat } from "lucide-react";

import { getFacetComponentEntries } from "@/lib/facet-site-nav.server";
import {
  facetFontVariables,
  facetRamp,
  getFacetThemeCss,
} from "@/lib/facet-theme";
import { cn } from "@/lib/utils";
import { FacetExportDemo } from "@/components/facet-export-demo";
import { FacetLinkButton } from "@/components/facet-link-button";
import { FacetSummary } from "@/components/facet-summary";
import {
  Cell,
  CellCaption,
  CellGrid,
  framedEyebrowClassName,
  PagePager,
} from "@/components/framed-page";
import { RegistryInstallCommand } from "@/components/registry-install-command";
import { CopyButton } from "@/registry/base/ui/copy-button";
import { buttonVariants } from "@/registry/facet/ui/button";
import { Toggle } from "@/registry/facet/ui/toggle";

export const metadata: Metadata = {
  title: "Facet",
  description:
    "Facet is a style for shadcn/ui from ericts/ui: the shadcn components cut as tiles, each a flat face ringed by four beveled facets, in graphite, crimson and cream.",
};

const themeCss = getFacetThemeCss();

/** How a Next.js project loads the faces the theme names. */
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
 * flat in a hairline, tiles raised, and the faces a pointer lights raised on
 * a ledge, so the swatches read apart by depth as well as by tone.
 */
const rampSurfaceClassName = {
  sunk: "bevel-inset",
  base: "border",
  raised: "bevel-panel",
  interactive: "bevel",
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
const cellPreviewClassName = "flex h-32 items-center justify-center sm:h-44";

/** A part in a material cell, with a mono caption naming what it shows. */
const specimenCaptionClassName =
  "font-mono text-xs tracking-[0.02em] text-muted-foreground lowercase";

export default function FacetPage() {
  const components = getFacetComponentEntries();

  return (
    <main className="flex flex-1 flex-col">
      {/* The hero is the page's header: one eyebrow, one headline, one lede,
          with the demo beside it, rather than a docs title over a second
          headline that said the same thing again. Below lg the demo follows
          the actions, so a phone reaches the strongest proof first. */}
      <header className="grid gap-8 border-b px-4 py-8 sm:gap-10 sm:px-8 sm:py-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,24rem)] lg:items-center lg:gap-x-12 lg:px-12 lg:py-16">
        <div>
          <p className={framedEyebrowClassName}>A style for shadcn/ui</p>
          <h1 className="mt-4 text-5xl leading-[0.92] font-black tracking-[0.01em] text-balance uppercase font-stretch-condensed bevel-text sm:text-6xl">
            Beveled edges,{" "}
            <span className="text-primary [--bevel-ledge:var(--bevel-ledge-primary)] bevel-text">
              flat faces.
            </span>
          </h1>
          <p className="facet-prose mt-5 max-w-[34rem] text-lg text-pretty text-muted-foreground">
            Facet cuts the shadcn components as tiles: a flat face ringed by
            four beveled facets, in graphite, crimson and cream. Same props and
            parts as the components you know; one theme decides where the light
            falls.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-3 sm:mt-8">
            <FacetLinkButton
              href="/facet/components"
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
                className: "max-sm:h-11 max-sm:w-full",
              })}
            >
              Install the theme
            </a>
          </div>
        </div>
        <div className="flex justify-center lg:justify-end">
          <FacetExportDemo />
        </div>
      </header>

      {/* What a team weighs before adopting the style, as a band under both
          columns rather than a footnote to one of them. Four columns, so its
          middle rule lands on the two-column grid's under it; each figure is
          set large with its unit muted, as a spec sheet reads. */}
      <dl className="grid grid-cols-2 border-b md:grid-cols-4">
        {(
          [
            [String(components.length), "", "components"],
            ["0", "", "import changes"],
            ["2", " modes", "light + dark"],
            ["AA", " 4.5:1", "contrast, tested"],
          ] as const
        ).map(([figure, unit, label], index) => (
          <div
            key={label}
            className={cn(
              "flex flex-col-reverse justify-end gap-1 px-4 py-4 sm:gap-1.5 sm:px-8 sm:py-6 lg:px-12",
              index % 2 === 0 && "border-e",
              index < 2 && "max-md:border-b",
              index === 1 && "md:border-e",
            )}
          >
            <dt className={specimenCaptionClassName}>{label}</dt>
            <dd className="font-mono text-2xl tracking-tight tabular-nums sm:text-4xl">
              {figure}
              {unit ? (
                <span className="text-base text-muted-foreground sm:text-lg">
                  {unit}
                </span>
              ) : null}
            </dd>
          </div>
        ))}
      </dl>

      <CellGrid className="border-b" listClassName="md:grid-cols-2">
        <MaterialCell
          title="Four facets, one face"
          description="Every surface keeps one flat color under its content. Four facets ring it and meet on true diagonals, lit from the upper left."
        >
          <BevelAnatomy />
        </MaterialCell>
        <MaterialCell
          title="Raised or sunk"
          description="Controls stand on a ledge and a press sinks them onto it, turning the tile inside out. Cards lie flat on the page; fields, tracks and wells sink into it."
        >
          <div className="flex items-end gap-6">
            {/* Raised and pressed share a control's face, so only height
                changes between them; sunk takes the well's darker floor. */}
            <MaterialSpecimen label="raised">
              <div className="bevel relative size-20 bg-secondary [--bevel:10px] sm:size-24" />
            </MaterialSpecimen>
            <MaterialSpecimen label="pressed">
              <div className="bevel-inset relative size-20 translate-y-[3px] bg-secondary [--bevel:10px] sm:size-24" />
            </MaterialSpecimen>
            <MaterialSpecimen label="sunk">
              <div className="bevel-inset relative size-20 bg-muted [--bevel:10px] sm:size-24" />
            </MaterialSpecimen>
          </div>
        </MaterialCell>
        <MaterialCell
          title="One action, one ring"
          description="Crimson marks the action and lights a latched key; a square ring marks focus. Every text pairing, tints included, is tested for contrast."
        >
          <div className="flex items-end gap-6">
            <MaterialSpecimen label="action">
              <div className="bevel relative size-20 bg-primary [--bevel-ledge:var(--bevel-ledge-primary)] [--bevel:10px]" />
            </MaterialSpecimen>
            <MaterialSpecimen label="focus">
              <div className="bevel relative size-20 bg-card outline-2 outline-offset-2 outline-ring outline-solid [--bevel:10px]" />
            </MaterialSpecimen>
            <MaterialSpecimen label="latched">
              <Toggle
                variant="outline"
                size="lg"
                defaultPressed
                aria-label="Loop"
                className="size-20"
              >
                <Repeat className="size-5" aria-hidden="true" />
              </Toggle>
            </MaterialSpecimen>
          </div>
        </MaterialCell>
        <Cell className={cellClassName}>
          <div className="flex h-44 flex-col justify-center gap-6">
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
                −12.40 dB
              </p>
              <p className={cn(specimenCaptionClassName, "mt-3")}>
                kode mono · labels, code, readings
              </p>
            </div>
          </div>
          <CellCaption
            title="Type"
            description="Tektur's corners are cut on the same diagonals as the facets, so the type and the tiles share one geometry. The theme names the faces; your project loads them."
          />
        </Cell>
        <Cell className={cn(cellClassName, "md:col-span-2")}>
          {/* The graphite surfaces in four groups by where they sit, each
              group a stepped strip under its name, so the swatches read as
              roles rather than one ramp; the two signal colors stand apart
              from them as tiles. */}
          <div className="grid gap-6 lg:grid-cols-[minmax(0,3fr)_minmax(0,1fr)] lg:gap-8">
            <div className="grid grid-cols-2 gap-x-3 gap-y-5 sm:grid-cols-[1fr_1fr_2fr_2fr]">
              {rampGroups.map(({ group, steps }) => (
                <div key={group} className="flex min-w-0 flex-col gap-2">
                  <p className={specimenCaptionClassName}>{group}</p>
                  <div className="flex gap-2">
                    {steps.map((step) => (
                      <div
                        key={step.token}
                        className={cn(
                          "relative flex h-16 min-w-0 flex-1 items-end p-2 font-mono text-xs text-foreground sm:h-20",
                          rampSurfaceClassName[step.group],
                        )}
                        style={{ background: `var(--${step.token})` }}
                      >
                        Aa
                      </div>
                    ))}
                  </div>
                  <div className="flex gap-2">
                    {steps.map((step) => (
                      <div
                        key={step.token}
                        className="flex min-w-0 flex-1 flex-col gap-0.5"
                      >
                        <span className="truncate text-xs font-medium">
                          {step.role}
                        </span>
                        <code className="truncate font-mono text-[0.65rem] text-muted-foreground">
                          --{step.token}
                        </code>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-2 self-start">
              <Swatch
                role="Action"
                token="primary"
                className="bevel bg-primary text-primary-foreground [--bevel-ledge:var(--bevel-ledge-primary)]"
                tokenClassName="text-primary-foreground/80"
              />
              <Swatch
                role="Danger"
                token="destructive"
                className="bevel bg-card text-destructive"
                tokenClassName="text-destructive"
              />
            </div>
          </div>
          <CellCaption
            title="Colors"
            description="Graphite surfaces by where they sit, sunk, page, raised and lit by the pointer; one crimson for the action and one ember for danger, kept apart from them in both modes."
          />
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
          <p className="facet-prose mt-2 max-w-2xl text-pretty text-muted-foreground">
            Three steps on a Base UI shadcn project: the theme, the components
            you want, and the two faces.
          </p>
        </div>
        <ol className="divide-y border-t">
          <InstallStep
            number="01"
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
            <RegistryInstallCommand name="facet-theme" appearance="facet" />
            <details className="group mt-4">
              <FacetSummary>Or paste the CSS yourself</FacetSummary>
              <CodePanel
                className="mt-4"
                fileName="app/globals.css"
                source={themeCss}
                maxHeightClassName="max-h-[28rem]"
                copyLabel="Copy the Facet theme"
                copyTitle="Copy theme"
              />
            </details>
          </InstallStep>
          <InstallStep
            number="02"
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
            <RegistryInstallCommand
              name="facet-button"
              installWith={["facet-theme"]}
              overwrite
              appearance="facet"
            />
          </InstallStep>
          <InstallStep
            number="03"
            title="Fonts"
            description="The theme names Tektur and Kode Mono but does not ship them. Load them under these variable names; until you do, text falls back to the system faces."
          >
            <CodePanel
              fileName="app/layout.tsx"
              source={fontLoadingExcerpt}
              copyLabel="Copy the font setup"
              copyTitle="Copy font setup"
            />
            <details className="group mt-4">
              <FacetSummary>The whole layout file</FacetSummary>
              <CodePanel
                className="mt-4"
                fileName="app/layout.tsx"
                source={fontLoadingSource}
                copyLabel="Copy the whole layout file"
                copyTitle="Copy layout file"
              />
            </details>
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
 * shaded facets, the face, and the ledge it stands on, each labelled in mono
 * on a leader line. The tile is a real `bevel` at a display width.
 */
function BevelAnatomy() {
  const label =
    "absolute font-mono text-[0.625rem] leading-none tracking-[0.12em] whitespace-nowrap text-muted-foreground uppercase";
  const leader = "absolute h-px bg-border";

  // The stage is 288 by 144; the tile is 96 square, centered, so its edges
  // fall at x 96 and 192 and y 24 and 120, its facets 14px inside them.
  return (
    <div className="relative h-36 w-72" aria-hidden="true">
      <div className="bevel absolute top-6 left-24 size-24 bg-card [--bevel:14px]" />
      <span className={cn(label, "top-1 left-0 flex items-center gap-1")}>
        light
        <ArrowDownRight className="size-3" />
      </span>
      <span className={cn(label, "top-[3.75rem] left-0")}>lit facet</span>
      <span className={cn(leader, "top-[4.03rem] left-[4rem] w-[2.4rem]")} />
      <span className={cn(label, "top-[3.75rem] right-0")}>face</span>
      <span
        className={cn(leader, "top-[4.03rem] right-[2.25rem] w-[6.25rem]")}
      />
      <span className={cn(label, "top-[6.5rem] right-0")}>shaded</span>
      <span className={cn(leader, "top-[6.78rem] right-[3.6rem] w-[2.9rem]")} />
      <span className={cn(label, "top-[7.25rem] left-0")}>ledge</span>
      <span
        className={cn(leader, "top-[7.53rem] left-[2.65rem] w-[3.35rem]")}
      />
    </div>
  );
}

function MaterialSpecimen({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <figure className="flex flex-col items-center gap-3">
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
  number: string;
  title: string;
  description: ReactNode;
  children: ReactNode;
}) {
  return (
    <li className="grid gap-4 px-4 py-8 sm:px-8 md:grid-cols-[13rem_minmax(0,1fr)] md:gap-0 lg:px-12">
      <div className="flex items-baseline gap-3 md:flex-col md:gap-1.5">
        <span className="font-mono text-xs tracking-[0.2em] text-primary">
          {number}
        </span>
        <h3 className="text-base font-semibold">{title}</h3>
      </div>
      <div className="min-w-0">
        <p className="facet-prose mb-4 max-w-[62ch] text-sm leading-relaxed text-pretty text-muted-foreground">
          {description}
        </p>
        {children}
      </div>
    </li>
  );
}

function CodePanel({
  fileName,
  source,
  copyLabel,
  copyTitle,
  maxHeightClassName,
  className,
}: {
  /** Named in the panel's top lip, beside Copy, rather than in the code. */
  fileName: string;
  source: string;
  copyLabel: string;
  copyTitle: string;
  maxHeightClassName?: string;
  className?: string;
}) {
  // One sunk well, the file named on its top lip beside Copy, on the narrow
  // facets so a long well's cast stays a lip rather than a slab. Lines keep
  // their indentation and scroll. A phone hides the scrollbar
  // until a drag, so there a fade at the well's end edge says more runs on.
  // It takes no input, so its edge is the hairline, not a field's 3:1 edge.
  return (
    <div
      className={cn(
        "relative bevel-field bg-muted [--bevel:var(--bevel-sm)] [--input:var(--border)]",
        className,
      )}
    >
      <p className="flex h-11 items-center gap-2 border-b px-3 font-mono text-xs text-muted-foreground">
        <FileCode className="size-3.5" aria-hidden="true" />
        {fileName}
      </p>
      <div className="relative after:pointer-events-none after:absolute after:inset-y-0 after:end-0 after:w-8 after:bg-linear-to-l after:from-muted after:content-[''] sm:after:hidden">
        <pre
          className={cn(
            "[scrollbar-width:thin] overflow-auto p-4 font-mono text-xs leading-relaxed",
            maxHeightClassName,
          )}
        >
          <code>{source}</code>
        </pre>
      </div>
      <CopyButton
        value={source}
        variant="ghost"
        className="absolute top-2 right-2"
        aria-label={copyLabel}
        title={copyTitle}
      />
    </div>
  );
}

function MaterialCell({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <Cell className={cellClassName}>
      <div className={cellPreviewClassName}>{children}</div>
      <CellCaption title={title} description={description} />
    </Cell>
  );
}

function Swatch({
  role,
  token,
  className,
  tokenClassName,
  style,
}: {
  role: string;
  token: string;
  className?: string;
  tokenClassName?: string;
  style?: CSSProperties;
}) {
  return (
    <div
      className={cn(
        "relative flex h-16 min-w-0 flex-col justify-end gap-0.5 p-2 text-xs sm:h-20",
        className,
      )}
      style={style}
    >
      <span className="truncate font-medium">{role}</span>
      <code
        className={cn(
          "truncate font-mono text-[0.65rem] text-muted-foreground",
          tokenClassName,
        )}
      >
        --{token}
      </code>
    </div>
  );
}
