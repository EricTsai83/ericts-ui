import {
  Specimen,
  SpecimenRow,
  SpecimenSheet,
} from "@/components/facet-specimens/specimen";
import { Textarea } from "@/registry/facet/ui/textarea";

const note = "Bring the vocal up in the second chorus.";

export default function TextareaSpecimens() {
  return (
    <SpecimenSheet columns={3}>
      <SpecimenRow
        title="States"
        description="A well like Facet Input, with the same ring and the same invalid edge."
      >
        <Specimen label="placeholder">
          <Textarea
            aria-label="Note for the mix"
            placeholder={note}
            className="w-60"
          />
        </Specimen>
        <Specimen label="filled">
          <Textarea
            aria-label="Note for the mix"
            defaultValue={note}
            className="w-60"
          />
        </Specimen>
        <Specimen label="focus-visible" forced>
          <Textarea
            aria-label="Note for the mix"
            defaultValue={note}
            className="w-60 outline-2 -outline-offset-1 outline-ring outline-solid"
          />
        </Specimen>
        <Specimen label="disabled">
          <Textarea
            aria-label="Note for the mix"
            defaultValue={note}
            disabled
            className="w-60"
          />
        </Specimen>
        <Specimen label="aria-invalid">
          <Textarea
            aria-label="Note for the mix"
            defaultValue={note}
            aria-invalid="true"
            className="w-60"
          />
        </Specimen>
      </SpecimenRow>
      <SpecimenRow
        title="Sizing"
        description="It grows with its text from a 64px floor, so it never scrolls a short note."
      >
        <Specimen label="min-h-16">
          <Textarea
            aria-label="Note for the mix"
            placeholder="Add a note"
            className="w-60"
          />
        </Specimen>
        <Specimen label="field-sizing-content">
          <Textarea
            aria-label="Note for the mix"
            defaultValue={`${note}\nTrim the tail on take 7.\nExport at 48 kHz, 24-bit.\nSend the FLAC to the mix.`}
            className="w-60"
          />
        </Specimen>
      </SpecimenRow>
    </SpecimenSheet>
  );
}
