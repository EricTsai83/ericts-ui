"use client";

import { useEffect, useId, useRef, useState } from "react";
import { CircleCheck, Download } from "lucide-react";

import { FacetBadge } from "@/registry/facet/ui/facet-badge";
import { FacetButton } from "@/registry/facet/ui/facet-button";
import {
  FacetCard,
  FacetCardContent,
  FacetCardDescription,
  FacetCardFooter,
  FacetCardHeader,
  FacetCardTitle,
} from "@/registry/facet/ui/facet-card";
import { FacetCheckbox } from "@/registry/facet/ui/facet-checkbox";
import {
  FacetDialog,
  FacetDialogClose,
  FacetDialogContent,
  FacetDialogDescription,
  FacetDialogFooter,
  FacetDialogHeader,
  FacetDialogTitle,
  FacetDialogTrigger,
} from "@/registry/facet/ui/facet-dialog";
import { FacetInput } from "@/registry/facet/ui/facet-input";
import {
  FacetSelect,
  FacetSelectContent,
  FacetSelectGroup,
  FacetSelectItem,
  FacetSelectTrigger,
  FacetSelectValue,
} from "@/registry/facet/ui/facet-select";
import { FacetSeparator } from "@/registry/facet/ui/facet-separator";
import { FacetSwitch } from "@/registry/facet/ui/facet-switch";
import {
  FacetToggleGroup,
  FacetToggleGroupItem,
} from "@/registry/facet/ui/facet-toggle-group";

const formats = [
  { value: "wav", label: "WAV", size: 41.2 },
  { value: "flac", label: "FLAC", size: 24.6 },
  { value: "mp3", label: "MP3", size: 8.4 },
] as const;

type Format = (typeof formats)[number]["value"];

const rates = [
  { value: "44.1", label: "44.1 kHz" },
  { value: "48", label: "48 kHz" },
  { value: "96", label: "96 kHz" },
];

const exportedDuration = 2400;

/**
 * The Facet landing page's hero: one small export flow built only from Facet
 * components, so the first thing a visitor sees is the style doing a job.
 * Everything in it works: the format changes the size estimate, Preview
 * opens a Facet Dialog, and Export confirms in place.
 */
export function FacetExportDemo() {
  const id = useId();
  const [name, setName] = useState("Night drive");
  const [format, setFormat] = useState<Format>("flac");
  const [stems, setStems] = useState(false);
  const [exported, setExported] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );

  const selected = formats.find((entry) => entry.value === format)!;
  const size = (selected.size * (stems ? 4 : 1)).toFixed(1);
  const fileName = `${name.trim() || "Untitled"}.${format}`;

  function exportTake() {
    setExported(true);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setExported(false), exportedDuration);
  }

  return (
    <FacetCard className="w-full max-w-md">
      <FacetCardHeader>
        <FacetCardTitle>Export a take</FacetCardTitle>
        <FacetCardDescription>
          Rename it, pick a format, and send it to the mix.
        </FacetCardDescription>
      </FacetCardHeader>
      <FacetCardContent className="grid gap-4">
        <label className="grid gap-1.5 text-sm font-medium">
          Name
          <FacetInput
            value={name}
            onChange={(event) => setName(event.target.value)}
          />
        </label>
        <div className="grid grid-cols-[1fr_auto] items-end gap-3">
          <div className="grid gap-1.5">
            <span id={`${id}-format`} className="text-sm font-medium">
              Format
            </span>
            <FacetToggleGroup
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
                <FacetToggleGroupItem
                  key={entry.value}
                  value={entry.value}
                  className="flex-1"
                >
                  {entry.label}
                </FacetToggleGroupItem>
              ))}
            </FacetToggleGroup>
          </div>
          <div className="grid gap-1.5">
            <span id={`${id}-rate`} className="text-sm font-medium">
              Rate
            </span>
            <FacetSelect items={rates} defaultValue="48">
              <FacetSelectTrigger
                className="w-36"
                aria-labelledby={`${id}-rate`}
              >
                <FacetSelectValue />
              </FacetSelectTrigger>
              <FacetSelectContent>
                <FacetSelectGroup>
                  {rates.map((rate) => (
                    <FacetSelectItem key={rate.value} value={rate.value}>
                      {rate.label}
                    </FacetSelectItem>
                  ))}
                </FacetSelectGroup>
              </FacetSelectContent>
            </FacetSelect>
          </div>
        </div>
        <FacetSeparator />
        <div className="grid gap-3 text-sm">
          <label className="flex items-center justify-between gap-4 font-medium">
            Normalize loudness
            <FacetSwitch defaultChecked />
          </label>
          <div className="flex items-center gap-2.5">
            <label className="flex items-center gap-2.5 font-medium">
              <FacetCheckbox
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
      </FacetCardContent>
      <FacetCardFooter className="gap-2">
        <FacetDialog>
          <FacetDialogTrigger render={<FacetButton variant="outline" />}>
            Preview
          </FacetDialogTrigger>
          <FacetDialogContent>
            <FacetDialogHeader>
              <FacetDialogTitle>{fileName}</FacetDialogTitle>
              <FacetDialogDescription>
                What the mix engineer will receive.
              </FacetDialogDescription>
            </FacetDialogHeader>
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
            <FacetDialogFooter>
              <FacetDialogClose render={<FacetButton variant="ghost" />}>
                Close
              </FacetDialogClose>
            </FacetDialogFooter>
          </FacetDialogContent>
        </FacetDialog>
        <span
          role="status"
          className="ms-auto inline-flex items-center gap-2 text-sm text-muted-foreground"
        >
          {exported ? (
            <FacetBadge variant="secondary">
              <CircleCheck data-icon="inline-start" aria-hidden="true" />
              Sent to the mix
            </FacetBadge>
          ) : null}
        </span>
        <FacetButton onClick={exportTake}>
          <Download data-icon="inline-start" aria-hidden="true" />
          Export
        </FacetButton>
      </FacetCardFooter>
    </FacetCard>
  );
}
