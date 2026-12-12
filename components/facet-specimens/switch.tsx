import type { ComponentProps } from "react";

import {
  Specimen,
  SpecimenRow,
  SpecimenSheet,
} from "@/components/facet-specimens/specimen";
import { Switch } from "@/registry/facet/ui/switch";

function Field(props: ComponentProps<typeof Switch>) {
  return (
    <label className="flex items-center gap-2.5 text-sm font-medium has-data-disabled:text-muted-foreground">
      <Switch {...props} />
      Monitor
    </label>
  );
}

export default function SwitchSpecimens() {
  return (
    <SpecimenSheet>
      <SpecimenRow
        title="Sizes"
        align="end"
        description="A square track sunk into the page, with a raised thumb that slides across."
      >
        <Specimen label="sm · 16px">
          <Field size="sm" defaultChecked />
        </Specimen>
        <Specimen label="default · 20px">
          <Field defaultChecked />
        </Specimen>
      </SpecimenRow>
      <SpecimenRow
        title="States"
        description="On fills the track with the action color and lights the thumb."
      >
        <Specimen label="off">
          <Field />
        </Specimen>
        <Specimen label="on">
          <Field defaultChecked />
        </Specimen>
        <Specimen label="focus-visible" forced>
          <Field className="outline-2 outline-offset-2 outline-ring outline-solid" />
        </Specimen>
        <Specimen label="disabled">
          <Field disabled />
        </Specimen>
        <Specimen label="on · disabled">
          <Field defaultChecked disabled />
        </Specimen>
      </SpecimenRow>
      <SpecimenRow
        title="Validation"
        description="An invalid switch repaints its track edge in destructive."
      >
        <Specimen label="aria-invalid">
          <Field aria-invalid="true" />
        </Specimen>
        <Specimen label="on · aria-invalid">
          <Field defaultChecked aria-invalid="true" />
        </Specimen>
      </SpecimenRow>
    </SpecimenSheet>
  );
}
