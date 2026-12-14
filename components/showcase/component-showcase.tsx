import type { ReactNode } from "react";

/**
 * The column every item page sets its showcase in, whatever its style: the
 * demo, then the item's own docs, then how to install it. Each slot is
 * rendered by the page for its style, so this shell imports no style's
 * components and a page bundles only its own style's client code.
 */
export function ComponentShowcase({
  preview,
  usage,
  specimens,
  reference,
  guide,
  installation,
}: {
  /** The demo, with its source. */
  preview: ReactNode;
  /** Set right under the preview: how the component is used, in code. */
  usage?: ReactNode;
  /** Set between the preview and the installation, e.g. a specimen sheet. */
  specimens?: ReactNode;
  /** Set after the specimens: the props the component adds. */
  reference?: ReactNode;
  /** The item's long-form guide, when it has one. */
  guide?: ReactNode;
  installation: ReactNode;
}) {
  return (
    <div className="flex max-w-full min-w-0 flex-col gap-12">
      {preview}
      {usage}
      {specimens}
      {reference}
      {guide}
      {installation}
    </div>
  );
}
