/**
 * The three sizes Facet's section sets running text in, so a page reads as
 * one sheet rather than a sum of components each picking a size. A lede
 * opens a page; body is every paragraph, section intro and row note under a
 * heading; a caption names a cell or a part. Each sets its own line height in
 * the size class, so a size variant merged over it cannot drop the leading.
 */
export const facetType = {
  /** 17/28: the one paragraph under a page title. */
  lede: "facet-prose text-[1.0625rem]/7 text-pretty",
  /** 14/23: section intros, notes and disclosures. */
  body: "facet-prose text-sm/[1.4375rem] text-pretty",
  /** 13/20: the line under a cell's or a part's title. */
  caption: "facet-prose text-[0.8125rem]/5 text-pretty",
} as const;
