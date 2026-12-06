import { FacetKbd, FacetKbdGroup } from "@/registry/facet/ui/facet-kbd";

const shortcuts = [
  { label: "Record", keys: ["⌘", "R"] },
  { label: "Search", keys: ["⌘", "K"] },
  { label: "Undo", keys: ["⌘", "⇧", "Z"] },
];

export default function Preview() {
  return (
    <dl className="grid w-full max-w-56 gap-2.5 text-sm">
      {shortcuts.map((shortcut) => (
        <div
          key={shortcut.label}
          className="flex items-center justify-between gap-4"
        >
          <dt className="text-muted-foreground">{shortcut.label}</dt>
          <dd>
            <FacetKbdGroup>
              {shortcut.keys.map((key) => (
                <FacetKbd key={key}>{key}</FacetKbd>
              ))}
            </FacetKbdGroup>
          </dd>
        </div>
      ))}
    </dl>
  );
}
