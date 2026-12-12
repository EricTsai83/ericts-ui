import type { RegistryStyle } from "@/lib/registry-style";

/**
 * The site chrome an item page draws around a demo, per style, so a style's
 * pages are cut from the same material as its components. Keyed by style, so
 * a new style fails to typecheck until it says how its pages look.
 */
export type RegistryStyleSurfaces = {
  /** The card holding the preview and its source. */
  frame: string;
  /** The preview's own canvas inside the card. */
  stage: string;
  /** The canvas's least height and its padding, for a demo with no frame. */
  stageSize: string;
  /** The bar above the preview that switches implementations. */
  toolbar: string;
  /** The source panel under the preview. */
  code: string;
  /** The color of the file-type icon on a source tab. */
  fileIcon: string;
  /**
   * What marks a source file: `language`, a glyph per language (an atom
   * for TSX); `file`, one outlined file-code glyph at 14px for every file,
   * the one Facet's code panels head their files with.
   */
  fileGlyph: "language" | "file";
  /**
   * How hidden source shows: `peek` fades its first lines under the button
   * that opens it, `bar` folds it to one row with the file's length and the
   * button, for a style whose material has no soft fades.
   */
  collapsedCode: "peek" | "bar";
};

/**
 * The lines of Facet's stage grid, without their spacing: the stage sets
 * them 24px apart, and a picture of the page, such as the home page's Page
 * swatch, sets them closer to draw the same mat at its own scale. A
 * miniature may set `--stage-grid-line` to draw its lines stronger, since
 * at 13% a mat a few cells wide is lost; every stage leaves it unset.
 */
export const facetStageGridLines =
  "bg-[image:linear-gradient(to_right,var(--stage-grid-line,color-mix(in_oklab,var(--border)_13%,transparent))_1px,transparent_1px),linear-gradient(to_bottom,var(--stage-grid-line,color-mix(in_oklab,var(--border)_13%,transparent))_1px,transparent_1px)]";

export const registryStyleSurfaces = {
  base: {
    frame: "rounded-xl border bg-background",
    stage: "",
    stageSize: "min-h-[288px] p-4 sm:p-10",
    toolbar: "border-b bg-muted/30",
    code: "border-t bg-muted/30",
    fileIcon: "text-sky-500",
    fileGlyph: "language",
    collapsedCode: "peek",
  },
  // The demo lies on the page itself, inside one hairline, over a faint
  // 24px grid like a cutting mat: the components bring all the bevels, so the
  // frame brings none, and the page's own color keeps every facet as clear
  // as it is anywhere else on the site. The lines are an eighth of the
  // border's strength (13%), so they measure the stage without competing
  // with a small demo set in the middle of it. One grid: the item page, the
  // index stages and the specimen plates all draw this one.
  facet: {
    frame: "border bg-background",
    stage: `${facetStageGridLines} bg-size-[24px_24px] bg-center`,
    // Sized to the demo, a composed scene, rather than a fixed tall canvas.
    stageSize: "min-h-44 px-4 py-10 sm:px-10",
    toolbar: "border-b",
    code: "border-t bg-card",
    fileIcon: "text-muted-foreground",
    fileGlyph: "file",
    collapsedCode: "bar",
  },
} as const satisfies Record<RegistryStyle, RegistryStyleSurfaces>;
