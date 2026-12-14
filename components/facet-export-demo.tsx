"use client";

import { useId, useState, useSyncExternalStore } from "react";
import { Download } from "lucide-react";
import { createPortal } from "react-dom";
import { toast } from "sonner";

import { Button } from "@/registry/facet/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/registry/facet/ui/card";
import { Checkbox } from "@/registry/facet/ui/checkbox";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/registry/facet/ui/dialog";
import { Input } from "@/registry/facet/ui/input";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/registry/facet/ui/select";
import { Separator } from "@/registry/facet/ui/separator";
import { Toaster } from "@/registry/facet/ui/sonner";
import { Switch } from "@/registry/facet/ui/switch";
import { ToggleGroup, ToggleGroupItem } from "@/registry/facet/ui/toggle-group";

const formats = [
  { value: "wav", label: "WAV", size: 41.2 },
  { value: "flac", label: "FLAC", size: 24.6 },
  { value: "mp3", label: "MP3", size: 8.4 },
] as const;

type Format = (typeof formats)[number]["value"];

const rates = [
  { value: "44.1", label: "44.1\u00a0kHz" },
  { value: "48", label: "48\u00a0kHz" },
  { value: "96", label: "96\u00a0kHz" },
];

const subscribeToHydration = () => () => {};
const getHydratedSnapshot = () => true;
const getServerSnapshot = () => false;

/**
 * The Facet landing page's hero: one small export flow built only from Facet
 * components, so the first thing a visitor sees is the style doing a job.
 * Everything in it works: the format changes the size estimate, Preview
 * opens a Facet Dialog, and Export confirms with a Facet toast.
 *
 * The confirmation is a toast rather than a mark in the footer: a mark
 * appearing beside the keys crowded them off a phone-width card, and a toast
 * shows one more Facet component. Each export raises its own toast, so
 * repeat exports stack as Sonner stacks them. The Toaster is portalled to <body>, as
 * in the Sonner preview, so the card's stacking context cannot cover it;
 * <body> carries the Facet scope (`FacetBodyScope`).
 */
export function FacetExportDemo() {
  const id = useId();
  const [name, setName] = useState("Night drive");
  const [format, setFormat] = useState<Format>("flac");
  const [stems, setStems] = useState(false);
  const hydrated = useSyncExternalStore(
    subscribeToHydration,
    getHydratedSnapshot,
    getServerSnapshot,
  );

  const selected = formats.find((entry) => entry.value === format)!;
  const size = (selected.size * (stems ? 4 : 1)).toFixed(1);
  const fileName = `${name.trim() || "Untitled"}.${format}`;

  function exportTake() {
    toast.success(`${fileName} exported`, {
      description: `${size} MB, sent to the mix.`,
    });
  }

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Export a take</CardTitle>
        <CardDescription>
          Rename it, pick a format, and send it to the mix.
        </CardDescription>
      </CardHeader>
      {/* Beside the hero text its rows close to 14px apart, so the card
          stands about as tall as the text it is centred on. */}
      <CardContent className="grid gap-4 lg:gap-3.5">
        <label className="grid gap-1.5 text-sm font-medium">
          Name
          <Input
            value={name}
            onChange={(event) => setName(event.target.value)}
          />
        </label>
        {/* The joined toggles sit in a tray, taller than the Select, so the
            labels share a row of their own and the controls center on one
            line below them; aligning each column's bottom set the labels on
            two heights. Under 480px the row splits two to one, so a phone
            keeps both on one line and the export stays near the first
            screen; under 360px Rate drops below the tray at full width. */}
        <div className="grid items-center gap-x-2 gap-y-1.5 min-[360px]:grid-cols-[2fr_1fr] min-[480px]:grid-cols-[1fr_auto] min-[480px]:gap-x-3">
          <span id={`${id}-format`} className="text-sm font-medium">
            Format
          </span>
          <span
            id={`${id}-rate`}
            className="text-sm font-medium max-[359px]:order-1 max-[359px]:mt-2.5"
          >
            Rate
          </span>
          <ToggleGroup
            variant="outline"
            spacing={0}
            value={[format]}
            onValueChange={(value) => {
              const next = value[0];
              if (next) setFormat(next as Format);
            }}
            aria-labelledby={`${id}-format`}
            className="w-full"
          >
            {formats.map((entry) => (
              <ToggleGroupItem
                key={entry.value}
                value={entry.value}
                className="flex-1"
              >
                {entry.label}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
          <Select items={rates} defaultValue="48">
            <SelectTrigger
              className="w-36 max-[479px]:w-full max-[359px]:order-1"
              aria-labelledby={`${id}-rate`}
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                {rates.map((rate) => (
                  <SelectItem key={rate.value} value={rate.value}>
                    {rate.label}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>
        <Separator />
        <div className="grid gap-3 text-sm">
          <label className="flex items-center justify-between gap-4 font-medium">
            Normalize loudness
            <Switch defaultChecked />
          </label>
          <div className="flex items-center gap-2.5">
            <label className="flex items-center gap-2.5 font-medium">
              <Checkbox
                checked={stems}
                onCheckedChange={(checked) => setStems(checked)}
              />
              Include stems
            </label>
            <span className="ms-auto text-muted-foreground tabular-nums">
              {size} MB
            </span>
          </div>
        </div>
      </CardContent>
      <CardFooter className="gap-2">
        <Dialog>
          <DialogTrigger render={<Button variant="outline" />}>
            Preview
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{fileName}</DialogTitle>
              <DialogDescription>
                What the mix engineer will receive.
              </DialogDescription>
            </DialogHeader>
            <dl className="grid grid-cols-3 gap-3 text-sm">
              {[
                ["Format", selected.label],
                ["Size", `${size} MB`],
                ["Stems", stems ? "Included" : "None"],
              ].map(([term, value]) => (
                <div key={term} className="grid gap-0.5">
                  <dt className="text-xs text-muted-foreground">{term}</dt>
                  <dd className="font-medium">{value}</dd>
                </div>
              ))}
            </dl>
            {/* Close is the only way out, so it is a raised key, the
                footer's own outline Close, not a ghost: on the footer's
                tray a ghost read as a bare label, and its press filled a
                box behind the word like selected text. */}
            <DialogFooter showCloseButton />
          </DialogContent>
        </Dialog>
        <Button className="ms-auto" onClick={exportTake}>
          <Download data-icon="inline-start" aria-hidden="true" />
          Export
        </Button>
      </CardFooter>
      {hydrated
        ? createPortal(<Toaster position="bottom-right" />, document.body)
        : null}
    </Card>
  );
}
