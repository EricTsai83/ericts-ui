import { CornerDownLeft } from "lucide-react";

import { cn } from "@/lib/utils";
import {
  Specimen,
  SpecimenRow,
  SpecimenSheet,
} from "@/components/facet-specimens/specimen";
import { Kbd, KbdGroup } from "@/registry/facet/ui/kbd";

/**
 * Facet Tooltip's popup recipe, frozen in place: the classes of
 * `TooltipContent` without its positioning and enter/exit motion. Its
 * `data-slot` is what Kbd keys its inverted face on.
 */
const tooltipSurface =
  "bevel-popup relative w-fit rounded-none bg-foreground px-2 py-1 text-xs text-background outline-hidden [--bevel:var(--bevel-xs)] dark:bg-[color-mix(in_oklab,var(--foreground)_89%,var(--background))] [--bevel-bottom:var(--bevel-tooltip-bottom)] [--bevel-left:var(--bevel-tooltip-left)] [--bevel-panel-face:initial] [--bevel-popup-bottom:initial] [--bevel-popup-right:initial] [--bevel-right:var(--bevel-tooltip-right)] [--bevel-top:var(--bevel-tooltip-top)]";

export default function KbdSpecimens() {
  return (
    <SpecimenSheet>
      <SpecimenRow
        title="Keys"
        description="One keycap, at least square, its legend in caps."
      >
        <Specimen label="letter">
          <Kbd>R</Kbd>
        </Specimen>
        <Specimen label="modifier">
          <Kbd>⌘</Kbd>
        </Specimen>
        <Specimen label="word">
          <Kbd>Esc</Kbd>
        </Specimen>
        <Specimen label="icon">
          <Kbd>
            <CornerDownLeft aria-hidden="true" />
            <span className="sr-only">Enter</span>
          </Kbd>
        </Specimen>
      </SpecimenRow>
      <SpecimenRow
        title="Groups"
        narrow
        description="A chord sets its keys a gap apart in one KbdGroup."
      >
        <Specimen label="two keys">
          <KbdGroup>
            <Kbd>⌘</Kbd>
            <Kbd>R</Kbd>
          </KbdGroup>
        </Specimen>
        <Specimen label="three keys">
          <KbdGroup>
            <Kbd>⌘</Kbd>
            <Kbd>⇧</Kbd>
            <Kbd>Z</Kbd>
          </KbdGroup>
        </Specimen>
        <Specimen label="spelled out">
          <KbdGroup>
            <Kbd>Ctrl</Kbd>
            <span className="text-sm text-muted-foreground">+</span>
            <Kbd>K</Kbd>
          </KbdGroup>
        </Specimen>
      </SpecimenRow>
      <SpecimenRow
        title="Context"
        description="Inside a tooltip the keycap inverts to sit on the dark tile."
      >
        <Specimen label="in text">
          <p className="text-sm text-muted-foreground">
            Press{" "}
            <KbdGroup>
              <Kbd>⌘</Kbd>
              <Kbd>R</Kbd>
            </KbdGroup>{" "}
            to record
          </p>
        </Specimen>
        <Specimen label="in tooltip" forced>
          <div
            data-slot="tooltip-content"
            className={cn(tooltipSurface, "flex items-center gap-2")}
          >
            Record
            <KbdGroup>
              <Kbd>⌘</Kbd>
              <Kbd>R</Kbd>
            </KbdGroup>
          </div>
        </Specimen>
      </SpecimenRow>
    </SpecimenSheet>
  );
}

const shortcutColumns = [
  {
    title: "Transport",
    shortcuts: [
      { label: "Play / stop", keys: ["Space"] },
      { label: "Record", keys: ["R"] },
      { label: "Back to start", keys: ["Home"] },
      { label: "Loop selection", keys: ["L"] },
    ],
  },
  {
    title: "Edit",
    shortcuts: [
      { label: "Undo take", keys: ["⌘", "Z"] },
      { label: "Split at playhead", keys: ["S"] },
      { label: "Duplicate", keys: ["⌘", "D"] },
      { label: "Delete take", keys: ["⌫"] },
    ],
  },
];

/**
 * A two-column shortcut sheet on a card tile, for a stage wide enough to
 * show keycaps as a reference card: words, letters, symbols and chords side
 * by side, each column under its own heading, set as a group label is in a
 * menu: 11px mono caps, tracked 0.12em, muted.
 */
export function ShortcutSheet() {
  return (
    <div className="bevel-panel relative grid w-full max-w-[32.5rem] gap-x-10 gap-y-6 bg-card p-5 text-sm [--bevel:var(--bevel-sm)] not-dark:[--bevel-panel-face:var(--card)] sm:grid-cols-2">
      {shortcutColumns.map((column) => (
        <div key={column.title} className="grid content-start gap-3.5">
          <p className="font-mono text-[0.6875rem] tracking-[0.12em] text-muted-foreground uppercase">
            {column.title}
          </p>
          <dl className="grid gap-2.5">
            {column.shortcuts.map((shortcut) => (
              <div
                key={shortcut.label}
                className="flex items-center justify-between gap-4"
              >
                <dt className="text-muted-foreground">{shortcut.label}</dt>
                <dd>
                  <KbdGroup>
                    {shortcut.keys.map((key) => (
                      <Kbd key={key}>{key}</Kbd>
                    ))}
                  </KbdGroup>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      ))}
    </div>
  );
}
