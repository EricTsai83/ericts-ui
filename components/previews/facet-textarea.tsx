import { Textarea } from "@/registry/facet/ui/textarea";

export default function Preview() {
  return (
    <label className="grid w-full max-w-sm gap-1.5 text-sm font-medium">
      Note for the mix
      <Textarea placeholder="Bring the vocal up in the second chorus." />
      <span className="text-xs font-normal text-muted-foreground">
        Shared with everyone on the session.
      </span>
    </label>
  );
}
