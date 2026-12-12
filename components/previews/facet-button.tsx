"use client";

import { useEffect, useState } from "react";
import { Download } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/registry/facet/ui/button";

const details = "WAV · 48 kHz · 24-bit · 41.2 MB";
const fileName = "night-drive.wav";
/** 41.2 MB of 48 kHz 24-bit stereo: 2:23. */
const lengthSeconds = 143;

type Status = "ready" | "playing" | "exported";

function formatTime(seconds: number) {
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
}

/**
 * The bounce's export panel, every key answering on the metadata line under
 * the title, so the panel never changes height: Preview plays the bounce
 * (its key turns to Stop, the line counts the time), Export confirms the
 * file it wrote, and Discard puts the panel back as it was. Preview holds
 * the width of its longer label, so Stop never shifts the keys beside it.
 * Nothing moves but the counter, a reading rather than motion, so there is
 * no animation to drop for reduced motion; its one timer stops when play
 * stops or the panel unmounts. A visually hidden status names each change
 * once, rather than every tick.
 */
export default function Preview() {
  const [status, setStatus] = useState<Status>("ready");
  const [elapsed, setElapsed] = useState(0);
  const playing = status === "playing";

  // Play always starts from 0:00, so the timer counts on its own; reaching
  // the end of the bounce stops play, as reaching the end of a take does.
  useEffect(() => {
    if (!playing) return;

    let seconds = 0;
    const timer = window.setInterval(() => {
      seconds += 1;
      setElapsed(seconds);
      if (seconds >= lengthSeconds) setStatus("ready");
    }, 1000);

    return () => window.clearInterval(timer);
  }, [playing]);

  const line =
    status === "playing"
      ? `playing · ${formatTime(elapsed)}`
      : status === "exported"
        ? `exported · ${fileName}`
        : details;

  return (
    <div className="bevel-panel relative grid w-full max-w-sm gap-4 bg-card p-4 text-sm [--bevel:var(--bevel-sm)] not-dark:[--bevel-panel-face:var(--card)]">
      <div className="grid gap-1">
        <p className="font-medium">Bounce “Night drive”</p>
        <p
          className={cn(
            "truncate font-mono tabular-nums",
            status === "ready" ? "text-muted-foreground" : "text-foreground",
          )}
        >
          {line}
        </p>
        <p role="status" className="sr-only">
          {status === "playing"
            ? "Playing"
            : status === "exported"
              ? `Exported ${fileName}`
              : ""}
        </p>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <Button
          variant="ghost"
          onClick={() => {
            setStatus("ready");
            setElapsed(0);
          }}
        >
          Discard
        </Button>
        <Button
          variant="outline"
          className="ms-auto"
          onClick={() => {
            if (playing) {
              setStatus("ready");
            } else {
              setElapsed(0);
              setStatus("playing");
            }
          }}
        >
          <span className="grid justify-items-center">
            <span
              className={cn("col-start-1 row-start-1", playing && "invisible")}
            >
              Preview
            </span>
            <span
              className={cn("col-start-1 row-start-1", !playing && "invisible")}
            >
              Stop
            </span>
          </span>
        </Button>
        <Button onClick={() => setStatus("exported")}>
          <Download data-icon="inline-start" aria-hidden="true" />
          Export
        </Button>
      </div>
    </div>
  );
}
