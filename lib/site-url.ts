/**
 * The registry's production origin. `getSiteUrl` falls back to it, and the
 * published payload (`registry.json` homepage, cross-item dependency URLs)
 * must use it verbatim — never a preview deployment's URL — which
 * `pnpm display:check` enforces.
 */
export const canonicalSiteUrl = "https://ui.ericts.com";

export function getSiteUrl() {
  const siteUrl =
    process.env.NEXT_PUBLIC_BASE_URL ??
    process.env.VERCEL_PROJECT_PRODUCTION_URL ??
    process.env.VERCEL_URL ??
    canonicalSiteUrl;

  const url = siteUrl.startsWith("http") ? siteUrl : `https://${siteUrl}`;

  return url.replace(/\/$/, "");
}

export function getRegistryItemUrl(name: string) {
  return `${getSiteUrl()}/r/${name}.json`;
}
