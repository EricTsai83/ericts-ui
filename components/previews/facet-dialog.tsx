"use client";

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

export default function Preview() {
  return (
    <Dialog>
      <DialogTrigger render={<Button variant="outline" />}>
        Rename take
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Rename take</DialogTitle>
          <DialogDescription>
            The new name shows everywhere this take is used.
          </DialogDescription>
        </DialogHeader>
        <label className="grid gap-1.5 text-sm font-medium">
          Name
          <Input defaultValue="Night drive" />
        </label>
        <DialogFooter>
          <DialogClose render={<Button variant="ghost" />}>Cancel</DialogClose>
          <DialogClose render={<Button />}>Save</DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
