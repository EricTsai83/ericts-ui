import type { CSSProperties, ReactNode } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { getFacetComponentEntries } from "@/lib/facet-site-nav.server";
import { facetRamp, getFacetThemeCss } from "@/lib/facet-theme";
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
    "Facet is a style for ericts/ui: the shadcn components cut as tiles, each a flat face ringed by four beveled facets, in graphite, crimson and cream.",
};

const themeCss = getFacetThemeCss();

const cellClassName = "gap-6 p-4 sm:p-8";
const cellPreviewClassName = "flex h-40 items-center justify-center";

export default function FacetPage() {
  const components = getFacetComponentEntries();

  return (
    <main className="flex flex-1 flex-col">
      <FramedPageHeader
        eyebrow="A style for ericts/ui"
        title="Facet"
        description="The shadcn components cut as tiles, each a flat face ringed by four beveled facets, in graphite, crimson and cream."
      />

      <CellGrid className="border-b" listClassName="md:grid-cols-2">
        <Cell className="gap-10 p-4 sm:p-8 md:col-span-2 lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,28rem)] lg:items-center lg:p-12">
          <div>
            <h2 className="max-w-md text-3xl leading-[1.05] font-semibold tracking-[-0.04em] text-balance sm:text-4xl">
              Beveled edges, flat faces.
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
            <dl className="mt-10 grid max-w-sm grid-cols-3 gap-6 text-sm">
              {[
                [String(components.length), "components"],
                ["1", "theme to install"],
                ["AA", "tested contrast"],
              ].map(([value, label]) => (
                <div key={label} className="flex flex-col-reverse gap-1">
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
            Every Facet component brings the theme with it. To set the theme up
            on its own first, add it directly: it writes the tokens into your{" "}
            <code className="font-mono text-sm">:root</code> and{" "}
            <code className="font-mono text-sm">.dark</code> blocks and adds the
            bevel utilities.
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
