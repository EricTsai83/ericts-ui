"use client";

import { Share2Icon } from "lucide-react";

import { Button } from "@/registry/facet/ui/button";
import { Input } from "@/registry/facet/ui/input";
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/registry/facet/ui/popover";

export default function Preview() {
  return (
    <Popover>
      <PopoverTrigger render={<Button variant="outline" />}>
        <Share2Icon data-icon="inline-start" aria-hidden="true" />
        Share take
      </PopoverTrigger>
      <PopoverContent>
        <PopoverHeader>
          <PopoverTitle>Share “Night drive”</PopoverTitle>
          <PopoverDescription>
            Anyone with the link can listen.
          </PopoverDescription>
        </PopoverHeader>
        <div className="flex gap-2">
          <Input
            readOnly
            defaultValue="studio.fm/t/night-drive"
            aria-label="Share link"
          />
          <Button>Copy</Button>
        </div>
      </PopoverContent>
    </Popover>
  );
}
