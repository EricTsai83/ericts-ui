import { CircleIcon, PlayIcon, SkipBackIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Kbd } from "@/components/ui/kbd";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

export function TransportKeys() {
  return (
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
  );
}

const controls = [
  { label: "Back to start", shortcut: "Home", icon: SkipBackIcon },
  { label: "Play", shortcut: "Space", icon: PlayIcon, primary: true },
  { label: "Record", shortcut: "R", icon: CircleIcon, iconClassName: "size-3 fill-current" },
];
