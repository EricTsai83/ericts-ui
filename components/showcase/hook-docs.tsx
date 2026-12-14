import type { ReactNode } from "react";

import type { ComponentCodeFile } from "@/lib/code-model";
import { CodeSnippet, InlineCode } from "@/components/registry-prose";

/**
 * The prose a hook's page sets around its demo and its installation. Server
 * components: the page renders them and hands them to the showcase as
 * slots, so the prose ships as markup, not as JavaScript on every page.
 */

type HookIntroCopy = {
  title: string;
  description: ReactNode;
};

const hookIntros: Partial<Record<string, HookIntroCopy>> = {
  "use-reduced-motion": {
    title: "Why this hook matters",
    description: (
      <>
        <InlineCode>useReducedMotion</InlineCode> lets a component respect the
        user&apos;s{" "}
        <a
          href="https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/%40media/prefers-reduced-motion"
          target="_blank"
          rel="noreferrer"
          className="font-medium text-foreground underline decoration-border underline-offset-4 transition-colors hover:decoration-foreground"
        >
          reduced-motion preference
        </a>{" "}
        without changing what the interface means. The local hook gives
        components the same preference signal without adding a motion-library
        dependency; the preview controls only simulate Standard and Reduced
        states so both paths can be compared on the page.
      </>
    ),
  },
  "use-element-height": {
    title: "Animate to real content height",
    description: (
      <>
        <InlineCode>useElementHeight</InlineCode> measures one rendered element
        and gives a container a stable pixel height to animate toward. It is the
        right fit for accordions, collapsibles, step flows, drawers, and panels
        where the width is fixed but the content height changes.
      </>
    ),
  },
  "use-element-size-map": {
    title: "Measure multiple layouts before they become active",
    description: (
      <>
        <InlineCode>useElementSizeMap</InlineCode> stores width and height by
        key, so a component can animate an outer shell, highlight, toolbar, or
        floating panel toward the measured size of the selected item. It is
        useful when inactive content still needs to define the next layout
        target.
      </>
    ),
  },
};

/** What a hook is for, over its demo; nothing for a hook without one. */
export function HookIntro({ name }: { name: string }) {
  const intro = hookIntros[name];

  if (!intro) {
    return null;
  }

  return (
    <div className="flex max-w-3xl flex-col gap-2">
      <h2 className="text-2xl font-semibold tracking-tight">{intro.title}</h2>
      <p className="text-sm leading-6 text-foreground">{intro.description}</p>
    </div>
  );
}

/**
 * Notes set under a hook's installation; only `use-reduced-motion` has them,
 * weighing the local hook against Motion's own.
 */
export function HookInstallationNotes({
  name,
  snippets,
}: {
  name: string;
  snippets: ComponentCodeFile[];
}) {
  if (name !== "use-reduced-motion") {
    return null;
  }

  const [reducedMotionSnippet, motionConfigSnippet] = snippets;

  return (
    <section className="flex max-w-3xl flex-col gap-6 border-t pt-6">
      <div className="flex flex-col gap-2">
        <h3 className="text-base font-semibold">Choose the right trade-off</h3>
        <p className="text-sm leading-6 text-foreground">
          The local hook does one job: it reads{" "}
          <InlineCode>prefers-reduced-motion</InlineCode> with{" "}
          <InlineCode>matchMedia</InlineCode>, syncs the current value after
          mount, and removes its change listener during cleanup. That gives
          components the same reduced-motion branch point as Motion&apos;s{" "}
          <InlineCode>useReducedMotion</InlineCode> hook, without installing
          Motion or adding its bundle weight.
        </p>
      </div>
      <article className="flex flex-col gap-3 text-sm leading-6 text-foreground">
        <h4 className="text-base font-semibold text-foreground">
          Using Motion
        </h4>
        <p>
          If Motion already drives the component&apos;s animations, use
          Motion&apos;s <InlineCode>useReducedMotion</InlineCode> instead. It
          keeps the decision inside the same API you use for variants,
          transitions, and animated values, which is usually clearer than mixing
          in a separate local hook.
        </p>
        {reducedMotionSnippet ? (
          <CodeSnippet snippet={reducedMotionSnippet} />
        ) : null}
        <p>
          For a larger Motion tree, set the preference once with{" "}
          <InlineCode>MotionConfig</InlineCode>. This is useful when a parent
          should make every Motion child follow the user&apos;s device
          preference by default.
        </p>
        {motionConfigSnippet ? (
          <CodeSnippet snippet={motionConfigSnippet} />
        ) : null}
      </article>
    </section>
  );
}
