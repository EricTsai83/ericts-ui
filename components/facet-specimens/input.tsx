import {
  Specimen,
  SpecimenRow,
  SpecimenSheet,
} from "@/components/facet-specimens/specimen";
import { Input } from "@/registry/facet/ui/input";

export default function InputSpecimens() {
  return (
    <SpecimenSheet columns={3}>
      <SpecimenRow
        title="States"
        description="A well sunk into the page; focus is the square ring every control shares."
      >
        <Specimen label="placeholder">
          <Input
            aria-label="Take name"
            placeholder="Take name"
            className="w-52"
          />
        </Specimen>
        <Specimen label="filled">
          <Input
            aria-label="Take name"
            defaultValue="Night drive"
            className="w-52"
          />
        </Specimen>
        <Specimen label="focus-visible" forced>
          <Input
            aria-label="Take name"
            defaultValue="Night drive"
            className="w-52 outline-2 -outline-offset-1 outline-ring outline-solid"
          />
        </Specimen>
        <Specimen label="disabled">
          <Input
            aria-label="Take name"
            defaultValue="Night drive"
            disabled
            className="w-52"
          />
        </Specimen>
        <Specimen label="aria-invalid">
          <Input
            aria-label="Take name"
            defaultValue="Night drive"
            aria-invalid="true"
            className="w-52"
          />
        </Specimen>
        <Specimen label="aria-invalid · focus-visible" forced>
          <Input
            aria-label="Take name"
            defaultValue="Night drive"
            aria-invalid="true"
            className="w-52 outline-2 -outline-offset-1 outline-destructive outline-solid"
          />
        </Specimen>
      </SpecimenRow>
      <SpecimenRow
        title="Types"
        description="One well for every type, so a form reads as one surface."
      >
        <Specimen label="text">
          <Input
            aria-label="Take name"
            defaultValue="Night drive"
            className="w-52"
          />
        </Specimen>
        <Specimen label="password">
          <Input
            type="password"
            aria-label="Session password"
            defaultValue="night-drive"
            className="w-52"
          />
        </Specimen>
        <Specimen label="number">
          <Input
            type="number"
            aria-label="Tempo"
            defaultValue={92}
            className="w-52"
          />
        </Specimen>
      </SpecimenRow>
    </SpecimenSheet>
  );
}
