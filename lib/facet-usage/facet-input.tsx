import { Input } from "@/components/ui/input";

export function TakeFields() {
  return (
    <div className="grid w-full max-w-sm gap-3 text-sm sm:grid-cols-[minmax(0,1fr)_7rem]">
      <label className="grid gap-1.5 font-medium">
        Take name
        <Input defaultValue="Night drive" />
      </label>
      <label className="grid gap-1.5 font-medium">
        Take
        <Input type="number" min={1} defaultValue={7} className="font-mono tabular-nums" />
      </label>
      <label className="grid gap-1.5 font-medium sm:col-span-2">
        Folder
        <Input defaultValue="Bounces / Night drive" />
      </label>
    </div>
  );
}
