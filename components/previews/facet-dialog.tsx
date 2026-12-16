"use client";

import { useState, type SubmitEvent } from "react";

import { facetPanel } from "@/lib/facet-panel";
import { cn } from "@/lib/utils";
import { Button } from "@/registry/facet/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/registry/facet/ui/dialog";
import { Input } from "@/registry/facet/ui/input";

function Scene() {
  const [name, setName] = useState("Night drive");
  const [draft, setDraft] = useState(name);
  const [open, setOpen] = useState(false);

  const trimmed = draft.trim();

  function save(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!trimmed) return;
    setName(trimmed);
    setOpen(false);
  }

  return (
    <div
      className={cn(facetPanel, "flex w-full max-w-sm items-center gap-4 p-4")}
    >
      <div className="grid min-w-0 gap-1">
        <p className="truncate font-medium">{name}</p>
        <p className="font-mono text-muted-foreground tabular-nums">
          Take 7 · 3:42 · 48&nbsp;kHz
        </p>
      </div>
      <Dialog
        open={open}
        onOpenChange={(next) => {
          if (next) setDraft(name);
          setOpen(next);
        }}
      >
        <DialogTrigger
          render={<Button variant="outline" size="sm" className="ms-auto" />}
        >
          Rename
        </DialogTrigger>
        <DialogContent>
          <form onSubmit={save} className="grid gap-4">
            <DialogHeader>
              <DialogTitle>Rename take</DialogTitle>
              <DialogDescription>
                The new name shows everywhere this take is used.
              </DialogDescription>
            </DialogHeader>
            <label className="grid gap-1.5 text-sm font-medium">
              Name
              <Input
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
              />
            </label>
            <DialogFooter>
              <DialogClose render={<Button variant="ghost" />}>
                Cancel
              </DialogClose>
              <Button type="submit" disabled={!trimmed}>
                Save
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}

/**
 * The live scene alone: a modal opened over its own frozen copy reads as two dialogs. The frozen open state is on the
 * specimen sheet below.
 */
export default function Preview() {
  return <Scene />;
}
