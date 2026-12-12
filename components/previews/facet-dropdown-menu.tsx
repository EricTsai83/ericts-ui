"use client";

import { useState } from "react";
import {
  CopyIcon,
  DownloadIcon,
  EllipsisIcon,
  PencilIcon,
  RepeatIcon,
  TrashIcon,
} from "lucide-react";

import { OpenDropdownMenu } from "@/components/facet-specimens/dropdown-menu";
import { LeadPair } from "@/components/facet-specimens/lead-pair";
import { Button } from "@/registry/facet/ui/button";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/registry/facet/ui/dropdown-menu";

const takes = [
  { name: "Take 7", length: "3:42" },
  { name: "Take 6", length: "3:39" },
  { name: "Take 5", length: "0:48" },
];

function TakeMenu({ name }: { name: string }) {
  const [loop, setLoop] = useState(false);
  const [format, setFormat] = useState("flac");

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            variant="ghost"
            size="icon-lg"
            aria-label={`Options for ${name}`}
          />
        }
      >
        <EllipsisIcon aria-hidden="true" className="size-4.5" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-52">
        <DropdownMenuGroup>
          <DropdownMenuLabel>{name}</DropdownMenuLabel>
          <DropdownMenuItem>
            <PencilIcon aria-hidden="true" />
            Rename
            <DropdownMenuShortcut>R</DropdownMenuShortcut>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <CopyIcon aria-hidden="true" />
            Duplicate
            <DropdownMenuShortcut>⌘D</DropdownMenuShortcut>
          </DropdownMenuItem>
          <DropdownMenuSub>
            <DropdownMenuSubTrigger>
              <DownloadIcon aria-hidden="true" />
              Export as
            </DropdownMenuSubTrigger>
            <DropdownMenuSubContent>
              <DropdownMenuRadioGroup value={format} onValueChange={setFormat}>
                <DropdownMenuRadioItem value="wav">WAV</DropdownMenuRadioItem>
                <DropdownMenuRadioItem value="flac">FLAC</DropdownMenuRadioItem>
                <DropdownMenuRadioItem value="mp3">MP3</DropdownMenuRadioItem>
              </DropdownMenuRadioGroup>
            </DropdownMenuSubContent>
          </DropdownMenuSub>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuCheckboxItem checked={loop} onCheckedChange={setLoop}>
          <RepeatIcon aria-hidden="true" />
          Loop playback
        </DropdownMenuCheckboxItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive">
          <TrashIcon aria-hidden="true" />
          Delete take
          <DropdownMenuShortcut>⌫</DropdownMenuShortcut>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

/**
 * The takes on a card, each row ending on its menu's key: a 36px ghost key
 * with an 18px ellipsis, a target the size of a large Button rather than a
 * glyph at the row's far edge. A row gives its take's length alone, as the
 * frozen card beside it does, so the open menu and the pressed key are all
 * that tell the two apart.
 */
function Scene() {
  return (
    <ul className="bevel-panel relative grid w-full max-w-sm bg-card p-2 text-sm [--bevel:var(--bevel-sm)] not-dark:[--bevel-panel-face:var(--card)]">
      {takes.map((take) => (
        <li key={take.name} className="flex items-center gap-3 py-1 ps-2">
          <span className="font-medium">{take.name}</span>
          <span className="font-mono text-muted-foreground tabular-nums">
            {take.length}
          </span>
          <span className="ms-auto">
            <TakeMenu name={take.name} />
          </span>
        </li>
      ))}
    </ul>
  );
}

export default function Preview() {
  return (
    <LeadPair
      live={<Scene />}
      action="open take 7’s menu"
      open={<OpenDropdownMenu trigger="icon" />}
    />
  );
}
