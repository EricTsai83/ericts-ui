import type { ComponentProps } from "react";
import { Disc3, Pencil, StickyNote } from "lucide-react";

import {
  Specimen,
  SpecimenRow,
  SpecimenSheet,
} from "@/components/facet-specimens/specimen";
import { Tabs, TabsList, TabsTrigger } from "@/registry/facet/ui/tabs";

const views = [
  { value: "mix", label: "Mix", icon: Disc3 },
  { value: "edit", label: "Edit", icon: Pencil },
  { value: "notes", label: "Notes", icon: StickyNote },
] as const;

/**
 * The session-view tabs every specimen shares, with "Mix" chosen.
 * `editClassName` and `editDisabled` set the middle tab apart, for the
 * states shown on it.
 */
function SessionTabs({
  variant,
  icons = false,
  editClassName,
  editDisabled,
  ...props
}: ComponentProps<typeof Tabs> & {
  variant?: ComponentProps<typeof TabsList>["variant"];
  icons?: boolean;
  editClassName?: string;
  editDisabled?: boolean;
}) {
  return (
    <Tabs defaultValue="mix" {...props}>
      <TabsList variant={variant} aria-label="Session view">
        {views.map(({ value, label, icon: Icon }) => (
          <TabsTrigger
            key={value}
            value={value}
            disabled={value === "edit" ? editDisabled : undefined}
            className={value === "edit" ? editClassName : undefined}
          >
            {icons ? (
              <Icon data-icon="inline-start" aria-hidden="true" />
            ) : null}
            {label}
          </TabsTrigger>
        ))}
      </TabsList>
    </Tabs>
  );
}

/**
 * A States caption that names the tab it shows and starts under it: an
 * invisible copy of the Mix tab, set in the tab's own type and padding plus
 * the track's 2px padding and 2px gap, holds the caption off by exactly the
 * tabs before Edit, so each caption points at the Edit tab.
 */
function EditCaption({ state }: { state: string }) {
  return (
    <>
      <span
        aria-hidden="true"
        className="invisible ms-1 inline-block px-2.5 font-sans text-[0.78125rem]/[normal] font-semibold tracking-[0.06em] uppercase"
      >
        {views[0].label}
      </span>
      edit · {state}
    </>
  );
}

export default function TabsSpecimens() {
  return (
    <SpecimenSheet>
      <SpecimenRow
        title="Variants"
        description="A raised tile in a sunk track, or a flat bar under the label; either slides to the choice."
      >
        <Specimen label="default">
          <SessionTabs />
        </Specimen>
        <Specimen label="line">
          <SessionTabs variant="line" />
        </Specimen>
        <Specimen label="with icons">
          <SessionTabs icons />
        </Specimen>
      </SpecimenRow>
      <SpecimenRow
        title="Orientation"
        description="Vertical stacks the tabs and keeps the same tile or bar."
      >
        <Specimen label="horizontal" captionTop>
          <SessionTabs />
        </Specimen>
        <Specimen label="vertical" captionTop>
          <SessionTabs orientation="vertical" />
        </Specimen>
        <Specimen label="vertical · line" captionTop>
          <SessionTabs orientation="vertical" variant="line" />
        </Specimen>
      </SpecimenRow>
      <SpecimenRow
        title="States"
        description="Each state is set on the middle tab, beside the chosen one."
      >
        <Specimen label={<EditCaption state="rest" />}>
          <SessionTabs />
        </Specimen>
        <Specimen label={<EditCaption state="hover" />} forced>
          <SessionTabs editClassName="bg-accent/40 text-foreground" />
        </Specimen>
        <Specimen label={<EditCaption state="focus-visible" />} forced>
          <SessionTabs editClassName="z-10 outline-2 outline-offset-2 outline-ring outline-solid" />
        </Specimen>
        <Specimen label={<EditCaption state="disabled" />}>
          <SessionTabs editDisabled />
        </Specimen>
      </SpecimenRow>
    </SpecimenSheet>
  );
}
