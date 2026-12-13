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
        description="On, the outline key stays pressed down, level with the panel; the flat default fills a shade under its hover. Each variant off, then on; the dashed box marks the flat default's hit area."
      >
        <Specimen label="default">
          <HitArea>
            <Toggle>
              <Label />
            </Toggle>
          </HitArea>
        </Specimen>
        <Specimen label="default · on">
          <Toggle defaultPressed>
            <Label />
          </Toggle>
        </Specimen>
        <Specimen label="outline">
          <Toggle variant="outline">
            <Label />
          </Toggle>
        </Specimen>
        <Specimen label="outline · on">
          <Toggle variant="outline" defaultPressed>
            <Label />
          </Toggle>
        </Specimen>
      </SpecimenRow>
      <SpecimenRow
        title="Sizes"
        align="end"
        description="Facets are one step thinner than a Button its height, as on outline."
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
        description="Shown on the outline variant. Held, it eases down and stays down once on; it never sinks into a well. A raised tile has no hover color."
      >
        <Specimen label="off">
          <Toggle variant="outline">
            <Label />
          </Toggle>
        </Specimen>
        <Specimen label="held" forced>
          <Toggle variant="outline" className="bevel-down">
            <Label />
          </Toggle>
        </Specimen>
        <Specimen label="on">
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
