import { FacetBadge } from "@/registry/facet/ui/facet-badge";
import { FacetButton } from "@/registry/facet/ui/facet-button";
import {
  FacetCard,
  FacetCardAction,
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
        <FacetCardAction>
          <FacetBadge variant="secondary">Default</FacetBadge>
        </FacetCardAction>
      </FacetCardHeader>
      <FacetCardContent>
        <dl className="grid grid-cols-3 gap-2 text-sm">
          {[
            ["Rate", "48 kHz"],
            ["Depth", "24-bit"],
            ["Channels", "Mono"],
          ].map(([term, value]) => (
            <div key={term} className="grid gap-0.5">
              <dt className="text-xs text-muted-foreground">{term}</dt>
              <dd className="font-medium">{value}</dd>
            </div>
          ))}
        </dl>
      </FacetCardContent>
      <FacetCardFooter className="justify-end gap-2">
        <FacetButton size="sm" variant="ghost">
          Reset
        </FacetButton>
        <FacetButton size="sm">Save</FacetButton>
      </FacetCardFooter>
    </FacetCard>
  );
}
