import { FacetKbd, FacetKbdGroup } from "@/registry/facet/ui/facet-kbd";

export default function Preview() {
  return (
    <p className="flex items-center gap-2 text-sm text-muted-foreground">
      Search
      <FacetKbdGroup>
        <FacetKbd>⌘</FacetKbd>
        <FacetKbd>K</FacetKbd>
      </FacetKbdGroup>
    </p>
  );
}
