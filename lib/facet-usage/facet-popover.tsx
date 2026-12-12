import { Share2Icon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover";

export function ShareTake() {
  return (
    <Popover>
      <PopoverTrigger render={<Button variant="outline" />}>
        <Share2Icon data-icon="inline-start" />
        Share
      </PopoverTrigger>
      <PopoverContent align="end">
        <PopoverHeader>
          <PopoverTitle>Share “Night drive”</PopoverTitle>
          <PopoverDescription>
            Anyone with the link can listen to the latest mix.
          </PopoverDescription>
        </PopoverHeader>
        <div className="flex gap-2">
          <Input readOnly value="studio.fm/s/night-drive" aria-label="Share link" />
          <Button className="w-18 shrink-0">Copy</Button>
        </div>
      </PopoverContent>
    </Popover>
  );
}
