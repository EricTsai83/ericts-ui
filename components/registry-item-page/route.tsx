import type { ReactNode } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import {
  getRegistryKindFromSegment,
  registryKindSegments,
} from "@/lib/registry-kind";
import type { RegistryStyle } from "@/lib/registry-style";
import {
  generateRegistryItemStaticParams,
  getRegistryItemMetadata,
  type RegistryItemPageProps,
} from "@/components/registry-item-page/data";

export type RegistryItemRouteProps = {
  params: Promise<{
    kind: string;
    name: string;
  }>;
};

/**
 * The `[kind]/[name]` route of one style's section: its static params,
 * metadata and page. Each route file builds its own and exports the parts,
 * keeping its segment config (`dynamicParams`) written out literally, since
 * Next.js reads that statically. The style's page is passed in rather than
 * imported here, so a route's module graph holds only its own style's page.
 */
export function createRegistryItemRoute({
  style,
  ItemPage,
}: {
  style: RegistryStyle;
  ItemPage: (props: RegistryItemPageProps) => Promise<ReactNode>;
}) {
  function generateStaticParams() {
    return registryKindSegments.flatMap((segment) => {
      const kind = getRegistryKindFromSegment(segment);

      if (!kind) {
        return [];
      }

      return generateRegistryItemStaticParams(kind, style).map(({ name }) => ({
        kind: segment,
        name,
      }));
    });
  }

  async function generateMetadata({
    params,
  }: RegistryItemRouteProps): Promise<Metadata> {
    const { kind: segment, name } = await params;
    const kind = getRegistryKindFromSegment(segment);

    if (!kind) {
      return {};
    }

    return getRegistryItemMetadata({ name, kind, style });
  }

  async function RegistryItemRoutePage({ params }: RegistryItemRouteProps) {
    const { kind: segment, name } = await params;
    const kind = getRegistryKindFromSegment(segment);

    if (!kind) {
      notFound();
    }

    return <ItemPage name={name} kind={kind} />;
  }

  return {
    generateStaticParams,
    generateMetadata,
    Page: RegistryItemRoutePage,
  };
}
