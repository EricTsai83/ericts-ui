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

export default function TabsSpecimens() {
  return (
    <SpecimenSheet>
      <SpecimenRow
        title="Variants"
        description="Raised keys in a sunk tray with the chosen one pressed down, or a flat bar under the label; either way its legend lights crimson."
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
        description="Vertical stacks the keys and keeps the same press or bar."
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
        <Specimen label="edit · rest">
          <SessionTabs />
        </Specimen>
        <Specimen label="edit · hover" forced>
          <SessionTabs editClassName="bg-accent/40 text-foreground dark:bg-accent/45" />
        </Specimen>
        <Specimen label="edit · focus-visible" forced>
          <SessionTabs editClassName="z-10 outline-2 -outline-offset-2 outline-ring outline-solid" />
        </Specimen>
        <Specimen label="edit · disabled">
          <SessionTabs editDisabled />
        </Specimen>
      </SpecimenRow>
    </SpecimenSheet>
  );
}
