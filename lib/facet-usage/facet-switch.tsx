import { Mic } from "lucide-react";
import { Switch } from "@/components/ui/switch";

export function MicSettings() {
  return (
    <div className="grid w-full max-w-xs gap-3 text-sm">
      <p className="flex items-center gap-2 font-medium">
        <Mic className="size-4 text-muted-foreground" />
        Vocal mic
        <span className="ms-auto font-mono text-muted-foreground">In 1</span>
      </p>
      {settings.map((setting) => (
        <label key={setting.label} className="flex items-center gap-2">
          {setting.label}
          {setting.detail ? (
            <span className="font-mono text-muted-foreground tabular-nums">{setting.detail}</span>
          ) : null}
          <Switch defaultChecked={setting.checked} className="ms-auto" />
        </label>
      ))}
    </div>
  );
}

const settings = [
  { label: "Input monitoring", checked: true },
  { label: "Phantom power", detail: "48 V", checked: true },
  { label: "Low cut", detail: "80 Hz", checked: false },
];
