import { Geist, Geist_Mono } from "next/font/google";

/**
 * The site's own faces, Geist and Geist Mono. They are loaded here, by the
 * layouts that use them, rather than by the root layout: a font called in the
 * root layout is preloaded on every route, so the Facet section, which sets
 * its own faces, would download both and use neither.
 *
 * Next.js preloads a font on the routes whose layout or page calls it, so
 * the (app) and (view) layouts render `SiteFonts`. The root not-found page
 * does not: it belongs to the root layout, so a font it loaded would be
 * preloaded on every route again. It renders in the system faces that the
 * font tokens in app/globals.css fall back to.
 */
const geistSans = Geist({ subsets: ["latin"] });
const geistMono = Geist_Mono({ subsets: ["latin"] });

/**
 * `font-sans` and `font-mono` resolve to these variables (`@theme inline` in
 * app/globals.css). They are set on :root rather than on a wrapper so the
 * root element's own font and popups portaled to the body pick them up too.
 */
const siteFontCss = `:root {
  --font-geist-sans: ${geistSans.style.fontFamily};
  --font-geist-mono: ${geistMono.style.fontFamily};
}`;

export function SiteFonts() {
  return <style dangerouslySetInnerHTML={{ __html: siteFontCss }} />;
}
