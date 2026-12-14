/** Which version the command installs, for an item with a CSS-only variant. */
export function CssOnlyInstallNote() {
  return (
    <p className="text-sm leading-6 text-foreground">
      The command installs the Motion version. The CSS-only source is available
      above as a manual copy-paste variant when you want to avoid the animation
      dependency.
    </p>
  );
}
