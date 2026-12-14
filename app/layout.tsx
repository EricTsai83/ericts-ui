import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import type {
  SearchLink,
  SearchProviderProps,
} from "fumadocs-ui/contexts/search";
import { RootProvider } from "fumadocs-ui/provider/next";

import "./globals.css";

import { getDefaultRegistrySearchItems } from "@/lib/component-search";
import { primaryNavItems, styleNavItems } from "@/lib/navigation";
import { siteConfig, siteOgImage } from "@/lib/site-config";
import { source } from "@/lib/source";
import {
  DocsSearchDialog,
  type DocsSearchDialogProps,
} from "@/components/docs-search";
import { ThemeShortcut } from "@/components/theme-shortcut";

export const metadata: Metadata = {
  title: {
    default: siteConfig.name,
    template: `%s - ${siteConfig.name}`,
  },
  metadataBase: new URL(siteConfig.url),
  description: siteConfig.description,
  authors: [{ name: "Eric Tsai", url: siteConfig.url }],
  creator: "Eric Tsai",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.url,
    title: siteConfig.name,
    description: siteConfig.description,
    siteName: siteConfig.name,
    images: [
      {
        url: siteOgImage.path,
        width: siteOgImage.width,
        height: siteOgImage.height,
        alt: siteOgImage.alt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.name,
    description: siteConfig.description,
    images: [siteOgImage.path],
  },
};

// The registry entries are computed here, on the server, and handed to the
// client dialog as props, so the registry index stays out of the browser bundle.
// RootProvider types `search` against fumadocs' default dialog; the provider
// spreads `options` into whichever `SearchDialog` it is given.
const search = {
  SearchDialog: DocsSearchDialog,
  links: getSearchLinks(),
  options: {
    api: "/api/search",
    registryItems: getDefaultRegistrySearchItems(),
  },
} satisfies Partial<SearchProviderProps<DocsSearchDialogProps>>;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="flex min-h-screen flex-col bg-background text-foreground antialiased">
        <RootProvider search={search as Partial<SearchProviderProps>}>
          <ThemeShortcut />
          {children}
        </RootProvider>
        <Analytics />
      </body>
    </html>
  );
}

function getSearchLinks(): SearchLink[] {
  const docsLinks = source
    .getPages()
    .map(
      (page) => [page.data.title ?? page.url, page.url] satisfies SearchLink,
    );
  const links = [
    ...[...primaryNavItems, ...styleNavItems].map(
      (item) => [item.label, item.href] satisfies SearchLink,
    ),
    ...docsLinks,
  ];
  const seen = new Set<string>();

  return links.filter(([, href]) => {
    if (seen.has(href)) {
      return false;
    }

    seen.add(href);
    return true;
  });
}
