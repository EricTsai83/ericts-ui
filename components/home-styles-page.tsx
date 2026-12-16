"use client";

import type { CSSProperties, ReactNode } from "react";
import { Kode_Mono, Tektur } from "next/font/google";
import { ArrowRight, ShieldCheck } from "lucide-react";

import { getFacetSiteCss } from "@/lib/facet-site-css";
import { facetRamp } from "@/lib/facet-theme";
import { cn } from "@/lib/utils";
import { FacetLinkButton } from "@/components/facet-link-button";
import { homeIndexPaddingClassName } from "@/components/home-registry-group";
import { FacetLogoIcon } from "@/components/icons";
import { Alert, AlertDescription, AlertTitle } from "@/registry/facet/ui/alert";
import { Badge } from "@/registry/facet/ui/badge";
import { Button } from "@/registry/facet/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/registry/facet/ui/card";
import { Checkbox } from "@/registry/facet/ui/checkbox";
import { Input } from "@/registry/facet/ui/input";
import { Kbd, KbdGroup } from "@/registry/facet/ui/kbd";
import { Switch } from "@/registry/facet/ui/switch";
import { Tabs, TabsList, TabsTrigger } from "@/registry/facet/ui/tabs";

/**
 * Facet's faces, without a preload: this module only loads when a reader
 * reaches for the Styles page. A browser fetches a face only once text set
 * in it is laid out, so `loadHomeStylesFaces` asks for them as the module
 * arrives.
 */
const tektur = Tektur({ subsets: ["latin"], axes: ["wdth"], preload: false });
const kodeMono = Kode_Mono({ subsets: ["latin"], preload: false });

/**
 * Fetches the page's faces ahead of its first paint. Left to layout, they
 * are only requested once the page is shown, so its first turn paints in
 * the fallback faces and every line reflows when Facet's arrive. Both are
 * variable faces, one file each for every weight and width.
 */
export function loadHomeStylesFaces() {
  return Promise.all(
    [tektur, kodeMono].map((font) =>
      document.fonts.load(`1em ${font.style.fontFamily}`),
    ),
  );
}

const scope = "home-facet";
const facetCss = getFacetSiteCss(`.${scope}`, {
  sans: tektur.style.fontFamily,
  mono: kodeMono.style.fontFamily,
});

const eyebrowClassName =
  "font-mono text-[11px] font-medium tracking-[0.14em] text-muted-foreground uppercase";

/**
 * The Styles page of the home index: Facet, shown rather than listed. Every
 * control on it is a real Facet component, live, so a reader can press,
 * toggle and type in the style before reading a word about it; the cells
 * around it take the style apart into its material, its colors and its
 * type. The full component list lives in the Facet section.
 *
 * Only components that render in place are used. Select, Dialog and the
 * other popups portal to <body>, which sits outside this page's theme
 * scope, so here they would open in the site's look instead of Facet's.
 *
 * It has no surface of its own: it stands on the grained surface
 * `HomeLineSwitch` lays under both pages, so a turn swaps only what is on
 * the page.
 *
 * Kept out of the home page's first load on purpose. Most readers never turn
 * to this page, so its markup, the theme, the faces and the components ship
 * as one chunk that `HomeLineSwitch` loads when a reader reaches for the
 * Styles tab.
 */
export function HomeStylesPage() {
  return (
    <article
      aria-labelledby="home-facet-title"
      className={cn(
        scope,
        "relative min-w-0 text-foreground",
        homeIndexPaddingClassName,
      )}
    >
      <style dangerouslySetInnerHTML={{ __html: facetCss }} />

      <header className="grid gap-8 xl:grid-cols-[minmax(0,1fr)_auto] xl:items-end">
        <div className="flex flex-col gap-3">
          <p className={eyebrowClassName}>Style 01 · for shadcn/ui</p>
          <h2
            id="home-facet-title"
            className="flex items-center gap-4 text-6xl leading-[0.9] font-black tracking-[0.01em] uppercase font-stretch-condensed bevel-text sm:text-7xl"
          >
            <FacetLogoIcon
              aria-hidden="true"
              className="size-12 shrink-0 text-primary sm:size-14"
            />
            Facet
          </h2>
          <p className="max-w-md text-pretty text-muted-foreground">
            The shadcn components cut as tiles, each a flat face ringed by four
            beveled facets, in graphite, crimson and cream.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <FacetLinkButton href="/facet">
            Explore Facet
            <ArrowRight data-icon="inline-end" aria-hidden="true" />
          </FacetLinkButton>
          <FacetLinkButton href="/facet/components" variant="outline">
            Browse components
          </FacetLinkButton>
        </div>
      </header>

      <div className="mt-10 grid border-t border-l sm:grid-cols-2">
        <div className="grid gap-8 border-r border-b p-5 sm:col-span-2 sm:p-8 xl:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] xl:items-center">
          <div className="flex flex-col gap-6">
            <p className="max-w-xs text-4xl leading-[0.95] font-black tracking-[0.01em] text-balance uppercase font-stretch-condensed bevel-text sm:text-5xl">
              One light.{" "}
              <span className="block text-primary [--bevel-ledge:var(--bevel-ledge-primary)] bevel-text">
                Every edge.
              </span>
            </p>
            <p className="max-w-sm text-sm leading-6 text-pretty text-muted-foreground">
              Every control here is a real Facet component. Press, toggle and
              type: the same props and parts as the shadcn components you
              already use, in a new material.
            </p>
            <Alert className="max-w-sm">
              <ShieldCheck aria-hidden="true" />
              <AlertTitle>Tested contrast</AlertTitle>
              <AlertDescription>
                Every text pairing, tints included, meets WCAG AA.
              </AlertDescription>
            </Alert>
          </div>
          <SessionCard />
        </div>

        <SampleCell
          title="Four facets, one face"
          description="Every surface keeps one flat color under its content. Four facets ring it, lit from straight above: a bright top, softer sides, a shaded foot."
        >
          <div className="bevel relative size-24 bg-secondary [--bevel-face:var(--secondary)] [--bevel:14px]" />
        </SampleCell>
        <SampleCell
          title="Raised or sunk"
          description="Controls are keycaps, and a press takes one down, level with the page. Fields and wells are cut into it."
        >
          <div className="flex items-center gap-4">
            <div className="bevel relative size-16 bg-card [--bevel-face:var(--card)] [--bevel:8px]" />
            <div className="bevel-inset relative size-16 bg-muted [--bevel:8px]" />
            <Button variant="outline">Press</Button>
          </div>
        </SampleCell>
        <SampleCell
          title="One action, one ring"
          description="Crimson marks the action. A square cream ring, set off from the tile, marks focus."
        >
          <div className="flex items-center gap-5">
            <div className="bevel relative size-16 bg-primary bevel-tile [--bevel-face:var(--primary)] [--bevel:8px]" />
            <div className="bevel relative size-16 bg-card outline-2 outline-offset-2 outline-ring outline-solid [--bevel-face:var(--card)] [--bevel:8px]" />
          </div>
        </SampleCell>
        <SampleCell
          title="Graphite, crimson, cream"
          description="A graphite ramp from well to highlight, one crimson for the action and a cream ring for focus."
        >
          <div className="grid w-full grid-cols-4 gap-1.5">
            {facetRamp.map((step) => (
              <Swatch
                key={step.token}
                role={step.role}
                token={step.token}
                className={step.token === "muted" ? "bevel-inset" : "bevel"}
                style={
                  {
                    background: `var(--${step.token})`,
                    "--bevel-face": `var(--${step.token})`,
                  } as CSSProperties
                }
              />
            ))}
            <Swatch
              role="Action"
              token="primary"
              className="bevel bg-primary text-primary-foreground bevel-tile [--bevel-face:var(--primary)]"
              tokenClassName="text-primary-foreground"
            />
            <Swatch
              role="Focus"
              token="ring"
              className="bevel bg-card outline-2 -outline-offset-4 outline-ring outline-solid [--bevel-face:var(--card)]"
            />
          </div>
        </SampleCell>
        <SampleCell
          title="Tektur and Kode Mono"
          description="Tektur's corners are cut on the facets' diagonals, so the type and the tiles share one geometry. Kode Mono sets labels, code and readings."
          className="sm:col-span-2"
        >
          <div className="flex w-full flex-wrap items-end justify-between gap-6">
            <p className="text-6xl leading-[0.9] font-black uppercase font-stretch-condensed bevel-text sm:text-7xl">
              Tektur
            </p>
            <p className="font-mono text-3xl tabular-nums sm:text-4xl">
              −12.40 dB
            </p>
          </div>
        </SampleCell>
      </div>
    </article>
  );
}

/**
 * A small panel from an audio app, built only from Facet components: a
 * card, a badge, two sets of tabs, a field, a switch, a checkbox, keys
 * and buttons. Uncontrolled, so it works without any state here.
 */
function SessionCard() {
  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Night drive</CardTitle>
        <CardDescription>Bounce the mix to a file.</CardDescription>
        <CardAction>
          <Badge variant="secondary">Draft</Badge>
        </CardAction>
      </CardHeader>
      <CardContent className="grid gap-5">
        <Tabs defaultValue="mix">
          <TabsList variant="line" aria-label="Session view">
            <TabsTrigger value="mix">Mix</TabsTrigger>
            <TabsTrigger value="stems">Stems</TabsTrigger>
            <TabsTrigger value="notes">Notes</TabsTrigger>
          </TabsList>
        </Tabs>
        <label className="grid gap-2 text-sm font-medium">
          File name
          <Input defaultValue="night-drive-v3" />
        </label>
        <div className="grid gap-2">
          <span id="home-facet-format" className="text-sm font-medium">
            Format
          </span>
          <Tabs defaultValue="wav">
            <TabsList aria-labelledby="home-facet-format">
              <TabsTrigger value="wav">WAV</TabsTrigger>
              <TabsTrigger value="flac">FLAC</TabsTrigger>
              <TabsTrigger value="mp3">MP3</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
        <label className="flex items-center justify-between gap-4 text-sm font-medium">
          Normalize loudness
          <Switch defaultChecked />
        </label>
        <label className="flex items-center gap-2.5 text-sm font-medium">
          <Checkbox />
          Include stems
        </label>
      </CardContent>
      <CardFooter className="flex items-center gap-2">
        <KbdGroup className="me-auto">
          <Kbd>⌘</Kbd>
          <Kbd>E</Kbd>
        </KbdGroup>
        <Button variant="outline">Preview</Button>
        <Button>Export</Button>
      </CardFooter>
    </Card>
  );
}

function SampleCell({
  title,
  description,
  className,
  children,
}: {
  title: string;
  description: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-6 border-r border-b p-5 sm:p-6",
        className,
      )}
    >
      <div className="flex min-h-28 items-center">{children}</div>
      <div className="flex flex-col gap-1">
        <p className="text-sm font-semibold tracking-[0.04em] uppercase">
          {title}
        </p>
        <p className="text-xs leading-5 text-muted-foreground">{description}</p>
      </div>
    </div>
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
        "relative flex aspect-[4/3] min-w-0 flex-col justify-end gap-0.5 p-1.5 text-[0.65rem] [--bevel:5px]",
        className,
      )}
      style={style}
    >
      <span className="truncate font-medium">{role}</span>
      <code
        className={cn(
          "truncate font-mono text-[0.6rem] text-muted-foreground",
          tokenClassName,
        )}
      >
        --{token}
      </code>
    </div>
  );
}
