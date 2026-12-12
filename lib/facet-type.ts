/**
 * The three roles Facet's section sets running text in, so a page reads as
 * one sheet rather than a sum of components each picking a size. A lede
 * opens a page; body is every paragraph, section intro and row note under a
 * heading; a caption names a cell or a part. Each sets its own line height in
 * the size class, so a size variant merged over it cannot drop the leading.
 * A lede and a caption run one to three lines, so they balance them and never
 * end on a two- or three-word line; body runs longer and wraps pretty,
 * except a specimen row's note, which balances too, so the 76ch note over
 * a plate never ends on a two- or three-word tail.
 */
export const facetType = {
  /** 17/28: the one paragraph under a page title. */
  lede: "facet-prose text-[1.0625rem]/7 text-balance",
  /** 14/23: section intros, notes and disclosures. */
  body: "facet-prose text-sm/[1.4375rem] text-pretty",
  /**
   * 14/22: the line under a cell's or a part's title (an index cell, a home
   * feature cell), at body's size so every secondary line in the section is
   * one size, as specimen notes are; a 22px line, a step tighter than
   * body's, as a caption runs one to three lines under its title.
   */
  caption: "facet-prose text-sm/[1.375rem] text-balance",
} as const;
