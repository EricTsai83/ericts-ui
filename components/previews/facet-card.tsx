import { FacetButton } from "@/registry/facet/ui/facet-button";
import {
  FacetCard,
  FacetCardContent,
  FacetCardDescription,
  FacetCardFooter,
  FacetCardHeader,
  FacetCardTitle,
} from "@/registry/facet/ui/facet-card";

export default function Preview() {
  return (
    <FacetCard className="w-full max-w-sm">
      <FacetCardHeader>
        <FacetCardTitle>Recording settings</FacetCardTitle>
        <FacetCardDescription>
          Applied to every take from now on.
        </FacetCardDescription>
      </FacetCardHeader>
      <FacetCardContent className="text-muted-foreground">
        48 kHz, 24-bit, mono.
      </FacetCardContent>
      <FacetCardFooter className="gap-2">
        <FacetButton size="sm">Save</FacetButton>
        <FacetButton size="sm" variant="outline">
          Cancel
        </FacetButton>
      </FacetCardFooter>
    </FacetCard>
  );
}
