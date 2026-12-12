import { Input } from "@/components/ui/input";

export function TakeFields() {
  return (
    <div className="grid w-full max-w-sm gap-3 text-sm sm:grid-cols-[minmax(0,1fr)_7rem]">
      <label className="grid gap-1.5 font-medium">
        Take name
        <Input defaultValue="Night drive" aria-describedby="take-file" />
      </label>
      <label className="grid gap-1.5 font-medium">
        Take
        <Input type="number" min={1} defaultValue={7} className="font-mono tabular-nums" />
      </label>
      <p id="take-file" className="font-mono text-xs text-muted-foreground sm:col-span-2">
        night-drive-take-07.wav
      </p>
      <label className="grid gap-1.5 font-medium sm:col-span-2">
        Folder
        <Input defaultValue="Bounces / Night drive" aria-describedby="folder-hint" />
      </label>
      <p id="folder-hint" className="text-xs text-muted-foreground sm:col-span-2">
        Saved beside the session file.
      </p>
    </div>
  );
}
