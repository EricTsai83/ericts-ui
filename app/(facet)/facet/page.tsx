import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Download } from "lucide-react";

import { getRegistryItem } from "@/lib/registry";
import { getRegistryNamespaceTarget } from "@/lib/registry-install";
import { getRegistryInstallCommand } from "@/lib/registry-install-command";
import { FacetInstallButton } from "@/components/facet/facet-install-button";
import { FacetLandscape } from "@/components/facet/facet-landscape";
import { FacetButton } from "@/registry/facet/ui/facet-button";
import { FacetPlate } from "@/registry/facet/ui/facet-plate";

export const metadata: Metadata = {
  title: "Facet",
  description:
    "Facet is a low-poly style for ericts/ui: solids cut at two corners, lit from the upper left, in one action colour.",
};

const rules = [
  {
    title: "Lit from the upper left",
    body: "Every solid takes the same light: its top and left bevels catch it, its right and bottom fall away, and its face splits into a lit and a base facet.",
  },
  {
    title: "Two corners cut",
    body: "The top-left and bottom-right corners are cut, each taking the bevel beside it. Cuts scale with the solid, from a keycap to a card.",
  },
  {
    title: "One action colour",
    body: "Crimson marks the one action on a surface. Everything else is graphite, and moonlight marks focus and the chosen option.",
  },
  {
    title: "Motion starts at the light",
    body: "Plates unfold from the lit corner, and a button's wedge widens on hover. Under reduced motion, everything is simply there.",
  },
];

const components = [
  {
    name: "facet-button",
    title: "Facet Button",
    description:
      "A solid with a darker wedge closing its far end that widens on hover.",
  },
  {
    name: "facet-plate",
    title: "Facet Plate",
    description:
      "The surface every Facet component is drawn with, and the unfold that opens it.",
  },
] as const;

export default function FacetPage() {
  const buttonInstall = getRegistryInstallCommand(
    getRegistryNamespaceTarget("facet-button"),
  );

  return (
    <main className="flex-1">
      <section className="relative isolate flex min-h-[100svh] flex-col overflow-hidden">
        <FacetLandscape className="absolute inset-0 -z-10 size-full" />
        <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-4 pt-28 pb-[38vh] sm:px-8">
          <p className="font-mono text-xs tracking-[0.2em] text-facet-muted-foreground uppercase">
            A style for ericts/ui
          </p>
          <h1 className="mt-5 max-w-3xl text-5xl leading-none font-semibold tracking-[-0.045em] text-balance sm:text-7xl">
            Solids, lit by the moon.
          </h1>
          <p className="mt-6 max-w-xl text-lg text-pretty text-facet-muted-foreground">
            Facet draws every surface as a low-poly solid: two corners cut, a
            bevelled rim lit from the upper left, and one colour for the one
            action.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
            <FacetInstallButton size="lg" command={buttonInstall}>
              Copy install command
            </FacetInstallButton>
            <Link
              href="/facet/components"
              className="inline-flex items-center gap-2 text-sm font-medium text-facet-muted-foreground outline-none hover:text-facet-foreground focus-visible:text-facet-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-facet-accent"
            >
              Browse components
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 py-28 sm:px-8 sm:py-36">
        <h2 className="max-w-2xl text-3xl font-semibold tracking-[-0.03em] text-balance sm:text-4xl">
          One material, four rules.
        </h2>
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {rules.map((rule, index) => (
            <FacetPlate
              key={rule.title}
              unfold="in-view"
              transition={{ delay: index * 0.07 }}
              className="flex flex-col gap-3"
            >
              <span className="font-mono text-xs text-facet-muted-foreground">
                0{index + 1}
              </span>
              <h3 className="text-lg font-semibold tracking-tight">
                {rule.title}
              </h3>
              <p className="text-sm leading-relaxed text-facet-muted-foreground">
                {rule.body}
              </p>
            </FacetPlate>
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 pb-28 sm:px-8 sm:pb-36">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="max-w-2xl text-3xl font-semibold tracking-[-0.03em] text-balance sm:text-4xl">
            Components
          </h2>
          <Link
            href="/facet/components"
            className="inline-flex items-center gap-2 text-sm font-medium text-facet-muted-foreground outline-none hover:text-facet-foreground focus-visible:text-facet-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-facet-accent"
          >
            All components
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
        <div className="mt-14 grid gap-4 lg:grid-cols-2">
          <FacetPlate className="flex flex-col gap-8 p-8">
            <div className="flex min-h-40 flex-wrap items-center justify-center gap-4">
              <FacetButton size="lg">
                <Download data-icon="inline-start" aria-hidden="true" />
                Download
              </FacetButton>
              <FacetButton variant="secondary" size="lg">
                Settings
              </FacetButton>
              <FacetButton variant="outline" size="lg">
                Share
              </FacetButton>
            </div>
            <ComponentCaption {...components[0]} />
          </FacetPlate>
          <FacetPlate className="flex flex-col gap-8 p-8">
            <div className="grid min-h-40 grid-cols-3 items-center gap-3">
              {["Record", "Trim", "Share"].map((label, index) => (
                <FacetPlate
                  key={label}
                  cut="sm"
                  unfold="in-view"
                  transition={{ delay: 0.2 + index * 0.07 }}
                  solidClassName={
                    index === 0
                      ? undefined
                      : "[--facet-face-a:var(--facet-solid-face)]"
                  }
                  className="flex aspect-square items-end p-3 text-sm font-medium"
                >
                  {label}
                </FacetPlate>
              ))}
            </div>
            <ComponentCaption {...components[1]} />
          </FacetPlate>
        </div>
      </section>

      <footer className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-4 border-t border-facet-foreground/10 px-4 py-10 text-sm text-facet-muted-foreground sm:px-8">
        <span>Facet is a style of ericts/ui.</span>
        <Link
          href="/"
          className="outline-none hover:text-facet-foreground focus-visible:text-facet-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-facet-accent"
        >
          Back to the default style
        </Link>
      </footer>
    </main>
  );
}

function ComponentCaption({
  name,
  title,
  description,
}: {
  name: string;
  title: string;
  description: string;
}) {
  return (
    <div className="flex flex-col gap-2">
      <Link
        href={getRegistryItem(name)?.href ?? "/facet/components"}
        className="inline-flex w-fit items-center gap-2 text-lg font-semibold tracking-tight outline-none hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-facet-accent"
      >
        {title}
        <ArrowRight className="size-4" aria-hidden="true" />
      </Link>
      <p className="text-sm text-facet-muted-foreground">{description}</p>
      <code className="mt-2 font-mono text-xs break-all text-facet-muted-foreground/80">
        {getRegistryInstallCommand(getRegistryNamespaceTarget(name))}
      </code>
    </div>
  );
}
