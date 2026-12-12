import { CircleIcon, PlayIcon, SkipBackIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Kbd } from "@/components/ui/kbd";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

export function TransportKeys() {
  return (
    <TooltipProvider>
      <div className="flex items-center gap-16">
        <div className="grid gap-0.5 font-mono tabular-nums">
          <span className="text-base">00:00.0</span>
          <span className="text-xs text-muted-foreground">Take 8 · armed</span>
        </div>
        <div className="flex items-center gap-2">
          {controls.map(({ label, shortcut, icon: Icon, primary, iconClassName }) => (
            <Tooltip key={label}>
              <TooltipTrigger
                aria-label={label}
                render={<Button variant={primary ? "default" : "outline"} size="icon" />}
              >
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
  { label: "Play", shortcut: "Space", icon: PlayIcon, primary: true },
  { label: "Record", shortcut: "R", icon: CircleIcon, iconClassName: "size-3 fill-current" },
];
