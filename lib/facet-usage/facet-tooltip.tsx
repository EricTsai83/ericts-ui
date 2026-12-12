import { CircleIcon, PlayIcon, SkipBackIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Kbd } from "@/components/ui/kbd";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

export function TransportKeys() {
  return (
    <TooltipProvider>
      <div className="flex w-full max-w-md flex-wrap items-center gap-x-4 gap-y-3">
        <div className="grid gap-0.5 font-mono tabular-nums">
          <span className="text-base">00:00.0</span>
          <span className="text-xs text-muted-foreground">Take 8 · armed</span>
        </div>
        <div className="ms-auto flex items-center gap-2">
          {controls.map(({ label, shortcut, icon: Icon, variant = "outline", iconClassName }) => (
            <Tooltip key={label}>
              <TooltipTrigger render={<Button aria-label={label} variant={variant} size="icon" />}>
                <Icon className={iconClassName} />
              </TooltipTrigger>
              <TooltipContent className="flex items-center gap-2">
                {label}
                <Kbd>{shortcut}</Kbd>
              </TooltipContent>
            </Tooltip>
          ))}
        </div>
      </div>
    </TooltipProvider>
  );
}

const controls = [
  { label: "Back to start", shortcut: "Home", icon: SkipBackIcon },
  { label: "Play", shortcut: "Space", icon: PlayIcon, variant: "default" as const },
  { label: "Record", shortcut: "R", icon: CircleIcon, iconClassName: "size-3 fill-current" },
];
