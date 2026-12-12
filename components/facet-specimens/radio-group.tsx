import type { ComponentProps } from "react";

import {
  Specimen,
  SpecimenRow,
  SpecimenSheet,
} from "@/components/facet-specimens/specimen";
import { RadioGroup, RadioGroupItem } from "@/registry/facet/ui/radio-group";

const focusRing = "outline-2 outline-offset-2 outline-ring outline-solid";

const formats = [
  { value: "wav", label: "WAV" },
  { value: "flac", label: "FLAC" },
  { value: "mp3", label: "MP3" },
] as const;

/** One option in a group of its own, so each state can be set apart. */
function Option({
  selected = false,
  disabled,
  ...props
}: Omit<ComponentProps<typeof RadioGroupItem>, "value"> & {
  selected?: boolean;
}) {
  return (
    <RadioGroup
      aria-label="Export format"
      defaultValue={selected ? "flac" : undefined}
      disabled={disabled}
      className="w-auto"
    >
      <label className="flex items-center gap-2.5 text-sm font-medium has-data-disabled:text-muted-foreground">
        <RadioGroupItem value="flac" {...props} />
        FLAC
      </label>
    </RadioGroup>
  );
}

function Group({ className }: { className?: string }) {
  return (
    <RadioGroup
      aria-label="Export format"
      defaultValue="flac"
      className={className}
    >
      {formats.map((format) => (
        <label
          key={format.value}
          className="flex items-center gap-2.5 text-sm font-medium"
        >
          <RadioGroupItem value={format.value} />
          {format.label}
        </label>
      ))}
    </RadioGroup>
  );
}

export default function RadioGroupSpecimens() {
  return (
    <SpecimenSheet>
      <SpecimenRow
        title="States"
        description="A round well; selecting fills it around a dot, so it never reads as a checkbox."
      >
        <Specimen label="unselected">
          <Option />
        </Specimen>
        <Specimen label="selected">
          <Option selected />
        </Specimen>
        <Specimen label="focus-visible" forced>
          <Option className={focusRing} />
        </Specimen>
        <Specimen label="disabled">
          <Option disabled />
        </Specimen>
        <Specimen label="selected · disabled">
          <Option selected disabled />
        </Specimen>
      </SpecimenRow>
      <SpecimenRow
        title="Validation"
        description="An invalid option repaints its edge, or rings its tile, in destructive."
      >
        <Specimen label="aria-invalid">
          <Option aria-invalid="true" />
        </Specimen>
        <Specimen label="selected · aria-invalid">
          <Option selected aria-invalid="true" />
        </Specimen>
      </SpecimenRow>
      <SpecimenRow
        title="Layout"
        description="Options stack in a grid; one well fills at a time."
      >
        <Specimen label="vertical">
          <Group className="w-auto gap-3" />
        </Specimen>
        <Specimen label="horizontal">
          <Group className="flex w-auto gap-4" />
        </Specimen>
      </SpecimenRow>
    </SpecimenSheet>
  );
}
