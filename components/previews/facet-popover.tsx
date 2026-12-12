"use client";

import { useEffect, useRef, useState } from "react";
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

const link = "studio.fm/s/night-drive";
const copiedDuration = 1600;

function Scene() {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  // Focus lands on Copy, the one action here, so the read-only field opens
  // at the start of the link instead of scrolled to a caret at its end.
  const copyRef = useRef<HTMLButtonElement>(null);

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );

  function copy() {
    navigator.clipboard?.writeText(`https://${link}`).catch(() => {});
    setCopied(true);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), copiedDuration);
  }

  return (
    <div className="bevel-panel relative flex w-full max-w-sm items-center gap-4 bg-card p-4 text-sm [--bevel:var(--bevel-sm)] not-dark:[--bevel-panel-face:var(--card)]">
      <div className="grid min-w-0 gap-1">
        <p className="font-medium">Night drive</p>
        <p className="text-pretty text-muted-foreground">
          Session · you, Maya, Theo
        </p>
      </div>
      <Popover>
        <PopoverTrigger
          render={<Button variant="outline" className="ms-auto" />}
        >
          <Share2Icon data-icon="inline-start" aria-hidden="true" />
          Share
        </PopoverTrigger>
        {/* Down past the card's padding and lower facet, then 8px more,
            so the tile stands clear of the card rather than meeting it in a
            stepped double edge; its end lines up with Share's, so it reads
            as grown from the button that opened it. */}
        <PopoverContent align="end" sideOffset={30} initialFocus={copyRef}>
          <PopoverHeader>
            <PopoverTitle>Share “Night drive”</PopoverTitle>
            <PopoverDescription>
              Anyone with the link can listen to the latest mix.
            </PopoverDescription>
          </PopoverHeader>
          <div className="flex gap-2">
            <Input readOnly value={link} aria-label="Share link" />
            <Button ref={copyRef} onClick={copy} className="w-18 shrink-0">
              {copied ? "Copied" : "Copy"}
            </Button>
          </div>
        </PopoverContent>
      </Popover>
    </div>
  );
}

/**
 * The live scene alone: an open popover beside its frozen copy reads as two panels to act on. The frozen open state is on the
 * specimen sheet below.
 */
export default function Preview() {
  return <Scene />;
}
