import { Repeat } from "lucide-react";

import {
  HitArea,
  Specimen,
  SpecimenRow,
  SpecimenSheet,
} from "@/components/facet-specimens/specimen";
import { Toggle } from "@/registry/facet/ui/toggle";

function Label() {
  return (
    <>
      <Repeat data-icon="inline-start" aria-hidden="true" />
      Loop
    </>
  );
}

export default function ToggleSpecimens() {
  return (
    <SpecimenSheet>
      <SpecimenRow
        title="Variants"
        description="Pressed sinks the tile into a well; outline stands on a ledge until then. Each variant off, then pressed; the dashed box marks the flat default's hit area."
      >
        <Specimen label="default">
          <HitArea>
            <Toggle>
              <Label />
            </Toggle>
          </HitArea>
        </Specimen>
        <Specimen label="default · pressed">
          <Toggle defaultPressed>
            <Label />
          </Toggle>
        </Specimen>
        <Specimen label="outline">
          <Toggle variant="outline">
            <Label />
          </Toggle>
        </Specimen>
        <Specimen label="outline · pressed">
          <Toggle variant="outline" defaultPressed>
            <Label />
          </Toggle>
        </Specimen>
      </SpecimenRow>
      <SpecimenRow
        title="Sizes"
        align="end"
        description="Small narrows the facets, as on Facet Button."
      >
        <Specimen label="sm · 28px">
          <Toggle size="sm" variant="outline">
            <Label />
          </Toggle>
        </Specimen>
        <Specimen label="default · 32px">
          <Toggle variant="outline">
            <Label />
          </Toggle>
        </Specimen>
        <Specimen label="lg · 36px">
          <Toggle size="lg" variant="outline">
            <Label />
          </Toggle>
        </Specimen>
        <Specimen label="icon">
          <Toggle variant="outline" aria-label="Loop">
            <Repeat aria-hidden="true" />
          </Toggle>
        </Specimen>
      </SpecimenRow>
      <SpecimenRow
        title="States"
        description="Shown on the outline variant. A press changes the tile's height, not its color; only hover shifts the face."
      >
        <Specimen label="off">
          <Toggle variant="outline">
            <Label />
          </Toggle>
        </Specimen>
        <Specimen label="hover" forced>
          <Toggle variant="outline" className="bg-(--card-hover)">
            <Label />
          </Toggle>
        </Specimen>
        <Specimen label="pressed">
          <Toggle variant="outline" defaultPressed>
            <Label />
          </Toggle>
        </Specimen>
        <Specimen label="focus-visible" forced>
          <Toggle
            variant="outline"
            className="outline-2 outline-offset-2 outline-ring outline-solid"
          >
            <Label />
          </Toggle>
        </Specimen>
        <Specimen label="disabled">
          <Toggle variant="outline" disabled>
            <Label />
          </Toggle>
        </Specimen>
        <Specimen label="invalid">
          <Toggle variant="outline" aria-invalid="true">
            <Label />
          </Toggle>
        </Specimen>
      </SpecimenRow>
    </SpecimenSheet>
  );
}
