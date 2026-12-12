import { Textarea } from "@/components/ui/textarea";

export function MixNote() {
  return (
    <div className="grid w-full max-w-sm gap-1.5 text-sm">
      <label htmlFor="mix-note" className="font-medium">
        Note for the mix
      </label>
      <Textarea
        id="mix-note"
        defaultValue="Bring the vocal up in the second chorus."
        maxLength={140}
        aria-describedby="mix-note-hint"
      />
      <p id="mix-note-hint" className="text-xs text-muted-foreground">
        Pinned to 1:12 in Take 7 for Maya and Theo.
      </p>
    </div>
  );
}
