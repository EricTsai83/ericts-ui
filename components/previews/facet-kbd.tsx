import { Kbd, KbdGroup } from "@/registry/facet/ui/kbd";

const shortcuts = [
  { label: "Play / stop", keys: ["Space"] },
  { label: "Record", keys: ["R"] },
  { label: "Loop selection", keys: ["L"] },
  { label: "Undo take", keys: ["⌘", "Z"] },
];

export default function Preview() {
  return (
    <dl className="grid w-full max-w-60 gap-2.5 text-sm">
      {shortcuts.map((shortcut) => (
        <div
          key={shortcut.label}
          className="flex items-center justify-between gap-4"
        >
          <dt className="text-muted-foreground">{shortcut.label}</dt>
          <dd>
            <KbdGroup>
              {shortcut.keys.map((key) => (
                <Kbd key={key}>{key}</Kbd>
              ))}
            </KbdGroup>
          </dd>
        </div>
      ))}
    </dl>
  );
}
