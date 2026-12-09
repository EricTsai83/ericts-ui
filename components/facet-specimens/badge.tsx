import { ArrowUpRight, CircleCheck } from "lucide-react";

import {
  Specimen,
  SpecimenRow,
  SpecimenSheet,
} from "@/components/facet-specimens/specimen";
import { Badge } from "@/registry/facet/ui/badge";

const variants = [
  "default",
  "secondary",
  "outline",
  "destructive",
  "ghost",
  "link",
] as const;

export default function BadgeSpecimens() {
  return (
    <SpecimenSheet>
      <SpecimenRow
        title="Variants"
        description="Tiles on the narrow facets; ghost and link stay flat."
      >
        {variants.map((variant) => (
          <Specimen key={variant} label={variant}>
            <Badge variant={variant}>Draft</Badge>
          </Specimen>
        ))}
      </SpecimenRow>
      <SpecimenRow
        title="Icons"
        description="An icon trims the padding on its side so the tile stays even."
      >
        <Specimen label="text">
          <Badge>Live</Badge>
        </Specimen>
        <Specimen label="inline-start">
          <Badge>
            <CircleCheck data-icon="inline-start" aria-hidden="true" />
            Live
          </Badge>
        </Specimen>
        <Specimen label="inline-end">
          <Badge>
            Live
            <ArrowUpRight data-icon="inline-end" aria-hidden="true" />
          </Badge>
        </Specimen>
        <Specimen label="outline · inline-start">
          <Badge variant="outline">
            <CircleCheck data-icon="inline-start" aria-hidden="true" />
            Live
          </Badge>
        </Specimen>
      </SpecimenRow>
      <SpecimenRow
        title="States"
        description="Rendered as a link, a badge takes its variant's hover face."
      >
        <Specimen label="rest">
          <Badge>Draft</Badge>
        </Specimen>
        <Specimen label="hover" forced>
          <Badge className="bg-(--primary-hover)">Draft</Badge>
        </Specimen>
        <Specimen label="focus-visible" forced>
          <Badge className="outline-2 outline-offset-2 outline-ring outline-solid">
            Draft
          </Badge>
        </Specimen>
        <Specimen label="aria-invalid">
          <Badge variant="outline" aria-invalid="true">
            Draft
          </Badge>
        </Specimen>
      </SpecimenRow>
    </SpecimenSheet>
  );
}
