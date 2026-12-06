import { Input } from "@/registry/facet/ui/input";

export default function Preview() {
  return (
    <div className="grid w-full max-w-xs gap-4">
      <label className="grid gap-1.5 text-sm font-medium">
        Email
        <Input type="email" placeholder="you@studio.fm" />
      </label>
      <label className="grid gap-1.5 text-sm font-medium">
        Take name
        <Input defaultValue="Night drive" aria-invalid="true" />
        <span className="text-xs font-normal text-destructive">
          A take with this name already exists.
        </span>
      </label>
    </div>
  );
}
