/**
 * The GitHub themes' token colors that fall short of 4.5:1 on a Facet code
 * well (`--muted`: cream in light, graphite in dark), each replaced by the
 * same hue darkened (light) or lifted (dark) until it holds 4.5:1. Comments,
 * keywords, tags, variables and links in light; comments in dark. Shiki
 * applies them per theme to a Facet item's source in the site's default code
 * block; a Facet well sets code in the theme's own palette instead
 * (`facetSyntaxTheme`).
 */
export const facetWellColorReplacements = {
  "github-light": {
    "#6a737d": "#59616b",
    "#d73a49": "#b62a3a",
    "#22863a": "#1b6f30",
    "#e36209": "#9e420b",
    "#0366d6": "#025cc2",
  },
  "github-dark": {
    "#6a737d": "#7d8590",
  },
};
