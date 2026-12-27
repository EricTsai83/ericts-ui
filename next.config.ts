import type { NextConfig } from "next";
import { createMDX } from "fumadocs-mdx/next";

import { fullscreenPreviewVariants } from "./lib/fullscreen-preview";
import { registryKindSegments } from "./lib/registry-kind";
import { renamedRegistryItems } from "./lib/registry-renames";

const nextConfig: NextConfig = {
  allowedDevOrigins: ["127.0.0.1"],
  devIndicators: false,
  experimental: {
    agentUpgrade: "security",
  },
  headers() {
    return [
      {
        source: "/_code/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex" }],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/registry",
        destination: "/blocks",
        permanent: false,
      },
      {
        // Rail Stage moved from the component catalog to blocks without a
        // rename, so preserve links to its former detail page.
        source: "/components/rail-stage",
        destination: "/blocks/rail-stage",
        permanent: false,
      },
      ...renamedRegistryItems.flatMap(([from, to]) => [
        // The item page lives under its kind's segment, and a rename does not
        // say which one that is. Redirecting all of them costs nothing — a name
        // only ever existed under one, and the others 404 either way.
        ...registryKindSegments.map((segment) => ({
          source: `/${segment}/${from}`,
          destination: `/${segment}/${to}`,
          permanent: false,
        })),
        {
          source: `/view/:style/${from}/:variant*`,
          destination: `/view/:style/${to}/:variant*`,
          permanent: false,
        },
        {
          source: `/r/${from}.json`,
          destination: `/r/${to}.json`,
          permanent: false,
        },
      ]),
    ];
  },
  async rewrites() {
    return {
      // Resolve shared query URLs to prerendered variants before page matching.
      // The browser keeps its original URL and receives the correct first render.
      beforeFiles: fullscreenPreviewVariants.map((variant) => ({
        source: "/view/:style/:name",
        has: [
          {
            type: "query" as const,
            key: "variant",
            value: variant,
          },
        ],
        destination: `/view/:style/:name/${variant}`,
      })),
      afterFiles: [
        {
          source: "/docs/:path*.md",
          destination: "/llm/:path*",
        },
      ],
      fallback: [],
    };
  },
};

const withMDX = createMDX();

export default withMDX(nextConfig);
