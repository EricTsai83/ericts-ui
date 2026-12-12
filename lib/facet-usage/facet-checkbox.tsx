import { Checkbox } from "@/components/ui/checkbox";

export function StemPicker() {
  return (
    <div role="group" aria-label="Stems to export" className="grid w-full max-w-xs gap-3 text-sm">
      {stems.map((stem) => (
        <label key={stem.label} className="flex items-center gap-2.5">
          <Checkbox defaultChecked={stem.checked} />
          <span className="font-medium">{stem.label}</span>
          <span className="ms-auto font-mono text-muted-foreground tabular-nums">{stem.size}</span>
        </label>
      ))}
    </div>
  );
}

const stems = [
  { label: "Vocals", size: "18.4 MB", checked: true },
  { label: "Guitar", size: "21.7 MB", checked: false },
  { label: "Bass", size: "12.9 MB", checked: false },
  { label: "Drums", size: "34.0 MB", checked: true },
];
