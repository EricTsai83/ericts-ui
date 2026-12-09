import type { CSSProperties, ReactNode } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { getFacetComponentEntries } from "@/lib/facet-site-nav.server";
import {
  facetFontVariables,
  facetRamp,
  getFacetThemeCss,
} from "@/lib/facet-theme";
import { cn } from "@/lib/utils";
import { FacetExportDemo } from "@/components/facet-export-demo";
import { FacetLinkButton } from "@/components/facet-link-button";
import {
  Cell,
  CellCaption,
  CellGrid,
  framedEyebrowClassName,
  FramedPageHeader,
  FramedSection,
  PagePager,
} from "@/components/framed-page";
import { RegistryInstallCommand } from "@/components/registry-install-command";
import { CopyButton } from "@/registry/base/ui/copy-button";
import { Button, buttonVariants } from "@/registry/facet/ui/button";
import { Card } from "@/registry/facet/ui/card";

export const metadata: Metadata = {
  title: "Facet",
  description:
    "Facet is a style for shadcn/ui from ericts/ui: the shadcn components cut as tiles, each a flat face ringed by four beveled facets, in graphite, crimson and cream.",
};

const themeCss = getFacetThemeCss();

/** How a Next.js project loads the faces the theme names. */
const fontLoadingSource = `// app/layout.tsx
import type { ReactNode } from "react";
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

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={\`\${tektur.variable} \${kodeMono.variable}\`}>
      <body>{children}</body>
    </html>
  );
}`;

const cellClassName = "gap-6 p-4 sm:p-8";
const cellPreviewClassName = "flex h-40 items-center justify-center";

export default function FacetPage() {
  const components = getFacetComponentEntries();

  return (
    <main className="flex flex-1 flex-col">
      <FramedPageHeader
        eyebrow="A style for shadcn/ui"
        title="Facet"
        description="The shadcn components cut as tiles, each a flat face ringed by four beveled facets, in graphite, crimson and cream."
      />

      <CellGrid className="border-b" listClassName="md:grid-cols-2">
        <Cell className="gap-10 p-4 sm:p-8 md:col-span-2 lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,28rem)] lg:items-center lg:p-12">
          <div>
            <h2 className="max-w-md text-4xl leading-[0.95] font-black tracking-[0.01em] text-balance uppercase font-stretch-condensed bevel-text sm:text-5xl">
              Beveled edges,{" "}
              <span className="text-primary [--bevel-ledge:var(--bevel-ledge-primary)] bevel-text">
                flat faces.
              </span>
            </h2>
            <p className="mt-4 max-w-md text-pretty text-muted-foreground">
              The facets catch the light; the text sits on one flat color, so it
              reads as clearly as anywhere else. Same props and parts as the
              components you already know, and one theme decides where the light
              falls.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <FacetLinkButton href="/facet/components">
                Browse components
                <ArrowRight data-icon="inline-end" aria-hidden="true" />
              </FacetLinkButton>
              {/* A plain anchor, so the browser jumps in the same task as the
                  click. Through Link the jump waited on the router's commit,
                  and landed partway through the Button rising. */}
              <a
                href="#install"
                className={buttonVariants({ variant: "outline" })}
              >
                Install the theme
              </a>
            </div>
            {/* Each figure reads above its label, so the column is reversed;
                `justify-end` packs it from the top, so a label that wraps
                grows downward and the figures stay on one line. */}
            <dl className="mt-10 grid max-w-md grid-cols-3 gap-6 text-sm">
              {[
                [String(components.length), "components"],
                ["1", "theme to install"],
                ["AA", "tested contrast"],
              ].map(([value, label]) => (
                <div
                  key={label}
                  className="flex flex-col-reverse justify-end gap-1"
                >
                  <dt className="text-muted-foreground">{label}</dt>
                  <dd className="text-2xl font-semibold tracking-tight tabular-nums">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="flex justify-center lg:justify-end">
            <FacetExportDemo />
          </div>
        </Cell>

        <MaterialCell
          title="Four facets, one face"
          description="Every surface keeps one flat color under its content. Four facets ring it and meet on true diagonals, lit from the upper left."
        >
          <div className="bevel relative size-24 bg-card [--bevel:14px]" />
        </MaterialCell>
        <MaterialCell
          title="Raised or sunk"
          description="Controls stand on a ledge and a press sinks them onto it, turning the tile inside out. Cards lie flat on the page; fields, tracks and wells sink into it."
        >
          <div className="flex items-center gap-4">
            <div className="bevel relative size-16 bg-card [--bevel:8px]" />
            <div className="bevel-inset relative size-16 bg-muted [--bevel:8px]" />
            <Button variant="outline">Press</Button>
          </div>
        </MaterialCell>
        <MaterialCell
          title="One action, one ring"
          description="Crimson marks the action and a square ring marks focus. Every text pairing, tints included, is tested for contrast."
        >
          <div className="flex items-center gap-5">
            <div className="bevel relative size-16 bg-primary [--bevel:8px]" />
            <div className="bevel relative size-16 bg-card outline-2 outline-offset-2 outline-ring outline-solid [--bevel:8px]" />
          </div>
        </MaterialCell>
        <Cell className={cellClassName}>
          <div className="grid grid-cols-4 gap-2">
            {facetRamp.map((step) => (
              <Swatch
                key={step.token}
                role={step.role}
                token={step.token}
                className={step.token === "muted" ? "bevel-inset" : "bevel"}
                style={{ background: `var(--${step.token})` }}
              />
            ))}
            <Swatch
              role="Action"
              token="primary"
              className="bevel bg-primary text-primary-foreground"
              tokenClassName="text-primary-foreground"
            />
            <Swatch
              role="Focus"
              token="ring"
              className="bevel bg-card outline-2 -outline-offset-5 outline-ring outline-solid"
            />
          </div>
          <CellCaption
            title="Colors"
            description="A graphite ramp from well to highlight, one crimson for the action and a cream ring for focus."
          />
        </Cell>
        <Cell className={cn(cellClassName, "md:col-span-2")}>
          <div className="grid gap-6 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] sm:items-end">
            <div>
              <p className="text-5xl leading-[0.9] font-black uppercase font-stretch-condensed bevel-text sm:text-6xl">
                Tektur
              </p>
              <p className="mt-3 text-xs font-semibold tracking-[0.06em] text-muted-foreground uppercase">
                Headlines condensed · labels in caps
              </p>
            </div>
            <div>
              <p className="font-mono text-3xl tabular-nums sm:text-4xl">
                −12.40 dB
              </p>
              <p className="mt-3 font-mono text-[0.6875rem] tracking-[0.2em] text-muted-foreground uppercase">
                Kode Mono · labels, code, readings
              </p>
            </div>
          </div>
          <CellCaption
            title="Type"
            description="Tektur's corners are cut on the same diagonals as the facets, so the type and the tiles share one geometry. The theme names the faces; your project loads them."
          />
        </Cell>
      </CellGrid>

      <FramedSection
        id="components"
        title="Components"
        description={`${components.length} components, each installed over shadcn's file of the same name.`}
        flush
      >
        <CellGrid listClassName="grid-cols-2 sm:grid-cols-3 lg:grid-cols-4">
          {components.map((component) => (
            <Cell key={component.name}>
              <Link
                href={component.href}
                className="flex h-full flex-col gap-1.5 p-5 transition-colors duration-100 ease-out outline-none hover:bg-accent hover:duration-0 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring focus-visible:outline-solid motion-reduce:transition-none"
              >
                <span className={cn(framedEyebrowClassName, "text-[0.65rem]")}>
                  {component.category}
                </span>
                <span className="text-sm font-medium">{component.title}</span>
              </Link>
            </Cell>
          ))}
        </CellGrid>
      </FramedSection>

      <FramedSection
        id="install"
        title="Install"
        description={
          <>
            Add the theme by name first. shadcn writes a theme&apos;s values
            over the ones a project already has only when the theme is named in
            the command; pulled in by a component, it keeps your colors, radius
            and fonts. Named, it replaces them in{" "}
            <code className="font-mono text-sm">:root</code>,{" "}
            <code className="font-mono text-sm">.dark</code> and{" "}
            <code className="font-mono text-sm">@theme</code>, points{" "}
            <code className="font-mono text-sm">font-sans</code> and{" "}
            <code className="font-mono text-sm">font-mono</code> at Tektur and
            Kode Mono, and adds the bevel utilities. Every component page names
            it in its command for the same reason.
          </>
        }
      >
        <RegistryInstallCommand name="facet-theme" />
        <p className="mt-6 max-w-2xl text-pretty text-muted-foreground">
          Each component then installs over shadcn&apos;s file of the same name,{" "}
          <code className="font-mono text-sm">button.tsx</code> or{" "}
          <code className="font-mono text-sm">card.tsx</code>, and keeps its
          exports, so every screen that imports it turns Facet without an edit.
          They are built on Base UI, so start from a Base UI shadcn style.
        </p>
        <p className="mt-6 max-w-2xl text-pretty text-muted-foreground">
          The theme names its faces but does not ship them. Load them in your
          root layout under these variable names; until you do, text falls back
          to the system sans and mono.
        </p>
        <Card className="mt-4 py-0">
          <pre className="overflow-auto p-5 pe-14 font-mono text-xs leading-relaxed">
            <code>{fontLoadingSource}</code>
          </pre>
          <CopyButton
            value={fontLoadingSource}
            variant="ghost"
            className="absolute top-2 right-2"
            aria-label="Copy the font setup"
            title="Copy font setup"
          />
        </Card>
        <details className="group mt-6">
          <summary className="cursor-pointer text-sm font-medium text-muted-foreground outline-none hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring focus-visible:outline-solid">
            Or paste the CSS yourself
          </summary>
          <Card className="mt-4 py-0">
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
          </Card>
        </details>
      </FramedSection>

      <PagePager
        label="Facet pages"
        next={{ href: "/facet/components", label: "Components" }}
      />
    </main>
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
        "relative flex aspect-[4/3] min-w-0 flex-col justify-end gap-0.5 p-2 text-xs",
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
