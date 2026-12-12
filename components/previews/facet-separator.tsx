import { Separator } from "@/registry/facet/ui/separator";

const details = ["92\u00a0BPM", "F minor", "48\u00a0kHz"];

export default function Preview() {
  return (
    <div className="bevel-panel relative grid w-full max-w-xs gap-4 bg-card p-4 text-sm [--bevel:var(--bevel-sm)] not-dark:[--bevel-panel-face:var(--card)]">
      <div className="grid gap-1">
        <p className="font-medium">Night drive</p>
        <p className="text-muted-foreground">Take 7 · recorded by Maya</p>
      </div>
      <Separator />
      <div className="flex h-5 items-center gap-4 font-mono text-muted-foreground tabular-nums">
        {details.map((detail, index) => (
          <div key={detail} className="contents">
            {index > 0 ? <Separator orientation="vertical" /> : null}
            <span>{detail}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
