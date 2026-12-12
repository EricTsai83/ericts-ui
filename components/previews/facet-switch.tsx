"use client";

import { Mic } from "lucide-react";

import { Switch } from "@/registry/facet/ui/switch";

const settings = [
  { id: "monitor", label: "Input monitoring", checked: true },
  { id: "phantom", label: "Phantom power", detail: "48 V", checked: true },
  { id: "lowcut", label: "Low cut", detail: "80\u00a0Hz", checked: false },
];

export default function Preview() {
  return (
    <div className="bevel-panel relative grid w-full max-w-xs gap-3 bg-card p-4 text-sm [--bevel:var(--bevel-sm)] not-dark:[--bevel-panel-face:var(--card)]">
      <p className="flex items-center gap-2 font-medium">
        <Mic className="size-4 text-muted-foreground" aria-hidden="true" />
        Vocal mic
        <span className="ms-auto font-mono text-muted-foreground tabular-nums">
          In 1
        </span>
      </p>
      {settings.map((setting) => (
        <label key={setting.id} className="flex items-center gap-2">
          {setting.label}
          {setting.detail ? (
            <span className="font-mono text-muted-foreground tabular-nums">
              {setting.detail}
            </span>
          ) : null}
          <Switch defaultChecked={setting.checked} className="ms-auto" />
        </label>
      ))}
    </div>
  );
}
