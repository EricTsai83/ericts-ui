"use client";

import { FacetCheckbox } from "@/registry/facet/ui/facet-checkbox";

const options = [
  { id: "normalize", label: "Normalize loudness", checked: true },
  { id: "stems", label: "Include stems", checked: false },
  { id: "dither", label: "Dither to 16-bit", checked: false, disabled: true },
];

export default function Preview() {
  return (
    <div className="grid gap-3">
      {options.map((option) => (
        <label
          key={option.id}
          className="flex items-center gap-2.5 text-sm font-medium has-data-disabled:text-muted-foreground"
        >
          <FacetCheckbox
            defaultChecked={option.checked}
            disabled={option.disabled}
          />
          {option.label}
        </label>
      ))}
    </div>
  );
}
