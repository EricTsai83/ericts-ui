"use client";

import { FacetSwitch } from "@/registry/facet/ui/facet-switch";

const settings = [
  { id: "monitor", label: "Input monitoring", checked: true },
  { id: "click", label: "Metronome", checked: false },
  { id: "autosave", label: "Autosave", checked: true, size: "sm" as const },
];

export default function Preview() {
  return (
    <div className="grid w-full max-w-56 gap-3">
      {settings.map((setting) => (
        <label
          key={setting.id}
          className="flex items-center justify-between gap-4 text-sm font-medium"
        >
          {setting.label}
          <FacetSwitch defaultChecked={setting.checked} size={setting.size} />
        </label>
      ))}
    </div>
  );
}
