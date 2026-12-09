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
  "bevel-panel relative w-fit rounded-none bg-foreground px-2 py-1 text-xs text-background outline-hidden [--bevel:var(--bevel-sm)]";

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
