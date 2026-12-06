import { FacetTextarea } from "@/registry/facet/ui/facet-textarea";

export default function Preview() {
  return (
    <FacetTextarea
      className="max-w-sm"
      placeholder="What should we call this take?"
      aria-label="Take name"
      rows={3}
    />
  );
}
