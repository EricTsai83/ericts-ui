import type { ReactNode } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { facetRamp, getFacetThemeCss } from "@/lib/facet-theme";
import { getStaticRegistryBrowseModel } from "@/lib/registry-browse.server";
import { getRegistryDisplayItem } from "@/lib/registry-display";
import { cn } from "@/lib/utils";
import { FacetExportDemo } from "@/components/facet-export-demo";
import { RegistryInstallCommand } from "@/components/registry-install-command";
import { CopyButton } from "@/registry/base/ui/copy-button";
import { Button, buttonVariants } from "@/registry/facet/ui/button";
import { Card } from "@/registry/facet/ui/card";

export const metadata: Metadata = {
  title: "Facet",
  description:
    "Facet is a style for ericts/ui: the shadcn components cut as tiles, each a flat face ringed by four bevelled facets, in graphite, crimson and cream.",
};

const themeCss = getFacetThemeCss();

const sectionClassName = "mx-auto w-full max-w-6xl px-4 sm:px-8";
const headingClassName =
  "max-w-2xl text-3xl font-semibold tracking-[-0.03em] text-balance sm:text-4xl";
const eyebrowClassName =
  "font-mono text-xs tracking-[0.2em] text-muted-foreground uppercase";

export default function FacetPage() {
  const components = getStaticRegistryBrowseModel("component", "facet")
    .groups.flatMap((group) =>
      group.items.map((item) => ({ ...item, category: group.label })),
    )
    .flatMap((item) => {
      const href = getRegistryDisplayItem(item.name)?.href;

      return href
        ? [{ ...item, href, title: item.title.replace(/^Facet /, "") }]
        : [];
    });

  return (
    <main className="flex-1">
      <section
        className={cn(
          sectionClassName,
          "grid items-center gap-12 pt-14 pb-20 sm:pt-20 sm:pb-28 lg:grid-cols-[1fr_minmax(0,28rem)] lg:gap-16",
        )}
      >
        <div>
          <p className={eyebrowClassName}>A style for ericts/ui</p>
          <h1 className="mt-5 max-w-3xl text-5xl leading-[0.95] font-semibold tracking-[-0.045em] text-balance sm:text-7xl">
            Cut like a tile, read like a page.
          </h1>
          <p className="mt-6 max-w-xl text-lg text-pretty text-muted-foreground">
            Facet is the shadcn components you already know, cut as tiles: a
            flat face for the text, four bevelled facets to catch the light.
            Same props, same parts. One theme decides where the light falls.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Link
              href="/facet/components"
              className={buttonVariants({ size: "lg" })}
            >
              Browse components
              <ArrowRight data-icon="inline-end" aria-hidden="true" />
            </Link>
            <Link
              href="#install"
              className={buttonVariants({
                variant: "outline",
                size: "lg",
              })}
            >
              Install the theme
            </Link>
          </div>
          <dl className="mt-12 grid max-w-md grid-cols-3 gap-6 text-sm">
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
      </section>

      <section className={cn(sectionClassName, "pb-20 sm:pb-28")}>
        <p className={eyebrowClassName}>The material</p>
        <h2 className={cn(headingClassName, "mt-4")}>
          Three rules, all in the tokens.
        </h2>
        <div className="mt-10 grid gap-3 md:grid-cols-3">
          <MaterialRule
            title="Four facets, one face"
            body="Every surface keeps one flat colour under its content. Four facets ring it and meet on true diagonals, lit from the upper left."
          >
            <div className="bevel relative size-28 bg-card [--bevel:16px]" />
          </MaterialRule>
          <MaterialRule
            title="Raised or sunk"
            body="Controls and cards stand up from the page; fields, tracks and wells sink into it. A press turns a tile inside out."
          >
            <div className="flex items-center gap-4">
              <div className="bevel relative size-16 bg-card [--bevel:8px]" />
              <div className="bevel-inset relative size-16 bg-muted [--bevel:8px]" />
              <Button variant="outline">Press</Button>
            </div>
          </MaterialRule>
          <MaterialRule
            title="One action, one ring"
            body="Crimson marks the action and a square ring marks focus. Every text pairing, tints included, is tested for contrast."
          >
            <div className="flex items-center gap-5">
              <div className="bevel relative size-16 bg-primary [--bevel:8px]" />
              <div className="bevel relative size-16 bg-card outline-2 outline-offset-2 outline-ring outline-solid [--bevel:8px]" />
            </div>
          </MaterialRule>
        </div>

        <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
          {facetRamp.map((step) => (
            <div
              key={step.token}
              className={cn(
                "relative flex aspect-[4/3] flex-col justify-end gap-0.5 p-3 text-sm",
                step.token === "muted" ? "bevel-inset" : "bevel",
              )}
              style={{ background: `var(--${step.token})` }}
            >
              <span className="font-medium">{step.role}</span>
              <code className="font-mono text-xs text-muted-foreground">
                --{step.token}
              </code>
            </div>
          ))}
          <div className="bevel relative flex aspect-[4/3] flex-col justify-end gap-0.5 bg-primary p-3 text-sm text-primary-foreground">
            <span className="font-medium">Action</span>
            <code className="font-mono text-xs">--primary</code>
          </div>
          <div className="bevel relative flex aspect-[4/3] flex-col justify-end gap-0.5 bg-card p-3 text-sm outline-2 -outline-offset-6 outline-ring outline-solid">
            <span className="font-medium">Focus</span>
            <code className="font-mono text-xs text-muted-foreground">
              --ring
            </code>
          </div>
        </div>
      </section>

      <section className={cn(sectionClassName, "pb-20 sm:pb-28")}>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className={eyebrowClassName}>The set</p>
            <h2 className={cn(headingClassName, "mt-4")}>
              Every component, one key each.
            </h2>
          </div>
          <Link
            href="/facet/components"
            className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground outline-none hover:text-foreground focus-visible:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring focus-visible:outline-solid"
          >
            See them all live
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
        <ul className="mt-10 grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-8">
          {components.map((component, index) => (
            <li key={component.name}>
              <Link
                href={component.href}
                className={cn(
                  "bevel relative flex aspect-[5/3] flex-col justify-between p-3 text-sm font-medium transition duration-100 ease-out outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring focus-visible:outline-solid active:bevel-inset active:translate-y-(--bevel) active:duration-0 motion-reduce:transition-none sm:aspect-square",
                  index === 0
                    ? "bg-primary text-primary-foreground [--bevel-ledge:var(--bevel-ledge-primary)] hover:bg-(--primary-hover) active:bg-(--primary-active)"
                    : "bg-card hover:bg-(--card-hover) active:bg-muted",
                )}
              >
                <span
                  className={cn(
                    "font-mono text-[0.65rem] tracking-[0.14em] text-balance uppercase",
                    index === 0
                      ? "text-primary-foreground"
                      : "text-muted-foreground",
                  )}
                >
                  {component.category}
                </span>
                {component.title}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section
        id="install"
        className={cn(sectionClassName, "scroll-mt-20 pb-20 sm:pb-28")}
      >
        <p className={eyebrowClassName}>Install</p>
        <h2 className={cn(headingClassName, "mt-4")}>
          One theme, then any tile.
        </h2>
        <p className="mt-4 max-w-xl text-muted-foreground">
          Every Facet component brings the theme with it. To set the theme up on
          its own first, add it directly: it writes the tokens into your{" "}
          <code className="font-mono text-sm">:root</code> and{" "}
          <code className="font-mono text-sm">.dark</code> blocks and adds the
          bevel utilities.
        </p>
        <RegistryInstallCommand name="facet-theme" className="mt-8" />
        <p className="mt-6 max-w-xl text-muted-foreground">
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
      </section>

      <footer className="border-t">
        <div
          className={cn(
            sectionClassName,
            "flex flex-wrap items-center justify-between gap-4 py-10 text-sm text-muted-foreground",
          )}
        >
          <span>Facet is a style of ericts/ui.</span>
          <Link
            href="/"
            className="outline-none hover:text-foreground focus-visible:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring focus-visible:outline-solid"
          >
            Back to the default style
          </Link>
        </div>
      </footer>
    </main>
  );
}

function MaterialRule({
  title,
  body,
  children,
}: {
  title: string;
  body: string;
  children: ReactNode;
}) {
  return (
    <Card className="gap-0 p-2">
      <div className="bevel-inset relative flex h-44 items-center justify-center bg-muted">
        {children}
      </div>
      <div className="grid gap-2 px-3 pt-4 pb-3">
        <h3 className="text-base font-semibold tracking-tight">{title}</h3>
        <p className="text-sm leading-relaxed text-pretty text-muted-foreground">
          {body}
        </p>
      </div>
    </Card>
  );
}
