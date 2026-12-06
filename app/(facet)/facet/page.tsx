import type { ReactNode } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Bold,
  CircleAlert,
  Download,
  Info,
  Italic,
  Mic,
  Pause,
  Play,
  Scissors,
  Share2,
  Underline,
} from "lucide-react";

import { facetRamp, getFacetThemeCss } from "@/lib/facet-theme";
import { cn } from "@/lib/utils";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Kbd, KbdGroup } from "@/components/ui/kbd";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { CopyButton } from "@/registry/base/ui/copy-button";

export const metadata: Metadata = {
  title: "Facet",
  description:
    "Facet is a theme for ericts/ui: every surface a flat face ringed by four bevelled facets, in graphite, crimson and cream.",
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
const tileClassName = "relative bg-card bevel [--bevel:5px]";

export default function FacetPage() {
  return (
    <main className="flex-1">
      <section
        className={cn(
          sectionClassName,
          "grid items-center gap-14 pt-32 pb-24 sm:pt-40 sm:pb-32 lg:grid-cols-[1fr_auto]",
        )}
      >
        <div>
          <p className="font-mono text-xs tracking-[0.2em] text-muted-foreground uppercase">
            A theme for ericts/ui
          </p>
          <h1 className="mt-5 max-w-3xl text-5xl leading-none font-semibold tracking-[-0.045em] text-balance sm:text-7xl">
            Cut like a tile, read like a page.
          </h1>
          <p className="mt-6 max-w-xl text-lg text-pretty text-muted-foreground">
            Facet is a theme, not a component set. Every surface is a flat face
            ringed by four bevelled facets: the text sits on the face, and the
            facets catch the light. Where the light comes from is the
            theme&apos;s call, made once in its tokens.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <Link
              href="#install"
              className={buttonVariants({ size: "lg", className: "px-4" })}
            >
              Get the theme
            </Link>
            <Link
              href="/components"
              className={buttonVariants({
                variant: "ghost",
                size: "lg",
                className: "px-4",
              })}
            >
              Browse components
              <ArrowRight data-icon="inline-end" aria-hidden="true" />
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
            <div
              key={rule.title}
              className={cn(tileClassName, "flex flex-col gap-3 p-6")}
            >
              <span className="font-mono text-xs text-muted-foreground">
                0{index + 1}
              </span>
              <h3 className="text-lg font-semibold tracking-tight">
                {rule.title}
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {rule.body}
              </p>
            </div>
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
        <h2 className={headingClassName}>The components you already have.</h2>
        <p className="mt-4 max-w-xl text-muted-foreground">
          Everything below is the site&apos;s ordinary UI. Only the tokens
          around it are Facet&apos;s.
        </p>
        <div className="mt-12 grid gap-3 lg:grid-cols-2">
          <Panel title="Button">
            <div className="flex flex-wrap gap-2">
              <Button>
                <Download data-icon="inline-start" aria-hidden="true" />
                Download
              </Button>
              <Button variant="secondary">Settings</Button>
              <Button variant="outline">Share</Button>
              <Button variant="ghost">Cancel</Button>
              <Button variant="destructive">Delete</Button>
              <Button variant="link">Learn more</Button>
            </div>
          </Panel>
          <Panel title="Badge and Kbd">
            <div className="flex flex-wrap items-center gap-2">
              <Badge>Live</Badge>
              <Badge variant="secondary">Draft</Badge>
              <Badge variant="outline">v2.1</Badge>
              <Badge variant="destructive">Failed</Badge>
              <Separator orientation="vertical" className="mx-2 h-5" />
              <KbdGroup>
                <Kbd>⌘</Kbd>
                <Kbd>K</Kbd>
              </KbdGroup>
            </div>
          </Panel>
          <Panel title="Input and Textarea">
            <div className="flex flex-col gap-3">
              <Input placeholder="Email address" aria-label="Email address" />
              <Textarea
                placeholder="What should we call this take?"
                aria-label="Take name"
                rows={3}
              />
            </div>
          </Panel>
          <Panel title="Tabs and Toggle Group">
            <div className="flex flex-col gap-4">
              <Tabs defaultValue="day">
                <TabsList>
                  <TabsTrigger value="day">Day</TabsTrigger>
                  <TabsTrigger value="week">Week</TabsTrigger>
                  <TabsTrigger value="month">Month</TabsTrigger>
                </TabsList>
                <TabsContent
                  value="day"
                  className="text-sm text-muted-foreground"
                >
                  Twelve takes recorded today.
                </TabsContent>
                <TabsContent
                  value="week"
                  className="text-sm text-muted-foreground"
                >
                  Forty-one takes this week.
                </TabsContent>
                <TabsContent
                  value="month"
                  className="text-sm text-muted-foreground"
                >
                  A hundred and six takes this month.
                </TabsContent>
              </Tabs>
              <ToggleGroup
                variant="outline"
                multiple
                defaultValue={["bold"]}
                aria-label="Text formatting"
              >
                <ToggleGroupItem value="bold" aria-label="Bold">
                  <Bold aria-hidden="true" />
                </ToggleGroupItem>
                <ToggleGroupItem value="italic" aria-label="Italic">
                  <Italic aria-hidden="true" />
                </ToggleGroupItem>
                <ToggleGroupItem value="underline" aria-label="Underline">
                  <Underline aria-hidden="true" />
                </ToggleGroupItem>
              </ToggleGroup>
            </div>
          </Panel>
          <Panel title="Alert" className="lg:col-span-2">
            <div className="grid gap-3 sm:grid-cols-2">
              <Alert>
                <Info aria-hidden="true" />
                <AlertTitle>Export ready</AlertTitle>
                <AlertDescription>
                  Your recording finished rendering.
                </AlertDescription>
              </Alert>
              <Alert variant="destructive">
                <CircleAlert aria-hidden="true" />
                <AlertTitle>Upload failed</AlertTitle>
                <AlertDescription>
                  The connection dropped at 64%.
                </AlertDescription>
              </Alert>
            </div>
          </Panel>
        </div>
      </section>

      <section
        id="install"
        className={cn(sectionClassName, "scroll-mt-8 pb-24 sm:pb-32")}
      >
        <h2 className={headingClassName}>Install.</h2>
        <p className="mt-4 max-w-xl text-muted-foreground">
          Paste this into your global CSS. It replaces your{" "}
          <code className="font-mono text-sm">:root</code> and{" "}
          <code className="font-mono text-sm">.dark</code> values and adds three
          utilities. Give a surface{" "}
          <code className="font-mono text-sm">relative bevel</code> to raise it,{" "}
          <code className="font-mono text-sm">bevel-inset</code> to sink it, and
          a text field <code className="font-mono text-sm">bevel-field</code>.
        </p>
        <div className={cn(tileClassName, "mt-8")}>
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
        </div>
      </section>

      <footer
        className={cn(
          sectionClassName,
          "flex flex-wrap items-center justify-between gap-4 border-t py-10 text-sm text-muted-foreground",
        )}
      >
        <span>Facet is a theme for ericts/ui.</span>
        <Link
          href="/"
          className="outline-none hover:text-foreground focus-visible:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
        >
          Back to the default theme
        </Link>
      </footer>
    </main>
  );
}

function Panel({
  title,
  className,
  children,
}: {
  title: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={cn(tileClassName, "flex flex-col gap-5 p-6", className)}>
      <h3 className="font-mono text-xs tracking-[0.2em] text-muted-foreground uppercase">
        {title}
      </h3>
      {children}
    </div>
  );
}
