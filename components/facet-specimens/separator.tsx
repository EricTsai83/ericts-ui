import {
  Specimen,
  SpecimenRow,
  SpecimenSheet,
} from "@/components/facet-specimens/specimen";
import { Card } from "@/registry/facet/ui/card";
import { Separator } from "@/registry/facet/ui/separator";

function Take() {
  return (
    <div className="grid gap-1">
      <p className="font-medium">Night drive</p>
      <p className="text-muted-foreground">Take 7 · 3:42 · 48&nbsp;kHz</p>
    </div>
  );
}

function Grooved() {
  return (
    <>
      <Take />
      <Separator className="my-4" />
      <p className="text-muted-foreground">Mixed for headphones.</p>
    </>
  );
}

export default function SeparatorSpecimens() {
  return (
    <SpecimenSheet>
      <SpecimenRow
        title="Orientation"
        description="A groove cut into the surface, lit on the wall that faces the light."
      >
        <Specimen label="horizontal">
          <div className="w-56 text-sm">
            <Grooved />
          </div>
        </Specimen>
        <Specimen label="vertical">
          <div className="flex h-5 items-center gap-4 text-sm text-muted-foreground">
            <span>Mix</span>
            <Separator orientation="vertical" />
            <span>Edit</span>
            <Separator orientation="vertical" />
            <span>Notes</span>
          </div>
        </Specimen>
      </SpecimenRow>
      <SpecimenRow
        title="Surfaces"
        description="The groove takes its walls from the facets, so it reads on any face."
      >
        <Specimen label="background">
          <div className="w-56 p-4 text-sm">
            <Grooved />
          </div>
        </Specimen>
        <Specimen label="card">
          <Card className="w-56 gap-0 px-4">
            <Grooved />
          </Card>
        </Specimen>
        <Specimen label="muted">
          <div className="w-56 bg-muted p-4 text-sm">
            <Grooved />
          </div>
        </Specimen>
      </SpecimenRow>
    </SpecimenSheet>
  );
}
