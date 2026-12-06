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
import { FacetLandscape } from "@/components/facet/facet-landscape";
import { CopyButton } from "@/registry/base/ui/copy-button";

export const metadata: Metadata = {
  title: "Facet",
  description:
    "Facet is a theme for ericts/ui: flat faces, hard edges, and one stepped ramp of shades, set entirely through the shadcn tokens.",
};

const themeCss = getFacetThemeCss();

const rules = [
  {
    title: "Flat faces",
    body: "Every surface is one colour. No gradient, shadow, or texture sits under the text, so nothing competes with it.",
  },
  {
    title: "Hard edges",
    body: "Corners are square. Radius is a token, so the same components take their usual shape again wherever you set it back.",
  },
  {
    title: "Stepped tones",
    body: "Elevation and state move one step along a single ramp: page, card, overlay; rest, hover. An edge is where two faces meet.",
  },
  {
    title: "One action colour",
    body: "Crimson marks the action and a cream ring marks focus. Every text pairing is tested for contrast, in light and in dark.",
  },
] as const;

const sectionClassName = "mx-auto w-full max-w-6xl px-4 sm:px-8";
const headingClassName =
  "max-w-2xl text-3xl font-semibold tracking-[-0.03em] text-balance sm:text-4xl";

export default function FacetPage() {
  return (
    <main className="flex-1">
      <section className="dark relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-background text-foreground">
        <FacetLandscape className="absolute inset-0 -z-10 size-full" />
        <div
          className={cn(
            sectionClassName,
            "flex flex-1 flex-col justify-center pt-28 pb-[38vh]",
          )}
        >
          <p className="font-mono text-xs tracking-[0.2em] text-muted-foreground uppercase">
            A theme for ericts/ui
          </p>
          <h1 className="mt-5 max-w-3xl text-5xl leading-none font-semibold tracking-[-0.045em] text-balance sm:text-7xl">
            Flat faces, hard edges.
          </h1>
          <p className="mt-6 max-w-xl text-lg text-pretty text-muted-foreground">
            Facet is a theme, not a component set. It sets the shadcn tokens to
            flat colours, square corners, and one stepped ramp of shades, so the
            components you already use change look without changing code.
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
      </section>

      <section className={cn(sectionClassName, "py-24 sm:py-32")}>
        <h2 className={headingClassName}>Four rules, all in the tokens.</h2>
        <div className="mt-12 grid gap-px border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {rules.map((rule, index) => (
            <div key={rule.title} className="flex flex-col gap-3 bg-card p-6">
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
          Six shades carry every surface and state. Switch the site between
          light and dark to see both ramps.
        </p>
        <div className="mt-12 grid grid-cols-2 border sm:grid-cols-3 lg:grid-cols-6">
          {facetRamp.map((step) => (
            <div
              key={step.token}
              className="flex aspect-[4/3] flex-col justify-end gap-1 p-4 text-sm"
              style={{ background: `var(--${step.token})` }}
            >
              <span className="font-medium">{step.role}</span>
              <code className="font-mono text-xs">--{step.token}</code>
            </div>
          ))}
        </div>
        <div className="mt-px grid grid-cols-2 border border-t-0">
          <div className="flex items-end bg-primary p-4 text-sm text-primary-foreground">
            <span className="font-medium">Action</span>
            <code className="ms-auto font-mono text-xs">--primary</code>
          </div>
          <div className="flex items-end bg-background p-4 text-sm outline-2 -outline-offset-6 outline-ring">
            <span className="font-medium">Focus</span>
            <code className="ms-auto font-mono text-xs text-muted-foreground">
              --ring
            </code>
          </div>
        </div>
      </section>

      <section className={cn(sectionClassName, "pb-24 sm:pb-32")}>
        <h2 className={headingClassName}>The components you already have.</h2>
        <p className="mt-4 max-w-xl text-muted-foreground">
          Everything below is the site&apos;s ordinary UI, unchanged. Only the
          tokens around it are Facet&apos;s.
        </p>
        <div className="mt-12 grid gap-4 lg:grid-cols-2">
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
          Paste this over the <code className="font-mono text-sm">:root</code>{" "}
          and <code className="font-mono text-sm">.dark</code> blocks in your
          global CSS. No component, dependency, or class changes.
        </p>
        <div className="relative mt-8 border bg-card">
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
    <div className={cn("flex flex-col gap-5 border bg-card p-6", className)}>
      <h3 className="font-mono text-xs tracking-[0.2em] text-muted-foreground uppercase">
        {title}
      </h3>
      {children}
    </div>
  );
}
