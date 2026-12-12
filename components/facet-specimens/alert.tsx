import { CircleAlert } from "lucide-react";

import {
  Specimen,
  SpecimenRow,
  SpecimenSheet,
} from "@/components/facet-specimens/specimen";
import {
  Alert,
  AlertAction,
  AlertDescription,
  AlertTitle,
} from "@/registry/facet/ui/alert";
import { Button } from "@/registry/facet/ui/button";

const variants = ["default", "destructive"] as const;

export default function AlertSpecimens() {
  return (
    <SpecimenSheet columns={2}>
      <SpecimenRow
        title="Variants"
        description="Destructive paints only the title and icon, so the description stays legible."
      >
        {variants.map((variant) => (
          <Specimen key={variant} label={variant}>
            <Alert variant={variant} className="w-72">
              <CircleAlert aria-hidden="true" />
              <AlertTitle>Disk almost full</AlertTitle>
              <AlertDescription>
                Free up 2.4&nbsp;GB before the next take.
              </AlertDescription>
            </Alert>
          </Specimen>
        ))}
      </SpecimenRow>
      <SpecimenRow
        title="Parts"
        description="An icon takes its own column; an action keeps clear of the text."
      >
        <Specimen label="title">
          <Alert className="w-72">
            <AlertTitle>Disk almost full</AlertTitle>
          </Alert>
        </Specimen>
        <Specimen label="title · description">
          <Alert className="w-72">
            <AlertTitle>Disk almost full</AlertTitle>
            <AlertDescription>
              Free up 2.4&nbsp;GB before the next take.
            </AlertDescription>
          </Alert>
        </Specimen>
        <Specimen label="icon">
          <Alert className="w-72">
            <CircleAlert aria-hidden="true" />
            <AlertTitle>Disk almost full</AlertTitle>
            <AlertDescription>
              Free up 2.4&nbsp;GB before the next take.
            </AlertDescription>
          </Alert>
        </Specimen>
        <Specimen label="alert-action">
          <Alert className="w-72">
            <CircleAlert aria-hidden="true" />
            <AlertTitle>Disk almost full</AlertTitle>
            <AlertDescription>
              Free up 2.4&nbsp;GB before the next take.
            </AlertDescription>
            <AlertAction>
              <Button size="xs" variant="outline">
                Review
              </Button>
            </AlertAction>
          </Alert>
        </Specimen>
      </SpecimenRow>
    </SpecimenSheet>
  );
}
