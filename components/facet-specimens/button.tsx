import { ArrowRight, Download, Plus } from "lucide-react";

import {
  HitArea,
  Specimen,
  SpecimenRow,
  SpecimenSheet,
} from "@/components/facet-specimens/specimen";
import { Button } from "@/registry/facet/ui/button";

const variants = [
  "default",
  "secondary",
  "outline",
  "ghost",
  "destructive",
  "link",
] as const;

const iconSizes = ["icon-xs", "icon-sm", "icon", "icon-lg"] as const;

export default function ButtonSpecimens() {
  return (
    <SpecimenSheet>
      <SpecimenRow
        title="Variants"
        description="Solid variants are keycaps, outline cut one facet width thinner; ghost and link stay flat, their hit area dashed."
      >
        {variants.map((variant) => (
          <Specimen key={variant} label={variant}>
            {variant === "ghost" || variant === "link" ? (
              <HitArea>
                <Button variant={variant}>
                  {variant === "link" ? "Read more" : "Export"}
                </Button>
              </HitArea>
            ) : (
              <Button variant={variant}>Export</Button>
            )}
          </Specimen>
        ))}
      </SpecimenRow>
      <SpecimenRow
        title="Sizes"
        align="end"
        description="Facets are about an eighth of the height, 2 to 5px, so a short tile is not all frame."
      >
        <Specimen label="xs · 24px">
          <Button size="xs" variant="outline">
            Export
          </Button>
        </Specimen>
        <Specimen label="sm · 28px">
          <Button size="sm" variant="outline">
            Export
          </Button>
        </Specimen>
        <Specimen label="default · 32px">
          <Button variant="outline">Export</Button>
        </Specimen>
        <Specimen label="lg · 36px">
          <Button size="lg" variant="outline">
            Export
          </Button>
        </Specimen>
        {/* The four square keys share one column and one floor, so the
            plate keeps a column per specimen and the API's icon sizes all
            show beside the labelled ones; the caption counts them rather
            than naming each, as its words could not sit under their keys.
            The keys stand 8px apart, a 144px row; below sm they close to
            6px, a 138px row, so the four still fit a phone's half-plate
            column (142px at 390) rather than wrap the next part. */}
        <Specimen label="icon · 4 sizes">
          <div className="flex items-end gap-1.5 sm:gap-2">
            {iconSizes.map((size) => (
              <Button key={size} size={size} variant="outline" aria-label="Add">
                <Plus aria-hidden="true" />
              </Button>
            ))}
          </div>
        </Specimen>
        <Specimen label="with icons">
          <Button variant="outline">
            <Download data-icon="inline-start" aria-hidden="true" />
            Export
            <ArrowRight data-icon="inline-end" aria-hidden="true" />
          </Button>
        </Specimen>
      </SpecimenRow>
      <SpecimenRow
        title="States"
        description="A press takes the key down, its shadow gone and its facets softened; a raised tile has no hover color. Invalid is shown on outline, beside outline at rest."
      >
        <Specimen label="rest">
          <Button>Export</Button>
        </Specimen>
        <Specimen label="pressed" forced>
          <Button aria-expanded="true">Export</Button>
        </Specimen>
        <Specimen label="focus-visible" forced>
          <Button className="outline-2 outline-offset-2 outline-ring outline-solid">
            Export
          </Button>
        </Specimen>
        <Specimen label="disabled">
          <Button disabled>Export</Button>
        </Specimen>
        <Specimen label="outline · rest">
          <Button variant="outline">Export</Button>
        </Specimen>
        <Specimen label="outline · invalid">
          <Button variant="outline" aria-invalid="true">
            Export
          </Button>
        </Specimen>
      </SpecimenRow>
    </SpecimenSheet>
  );
}
