import type { ReactNode } from "react";

import type { PreviewDeviceId } from "@/lib/preview-device";
import { BaseInstallPanel } from "@/components/showcase/base-install-panel";
import {
  BaseComponentPreview,
  HookPreview,
} from "@/components/showcase/base-preview";
import { ComponentShowcase } from "@/components/showcase/component-showcase";
import {
  getInstallationProps,
  type ShowcaseInstallSource,
} from "@/components/showcase/install-model";

export type BaseShowcaseProps = ShowcaseInstallSource & {
  type?: string;
  fullscreenHref?: string;
  /** Preview inside a resizable device frame, opening at this device. */
  previewDevice?: PreviewDeviceId;
  /** Over a hook's demo: what the hook is for. */
  hookIntro?: ReactNode;
  /** The item's long-form guide, set between the demo and the installation. */
  guide?: ReactNode;
  /** Set at the end of the installation, such as a hook's trade-offs. */
  installationNotes?: ReactNode;
};

/**
 * A base item's showcase: the demo card, or a hook's demo and code, then
 * its guide and installation. A server component; it imports no Facet
 * module, so none ships on a base page.
 */
export function BaseShowcase({
  type,
  fullscreenHref,
  previewDevice,
  hookIntro,
  guide,
  installationNotes,
  ...source
}: BaseShowcaseProps) {
  const installation = getInstallationProps(source);

  if (type === "registry:hook") {
    return (
      <ComponentShowcase
        preview={
          <HookPreview
            name={source.name}
            codeVariants={source.codeVariants}
            fullscreenHref={fullscreenHref}
            intro={hookIntro}
          />
        }
        installation={
          // A hook's code shows as its own variants; there is no CSS-only
          // copy of a hook to install.
          <BaseInstallPanel
            {...installation}
            hasCssOnlyVariant={false}
            cssOnlyFiles={[]}
            notes={installationNotes}
          />
        }
      />
    );
  }

  return (
    <ComponentShowcase
      preview={
        <BaseComponentPreview
          name={source.name}
          codeVariants={source.codeVariants}
          fullscreenHref={fullscreenHref}
          previewDevice={previewDevice}
        />
      }
      guide={guide}
      installation={
        <BaseInstallPanel {...installation} notes={installationNotes} />
      }
    />
  );
}
