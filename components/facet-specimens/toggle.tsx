import { Repeat } from "lucide-react";

import {
  forcedFocusRing,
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
        description="On, either variant lights its legend crimson; the outline key also stays pressed down in its socket, the flat default fills a shade under its hover. Each variant off, then on; the dashed box marks the flat default's hit area."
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
        description="Socket and key take a Button's footprint; the key's facets are one step thinner than a Button its own height."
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
        description="Shown on the outline variant. Held, the key goes down, a step smaller, with its legend already lit, and stays down once on; its colors and the socket never change. A raised tile has no hover color."
      >
        <Specimen label="off">
          <Toggle variant="outline">
            <Label />
          </Toggle>
        </Specimen>
        <Specimen label="held" forced>
          <Toggle
            variant="outline"
            className="text-(--bevel-on-ink) *:data-[slot=toggle-key]:[scale:var(--bevel-down-scale,1)]"
          >
            <Label />
          </Toggle>
        </Specimen>
        <Specimen label="on">
          <Toggle variant="outline" defaultPressed>
            <Label />
          </Toggle>
        </Specimen>
        <Specimen label="focus-visible" forced>
          <Toggle variant="outline" className={forcedFocusRing}>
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
