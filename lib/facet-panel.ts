/**
 * The surface of Facet's Card, for a demo that sets its parts on a panel of
 * its own layout: the raised panel, its bevel width, and the light theme's
 * face, which names the same color as `bg-card` and so must change with it.
 */
export const facetPanel =
  "bevel-panel relative bg-card text-sm [--bevel:var(--bevel-sm)] not-dark:[--bevel-panel-face:var(--card)]";
