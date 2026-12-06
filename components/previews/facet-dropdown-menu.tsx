"use client";

import { useState } from "react";
import { ChevronDownIcon, CopyIcon, PencilIcon, TrashIcon } from "lucide-react";

import { FacetButton } from "@/registry/facet/ui/facet-button";
import {
  FacetDropdownMenu,
  FacetDropdownMenuCheckboxItem,
  FacetDropdownMenuContent,
  FacetDropdownMenuGroup,
  FacetDropdownMenuItem,
  FacetDropdownMenuLabel,
  FacetDropdownMenuRadioGroup,
  FacetDropdownMenuRadioItem,
  FacetDropdownMenuSeparator,
  FacetDropdownMenuShortcut,
  FacetDropdownMenuSub,
  FacetDropdownMenuSubContent,
  FacetDropdownMenuSubTrigger,
  FacetDropdownMenuTrigger,
} from "@/registry/facet/ui/facet-dropdown-menu";

export default function Preview() {
  const [loop, setLoop] = useState(true);
  const [format, setFormat] = useState("flac");

  return (
    <FacetDropdownMenu>
      <FacetDropdownMenuTrigger render={<FacetButton variant="outline" />}>
        Take options
        <ChevronDownIcon data-icon="inline-end" aria-hidden="true" />
      </FacetDropdownMenuTrigger>
      <FacetDropdownMenuContent className="w-52">
        <FacetDropdownMenuGroup>
          <FacetDropdownMenuLabel>Night drive</FacetDropdownMenuLabel>
          <FacetDropdownMenuItem>
            <PencilIcon aria-hidden="true" />
            Rename
            <FacetDropdownMenuShortcut>R</FacetDropdownMenuShortcut>
          </FacetDropdownMenuItem>
          <FacetDropdownMenuItem>
            <CopyIcon aria-hidden="true" />
            Duplicate
            <FacetDropdownMenuShortcut>⌘D</FacetDropdownMenuShortcut>
          </FacetDropdownMenuItem>
          <FacetDropdownMenuSub>
            <FacetDropdownMenuSubTrigger>Export as</FacetDropdownMenuSubTrigger>
            <FacetDropdownMenuSubContent>
              <FacetDropdownMenuRadioGroup
                value={format}
                onValueChange={setFormat}
              >
                <FacetDropdownMenuRadioItem value="wav">
                  WAV
                </FacetDropdownMenuRadioItem>
                <FacetDropdownMenuRadioItem value="flac">
                  FLAC
                </FacetDropdownMenuRadioItem>
                <FacetDropdownMenuRadioItem value="mp3">
                  MP3
                </FacetDropdownMenuRadioItem>
              </FacetDropdownMenuRadioGroup>
            </FacetDropdownMenuSubContent>
          </FacetDropdownMenuSub>
        </FacetDropdownMenuGroup>
        <FacetDropdownMenuSeparator />
        <FacetDropdownMenuCheckboxItem checked={loop} onCheckedChange={setLoop}>
          Loop playback
        </FacetDropdownMenuCheckboxItem>
        <FacetDropdownMenuSeparator />
        <FacetDropdownMenuItem variant="destructive">
          <TrashIcon aria-hidden="true" />
          Delete take
          <FacetDropdownMenuShortcut>⌫</FacetDropdownMenuShortcut>
        </FacetDropdownMenuItem>
      </FacetDropdownMenuContent>
    </FacetDropdownMenu>
  );
}
