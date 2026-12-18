import type { ReactNode } from "react";

import type { PreviewDeviceId } from "@/lib/preview-device";
import { ComponentShowcase } from "@/components/showcase/component-showcase";
import { FacetInstallPanel } from "@/components/showcase/facet-install-panel";
import { FacetComponentPreview } from "@/components/showcase/facet-preview";
import {
  getInstallationProps,
  type ShowcaseInstallSource,
} from "@/components/showcase/install-model";

export type FacetShowcaseProps = ShowcaseInstallSource & {
  fullscreenHref?: string;
  /** Preview inside a resizable device frame, opening at this device. */
  previewDevice?: PreviewDeviceId;
  /** Extra classes for the demo's stage, for a demo that needs more room. */
  stageClassName?: string;
  /** The demo, rendered here on the server so its code arrives with the page. */
  preview?: ReactNode;
  /**
   * Where a project adds the theme this item reads, once. Set, the manual
   * install points there rather than repeating the theme, and
   * `cssVariables` holds only what the item adds over it.
   */
  themeInstallHref?: string;
  /** Set right under the preview: how the component is used, in code. */
  usage?: ReactNode;
  /** Set between the preview and the installation, e.g. a specimen sheet. */
  specimens?: ReactNode;
  /** Set after the specimens: the props the component adds. */
  reference?: ReactNode;
};

/**
 * A Facet item's showcase: the demo on its grid, its usage, specimens and
 * API, then its installation. A server component; it imports no base-only
 * module, so a Facet page bundles only Facet's client code.
 */
export function FacetShowcase({
  fullscreenHref,
  previewDevice,
  stageClassName,
  preview,
  themeInstallHref,
  usage,
  specimens,
  reference,
  ...source
}: FacetShowcaseProps) {
  return (
    <ComponentShowcase
      preview={
        <FacetComponentPreview
          name={source.name}
          codeVariants={source.codeVariants}
          fullscreenHref={fullscreenHref}
          previewDevice={previewDevice}
          stageClassName={stageClassName}
          preview={preview}
        />
      }
      usage={usage}
      specimens={specimens}
      reference={reference}
      installation={
        <FacetInstallPanel
          {...getInstallationProps(source)}
          themeInstallHref={themeInstallHref}
        />
      }
    />
  );
}
