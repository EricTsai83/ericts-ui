/**
 * What to know before installing a Facet component over shadcn's file of
 * the same name, as the note that heads its install command's panel (see
 * `FacetCommandWell`), its flags in the mono the command is. One sentence
 * for every such command, on a component's page and on the home page.
 */
export function FacetOverwriteNote() {
  return (
    <>
      <code className="font-mono whitespace-nowrap">--overwrite</code> replaces
      the files, and edits made to them are lost: commit first, or add{" "}
      <code className="font-mono whitespace-nowrap">--dry-run</code> to list
      them.
    </>
  );
}
