import { FacetSeparator } from "@/registry/facet/ui/facet-separator";

export default function Preview() {
  return (
    <div className="w-full max-w-xs text-sm">
      <div className="grid gap-1">
        <p className="font-medium">Night drive</p>
        <p className="text-muted-foreground">Take 7 · 3:42 · 48 kHz</p>
      </div>
      <FacetSeparator className="my-4" />
      <div className="flex h-5 items-center gap-4 text-muted-foreground">
        <span>Mix</span>
        <FacetSeparator orientation="vertical" />
        <span>Edit</span>
        <FacetSeparator orientation="vertical" />
        <span>Notes</span>
      </div>
    </div>
  );
}
