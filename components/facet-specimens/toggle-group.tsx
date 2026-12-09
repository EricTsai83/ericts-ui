import type { ComponentProps } from "react";

import {
  Specimen,
  SpecimenRow,
  SpecimenSheet,
} from "@/components/facet-specimens/specimen";
import { ToggleGroup, ToggleGroupItem } from "@/registry/facet/ui/toggle-group";

const formats = [
  { value: "wav", label: "WAV" },
  { value: "flac", label: "FLAC" },
  { value: "mp3", label: "MP3" },
] as const;

/**
 * The export-format group every specimen shares. `itemClassNames` and
 * `disabledItem` set one item apart, for the states shown on the middle key.
 */
function Formats({
  itemClassNames,
  disabledItem,
  defaultValue = ["flac"],
  ...props
}: ComponentProps<typeof ToggleGroup> & {
  itemClassNames?: Partial<Record<string, string>>;
  disabledItem?: string;
}) {
  return (
    <ToggleGroup
      aria-label="Export format"
      defaultValue={defaultValue}
      {...props}
    >
      {formats.map((format) => (
        <ToggleGroupItem
          key={format.value}
          value={format.value}
          disabled={disabledItem === format.value}
          className={itemClassNames?.[format.value]}
        >
          {format.label}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  );
}

export default function ToggleGroupSpecimens() {
  return (
    <SpecimenSheet>
      <SpecimenRow
        title="Variants"
        description="Facet Toggles in a row; the pressed one sinks into a well."
      >
        <Specimen label="default">
          <Formats />
        </Specimen>
        <Specimen label="outline">
          <Formats variant="outline" />
        </Specimen>
      </SpecimenRow>
      <SpecimenRow
        title="Spacing"
        description="Joined, outline keys sit a seam apart in a sunk tray; flat items join flush."
      >
        <Specimen label="spacing · 2">
          <Formats variant="outline" />
        </Specimen>
        <Specimen label="spacing · 0 · outline">
          <Formats variant="outline" spacing={0} />
        </Specimen>
        <Specimen label="spacing · 0 · default">
          <Formats spacing={0} />
        </Specimen>
      </SpecimenRow>
      <SpecimenRow
        title="Sizes"
        align="end"
        description="Small narrows the facets and the tray around them."
      >
        <Specimen label="sm · 28px">
          <Formats variant="outline" spacing={0} size="sm" />
        </Specimen>
        <Specimen label="default · 32px">
          <Formats variant="outline" spacing={0} />
        </Specimen>
        <Specimen label="lg · 36px">
          <Formats variant="outline" spacing={0} size="lg" />
        </Specimen>
      </SpecimenRow>
      <SpecimenRow
        title="Selection"
        description="One pick latches like interlocked keys; multiple lets keys stay down together."
      >
        <Specimen label="single">
          <Formats variant="outline" spacing={0} />
        </Specimen>
        <Specimen label="multiple">
          <Formats
            variant="outline"
            spacing={0}
            multiple
            defaultValue={["wav", "flac"]}
          />
        </Specimen>
      </SpecimenRow>
      <SpecimenRow
        title="Orientation"
        description="A vertical group stacks the same keys and stretches them to one width."
      >
        <Specimen label="horizontal">
          <Formats variant="outline" spacing={0} />
        </Specimen>
        <Specimen label="vertical">
          <Formats variant="outline" spacing={0} orientation="vertical" />
        </Specimen>
      </SpecimenRow>
      <SpecimenRow
        title="States"
        description="Each state is set on the first key, beside the pressed one."
      >
        <Specimen label="rest">
          <Formats variant="outline" spacing={0} />
        </Specimen>
        <Specimen label="hover" forced>
          <Formats
            variant="outline"
            spacing={0}
            itemClassNames={{ wav: "bg-(--card-hover)" }}
          />
        </Specimen>
        <Specimen label="focus-visible" forced>
          <Formats
            variant="outline"
            spacing={0}
            itemClassNames={{
              wav: "z-10 outline-2 outline-offset-2 outline-ring outline-solid",
            }}
          />
        </Specimen>
      </SpecimenRow>
      <SpecimenRow
        title="Disabled"
        description="One item or the whole group lies flat inside a hairline."
      >
        <Specimen label="disabled item">
          <Formats variant="outline" spacing={0} disabledItem="wav" />
        </Specimen>
        <Specimen label="disabled">
          <Formats variant="outline" spacing={0} disabled />
        </Specimen>
      </SpecimenRow>
    </SpecimenSheet>
  );
}
