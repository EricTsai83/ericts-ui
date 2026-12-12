import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";

export function RenameTake() {
  return (
    <div className="flex w-full max-w-sm items-center gap-4 text-sm">
      <div className="grid gap-1">
        <p className="font-medium">Night drive</p>
        <p className="font-mono text-muted-foreground">Take 7 · 3:42 · 48 kHz</p>
      </div>
      <Dialog>
        <DialogTrigger render={<Button variant="outline" size="sm" className="ms-auto" />}>
          Rename
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Rename take</DialogTitle>
            <DialogDescription>The new name shows everywhere this take is used.</DialogDescription>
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
    </div>
  );
}
