import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Bold,
  Download,
  Italic,
  Mic,
  Pause,
  Play,
  Scissors,
  Share2,
  Underline,
} from "lucide-react";

import { facetRamp, getFacetThemeCss } from "@/lib/facet-theme";
import { getRegistryDisplayItems } from "@/lib/registry-display";
import { cn } from "@/lib/utils";
import { RegistryInstallCommand } from "@/components/registry-install-command";
import { CopyButton } from "@/registry/base/ui/copy-button";
import { FacetBadge } from "@/registry/facet/ui/facet-badge";
import {
  FacetButton,
  facetButtonVariants,
} from "@/registry/facet/ui/facet-button";
import {
  FacetCard,
  FacetCardContent,
  FacetCardDescription,
  FacetCardFooter,
  FacetCardHeader,
  FacetCardTitle,
} from "@/registry/facet/ui/facet-card";
import { FacetInput } from "@/registry/facet/ui/facet-input";
import { FacetKbd, FacetKbdGroup } from "@/registry/facet/ui/facet-kbd";
import {
  FacetTabs,
  FacetTabsList,
  FacetTabsTrigger,
} from "@/registry/facet/ui/facet-tabs";
import { FacetTextarea } from "@/registry/facet/ui/facet-textarea";
import {
  FacetToggleGroup,
  FacetToggleGroupItem,
} from "@/registry/facet/ui/facet-toggle-group";

export const metadata: Metadata = {
  title: "Facet",
  description:
    "Facet is a style for ericts/ui: the shadcn components cut as tiles, each a flat face ringed by four bevelled facets, in graphite, crimson and cream.",
};

const themeCss = getFacetThemeCss();

const rules = [
  {
    title: "A flat face for the text",
    body: "Every surface keeps one flat colour where its content sits. Nothing passes under the text but that colour.",
  },
  {
    title: "Four facets at the edge",
    body: "The face is ringed by four bevels that meet on true diagonals, so each surface reads as a cut tile.",
  },
  {
    title: "Raised or sunk",
    body: "Controls and cards stand up from the page; fields and tracks sink into it. A press turns a tile inside out.",
  },
  {
    title: "One action colour",
    body: "Crimson marks the action and a cream ring marks focus. Every text pairing is tested for contrast, in light and in dark.",
  },
] as const;

/** The hero's wall: decoration, drawn from the same tokens as the UI. */
const wall = [
  { tone: "card" },
  { tone: "card", icon: Mic },
  { tone: "secondary" },
  { tone: "card" },
  { tone: "secondary", icon: Scissors },
  { tone: "primary", icon: Play },
  { tone: "card" },
  { tone: "card", icon: Share2 },
  { tone: "card" },
  { tone: "card", icon: Pause },
  { tone: "secondary" },
  { tone: "card" },
] as const;

const toneClassName = {
  card: "bg-card text-muted-foreground",
  secondary: "bg-secondary text-muted-foreground",
  primary: "bg-primary text-primary-foreground",
} as const;

const sectionClassName = "mx-auto w-full max-w-6xl px-4 sm:px-8";
const headingClassName =
  "max-w-2xl text-3xl font-semibold tracking-[-0.03em] text-balance sm:text-4xl";

export default function FacetPage() {
  const componentCount = getRegistryDisplayItems("component", "facet").length;

  return (
    <main className="flex-1">
      <section
        className={cn(
          sectionClassName,
          "grid items-center gap-14 pt-20 pb-24 sm:pt-28 sm:pb-32 lg:grid-cols-[1fr_auto]",
        )}
      >
        <div>
          <p className="font-mono text-xs tracking-[0.2em] text-muted-foreground uppercase">
            A style for ericts/ui
          </p>
          <h1 className="mt-5 max-w-3xl text-5xl leading-none font-semibold tracking-[-0.045em] text-balance sm:text-7xl">
            Cut like a tile, read like a page.
          </h1>
          <p className="mt-6 max-w-xl text-lg text-pretty text-muted-foreground">
            Facet is the shadcn components you already know, cut as tiles. Every
            surface is a flat face ringed by four bevelled facets: the text sits
            on the face, and the facets catch the light. Where the light comes
            from is the theme&apos;s call, made once in its tokens.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <Link
              href="/facet/components"
              className={facetButtonVariants({
                size: "lg",
                className: "px-4",
              })}
            >
              Browse components
              <ArrowRight data-icon="inline-end" aria-hidden="true" />
            </Link>
            <Link
              href="#install"
              className={facetButtonVariants({
                variant: "ghost",
                size: "lg",
                className: "px-4",
              })}
            >
              Install the theme
            </Link>
          </div>
        </div>
        <div aria-hidden="true" className="grid w-fit grid-cols-4 gap-1.5">
          {wall.map(({ tone, ...tile }, index) => {
            const Icon = "icon" in tile ? tile.icon : null;

            return (
              <div
                key={index}
                className={cn(
                  "bevel relative grid size-16 place-items-center [--bevel:7px] sm:size-20 sm:[--bevel:9px]",
                  toneClassName[tone],
                )}
              >
                {Icon ? <Icon className="size-5" /> : null}
              </div>
            );
          })}
        </div>
      </section>

      <section className={cn(sectionClassName, "pb-24 sm:pb-32")}>
        <h2 className={headingClassName}>Four rules, all in the tokens.</h2>
        <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {rules.map((rule, index) => (
            <FacetCard key={rule.title} className="gap-3 p-6">
              <span className="font-mono text-xs text-muted-foreground">
                0{index + 1}
              </span>
              <h3 className="text-lg font-semibold tracking-tight">
                {rule.title}
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {rule.body}
              </p>
            </FacetCard>
          ))}
        </div>
      </section>

      <section className={cn(sectionClassName, "pb-24 sm:pb-32")}>
        <h2 className={headingClassName}>The ramp.</h2>
        <p className="mt-4 max-w-xl text-muted-foreground">
          Six shades, from the wells sunk into the page to the hover on a
          control. Switch the site between light and dark to see both ramps.
        </p>
        <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {facetRamp.map((step) => (
            <div
              key={step.token}
              className={cn(
                "relative flex aspect-[4/3] flex-col justify-end gap-1 p-4 text-sm",
                step.token === "muted" ? "bevel-inset" : "bevel",
              )}
              style={{ background: `var(--${step.token})` }}
            >
              <span className="font-medium">{step.role}</span>
              <code className="font-mono text-xs">--{step.token}</code>
            </div>
          ))}
        </div>
        <div className="mt-3 grid grid-cols-2 gap-3">
          <div className="bevel relative flex items-end bg-primary p-4 text-sm text-primary-foreground">
            <span className="font-medium">Action</span>
            <code className="ms-auto font-mono text-xs">--primary</code>
          </div>
          <div className="bevel relative flex items-end bg-card p-4 text-sm outline-2 outline-offset-2 outline-ring">
            <span className="font-medium">Focus</span>
            <code className="ms-auto font-mono text-xs">--ring</code>
          </div>
        </div>
      </section>

      <section className={cn(sectionClassName, "pb-24 sm:pb-32")}>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className={headingClassName}>Built from Facet components.</h2>
          <Link
            href="/facet/components"
            className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground outline-none hover:text-foreground focus-visible:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
          >
            All {componentCount} components
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
        <p className="mt-4 max-w-xl text-muted-foreground">
          Each one is the shadcn component with the same props, plus the bevel
          classes. Install them one at a time.
        </p>
        <div className="mt-12 grid gap-3 lg:grid-cols-[1.2fr_1fr]">
          <FacetCard>
            <FacetCardHeader>
              <FacetCardTitle>Export a take</FacetCardTitle>
              <FacetCardDescription>
                Rename it, pick a format, and add a note for the mix.
              </FacetCardDescription>
            </FacetCardHeader>
            <FacetCardContent className="flex flex-col gap-4">
              <FacetInput defaultValue="Night drive" aria-label="Take name" />
              <div className="flex flex-wrap items-center gap-3">
                <FacetTabs defaultValue="wav">
                  <FacetTabsList aria-label="Format">
                    <FacetTabsTrigger value="wav">WAV</FacetTabsTrigger>
                    <FacetTabsTrigger value="flac">FLAC</FacetTabsTrigger>
                    <FacetTabsTrigger value="mp3">MP3</FacetTabsTrigger>
                  </FacetTabsList>
                </FacetTabs>
                <FacetToggleGroup
                  variant="outline"
                  multiple
                  defaultValue={["bold"]}
                  aria-label="Note formatting"
                >
                  <FacetToggleGroupItem value="bold" aria-label="Bold">
                    <Bold aria-hidden="true" />
                  </FacetToggleGroupItem>
                  <FacetToggleGroupItem value="italic" aria-label="Italic">
                    <Italic aria-hidden="true" />
                  </FacetToggleGroupItem>
                  <FacetToggleGroupItem
                    value="underline"
                    aria-label="Underline"
                  >
                    <Underline aria-hidden="true" />
                  </FacetToggleGroupItem>
                </FacetToggleGroup>
              </div>
              <FacetTextarea
                placeholder="A note for the mix"
                aria-label="Note"
                rows={3}
              />
            </FacetCardContent>
            <FacetCardFooter className="flex-wrap gap-2">
              <FacetButton>
                <Download data-icon="inline-start" aria-hidden="true" />
                Export
              </FacetButton>
              <FacetButton variant="outline">Preview</FacetButton>
              <FacetButton variant="ghost" className="ms-auto">
                Cancel
              </FacetButton>
            </FacetCardFooter>
          </FacetCard>
          <div className="grid gap-3">
            <FacetCard>
              <FacetCardHeader>
                <FacetCardTitle>Status</FacetCardTitle>
              </FacetCardHeader>
              <FacetCardContent className="flex flex-wrap gap-2">
                <FacetBadge>Live</FacetBadge>
                <FacetBadge variant="secondary">Draft</FacetBadge>
                <FacetBadge variant="outline">v2.1</FacetBadge>
                <FacetBadge variant="destructive">Failed</FacetBadge>
              </FacetCardContent>
            </FacetCard>
            <FacetCard>
              <FacetCardHeader>
                <FacetCardTitle>Shortcuts</FacetCardTitle>
              </FacetCardHeader>
              <FacetCardContent className="flex flex-col gap-3 text-muted-foreground">
                <p className="flex items-center justify-between">
                  Record
                  <FacetKbdGroup>
                    <FacetKbd>⌘</FacetKbd>
                    <FacetKbd>R</FacetKbd>
                  </FacetKbdGroup>
                </p>
                <p className="flex items-center justify-between">
                  Search
                  <FacetKbdGroup>
                    <FacetKbd>⌘</FacetKbd>
                    <FacetKbd>K</FacetKbd>
                  </FacetKbdGroup>
                </p>
              </FacetCardContent>
            </FacetCard>
          </div>
        </div>
      </section>

      <section
        id="install"
        className={cn(sectionClassName, "scroll-mt-8 pb-24 sm:pb-32")}
      >
        <h2 className={headingClassName}>Install.</h2>
        <p className="mt-4 max-w-xl text-muted-foreground">
          Every Facet component brings the theme with it. To set the theme up on
          its own first, add it directly: it writes the tokens into your{" "}
          <code className="font-mono text-sm">:root</code> and{" "}
          <code className="font-mono text-sm">.dark</code> blocks and adds the
          three bevel utilities.
        </p>
        <RegistryInstallCommand name="facet-theme" className="mt-8" />
        <details className="group mt-6">
          <summary className="cursor-pointer text-sm font-medium text-muted-foreground outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring">
            Or paste the CSS yourself
          </summary>
          <FacetCard className="mt-4 py-0">
            <pre className="max-h-[28rem] overflow-auto p-5 pe-14 font-mono text-xs leading-relaxed">
              <code>{themeCss}</code>
            </pre>
            <CopyButton
              value={themeCss}
              variant="ghost"
              className="absolute top-2 right-2"
              aria-label="Copy the Facet theme"
              title="Copy theme"
            />
          </FacetCard>
        </details>
      </section>

      <footer
        className={cn(
          sectionClassName,
          "flex flex-wrap items-center justify-between gap-4 border-t py-10 text-sm text-muted-foreground",
        )}
      >
        <span>Facet is a style of ericts/ui.</span>
        <Link
          href="/"
          className="outline-none hover:text-foreground focus-visible:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
        >
          Back to the default style
        </Link>
      </footer>
    </main>
  );
}
