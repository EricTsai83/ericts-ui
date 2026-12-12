import type { ComponentProps } from "react";

import {
  Specimen,
  SpecimenRow,
  SpecimenSheet,
} from "@/components/facet-specimens/specimen";
import { Checkbox } from "@/registry/facet/ui/checkbox";

const focusRing = "outline-2 outline-offset-2 outline-ring outline-solid";

function Field(props: ComponentProps<typeof Checkbox>) {
  return (
    <label className="flex items-center gap-2.5 text-sm font-medium has-data-disabled:text-muted-foreground">
      <Checkbox {...props} />
      Include stems
    </label>
  );
}

export default function CheckboxSpecimens() {
  return (
    <SpecimenSheet>
      <SpecimenRow
        title="States"
        description="Unchecked is a well sunk into the page; checked raises a tile out of it."
      >
        <Specimen label="unchecked">
          <Field />
        </Specimen>
        <Specimen label="checked">
          <Field defaultChecked />
        </Specimen>
        <Specimen label="disabled">
          <Field disabled />
        </Specimen>
        <Specimen label="checked · disabled">
          <Field defaultChecked disabled />
        </Specimen>
      </SpecimenRow>
      <SpecimenRow
        title="Focus"
        description="A focused box takes the square ring 2px off its edge, checked or not."
      >
        <Specimen label="focus-visible" forced>
          <Field className={focusRing} />
        </Specimen>
        <Specimen label="checked · focus-visible" forced>
          <Field defaultChecked className={focusRing} />
        </Specimen>
      </SpecimenRow>
      <SpecimenRow
        title="Validation"
        description="An invalid box repaints its edge, or rings its tile, in destructive."
      >
        <Specimen label="aria-invalid">
          <Field aria-invalid="true" />
        </Specimen>
        <Specimen label="checked · aria-invalid">
          <Field defaultChecked aria-invalid="true" />
        </Specimen>
        <Specimen label="aria-invalid · focus-visible" forced>
          <Field
            aria-invalid="true"
            className="outline-2 outline-offset-2 outline-destructive outline-solid"
          />
        </Specimen>
      </SpecimenRow>
    </SpecimenSheet>
  );
}
