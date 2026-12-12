import { Separator } from "@/components/ui/separator";

export function TakeMeta() {
  return (
    <div className="grid w-full max-w-xs gap-4 text-sm">
      <div className="grid gap-1">
        <p className="font-medium">Night drive</p>
        <p className="text-muted-foreground">Take 7 · recorded by Maya</p>
      </div>
      <Separator />
      <div className="flex h-5 items-center gap-4 font-mono text-muted-foreground tabular-nums">
        <span>92 BPM</span>
        <Separator orientation="vertical" />
        <span>F minor</span>
        <Separator orientation="vertical" />
        <span>48 kHz</span>
      </div>
    </div>
  );
}
