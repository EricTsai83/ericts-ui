import { getSiteUrl } from "@/lib/site-url";

export const siteConfig = {
  name: "ericts/ui Registry",
  url: getSiteUrl(),
  description:
    "Extensions for shadcn/ui: animated components, hooks, and blocks to add to your app, and new styles for the components you already have.",
  links: {
    github: "https://github.com/EricTsai83/ericts-ui",
  },
} as const;

export const siteOgImage = {
  path: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: siteConfig.name,
} as const;
