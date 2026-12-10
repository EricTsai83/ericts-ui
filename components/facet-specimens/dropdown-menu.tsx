"use client";

import type { ReactNode } from "react";
import {
  CheckIcon,
  ChevronDownIcon,
  ChevronRightIcon,
  CopyIcon,
  DownloadIcon,
  PencilIcon,
  RepeatIcon,
  TrashIcon,
} from "lucide-react";

import { cn } from "@/lib/utils";
import {
  AnnotatedRows,
  Specimen,
  SpecimenRow,
  SpecimenSheet,
} from "@/components/facet-specimens/specimen";
import { Button } from "@/registry/facet/ui/button";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/registry/facet/ui/dropdown-menu";

/*
 * Facet Dropdown Menu's recipes, frozen in place: the classes of its parts,
 * with the popup's positioning and enter/exit motion left out. The parts'
 * own data attributes (`data-variant`, `data-inset`, `data-disabled`,
 * `data-popup-open`) turn on their styles; `highlighted` stands in for the
 * focus a pointer or arrow key gives a row.
 */
const content =
  "bevel-panel relative min-w-32 [--bevel:var(--bevel-sm)] overflow-x-hidden overflow-y-auto rounded-none bg-popover p-1 text-popover-foreground shadow-md dark:shadow-lg outline-none";
const label =
  "px-1.5 py-1 font-mono text-xs tracking-[0.06em] text-muted-foreground uppercase data-inset:pl-7";
const item =
  "group/dropdown-menu-item relative flex cursor-default items-center gap-1.5 rounded-none px-1.5 py-1 text-sm outline-hidden select-none focus:bg-accent focus:text-accent-foreground not-data-[variant=destructive]:focus:**:text-accent-foreground data-disabled:pointer-events-none data-disabled:opacity-50 data-inset:pl-7 data-[variant=destructive]:text-destructive data-[variant=destructive]:focus:bg-destructive/14 data-[variant=destructive]:focus:text-destructive dark:data-[variant=destructive]:focus:bg-destructive/18 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 data-[variant=destructive]:*:[svg]:text-destructive";
const highlightedDefault =
  "bg-accent text-accent-foreground **:text-accent-foreground";
const highlightedDestructive =
  "bg-destructive/14 text-destructive dark:bg-destructive/18";
const subTrigger =
  "flex cursor-default items-center gap-1.5 rounded-none px-1.5 py-1 text-sm outline-hidden select-none focus:bg-accent focus:text-accent-foreground not-data-[variant=destructive]:focus:**:text-accent-foreground data-inset:pl-7 data-open:bg-accent data-open:text-accent-foreground data-popup-open:bg-accent data-popup-open:text-accent-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4";
const choiceItem =
  "relative flex cursor-default items-center gap-1.5 rounded-none py-1 pr-8 pl-1.5 text-sm outline-hidden select-none focus:bg-accent focus:text-accent-foreground focus:**:text-accent-foreground data-disabled:pointer-events-none data-disabled:opacity-50 data-inset:pl-7 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4";
const choiceIndicator =
  "pointer-events-none absolute right-2 flex items-center justify-center";
const separator = "pointer-events-none -mx-1 my-1 h-0.5 bevel-groove";
const shortcut =
  "ml-auto text-xs tracking-widest text-muted-foreground group-focus/dropdown-menu-item:text-accent-foreground";

function Surface({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <div data-slot="dropdown-menu-content" className={cn(content, className)}>
      {children}
    </div>
  );
}

function Item({
  icon,
  keys,
  variant = "default",
  inset,
  disabled,
  highlighted = false,
  children,
}: {
  icon?: ReactNode;
  keys?: string;
  variant?: "default" | "destructive";
  inset?: boolean;
  disabled?: boolean;
  highlighted?: boolean;
  children: ReactNode;
}) {
  return (
    <div
      data-slot="dropdown-menu-item"
      data-variant={variant}
      data-inset={inset ? "" : undefined}
      data-disabled={disabled ? "" : undefined}
      className={cn(
        item,
        highlighted &&
          (variant === "destructive"
            ? highlightedDestructive
            : highlightedDefault),
      )}
    >
      {icon}
      {children}
      {keys ? (
        <span
          data-slot="dropdown-menu-shortcut"
          className={cn(shortcut, highlighted && "text-accent-foreground")}
        >
          {keys}
        </span>
      ) : null}
    </div>
  );
}

function Choice({
  checked = false,
  children,
}: {
  checked?: boolean;
  children: ReactNode;
}) {
  return (
    <div className={choiceItem}>
      <span className={choiceIndicator}>{checked ? <CheckIcon /> : null}</span>
      {children}
    </div>
  );
}

function SubTrigger({ open = false }: { open?: boolean }) {
  return (
    <div
      data-slot="dropdown-menu-sub-trigger"
      data-popup-open={open ? "" : undefined}
      className={subTrigger}
    >
      <DownloadIcon aria-hidden="true" />
      Export as
      <ChevronRightIcon className="ml-auto" />
    </div>
  );
}

function Label({ children }: { children: ReactNode }) {
  return (
    <div data-slot="dropdown-menu-label" className={label}>
      {children}
    </div>
  );
}

function Separator() {
  return <div data-slot="dropdown-menu-separator" className={separator} />;
}

function DeleteItem(props: {
  variant?: "default" | "destructive";
  disabled?: boolean;
  highlighted?: boolean;
}) {
  return (
    <Item icon={<TrashIcon aria-hidden="true" />} keys="⌫" {...props}>
      Delete take
    </Item>
  );
}

function TriggerLabel() {
  return (
    <>
      Take options
      <ChevronDownIcon data-icon="inline-end" aria-hidden="true" />
    </>
  );
}

const formats = ["WAV", "FLAC", "MP3"] as const;

export default function DropdownMenuSpecimens() {
  return (
    <SpecimenSheet>
      <SpecimenRow
        title="Menu"
        description="Open, the trigger stays pressed and the tile grows from it, 4px below; a submenu opens beside its row, which keeps the highlight."
      >
        <Specimen captionTop label="closed">
          <DropdownMenu>
            <DropdownMenuTrigger render={<Button variant="outline" />}>
              <TriggerLabel />
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-52">
              <DropdownMenuGroup>
                <DropdownMenuLabel>Night drive</DropdownMenuLabel>
                <DropdownMenuItem>
                  <PencilIcon aria-hidden="true" />
                  Rename
                  <DropdownMenuShortcut>R</DropdownMenuShortcut>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <CopyIcon aria-hidden="true" />
                  Duplicate
                  <DropdownMenuShortcut>⌘D</DropdownMenuShortcut>
                </DropdownMenuItem>
                <DropdownMenuSub>
                  <DropdownMenuSubTrigger>
                    <DownloadIcon aria-hidden="true" />
                    Export as
                  </DropdownMenuSubTrigger>
                  <DropdownMenuSubContent>
                    <DropdownMenuRadioGroup defaultValue="flac">
                      {formats.map((format) => (
                        <DropdownMenuRadioItem
                          key={format}
                          value={format.toLowerCase()}
                        >
                          {format}
                        </DropdownMenuRadioItem>
                      ))}
                    </DropdownMenuRadioGroup>
                  </DropdownMenuSubContent>
                </DropdownMenuSub>
              </DropdownMenuGroup>
              <DropdownMenuSeparator />
              <DropdownMenuCheckboxItem defaultChecked>
                <RepeatIcon aria-hidden="true" />
                Loop playback
              </DropdownMenuCheckboxItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem variant="destructive">
                <TrashIcon aria-hidden="true" />
                Delete take
                <DropdownMenuShortcut>⌫</DropdownMenuShortcut>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </Specimen>
        <Specimen captionTop label="open" forced>
          <OpenDropdownMenu />
        </Specimen>
        <Specimen captionTop label="sub-trigger · open" forced>
          <div className="flex items-start">
            <Surface className="w-48">
              <SubTrigger open />
            </Surface>
            <Surface className="w-auto min-w-[96px]">
              {formats.map((format) => (
                <Choice key={format} checked={format === "FLAC"}>
                  {format}
                </Choice>
              ))}
            </Surface>
          </div>
        </Specimen>
      </SpecimenRow>
      <SpecimenRow
        title="Items"
        description="Every row kind the menu exports; separators are grooves cut into the tile."
      >
        <Specimen label="item" forced>
          <Surface className="w-48">
            <Item icon={<PencilIcon aria-hidden="true" />} keys="R">
              Rename
            </Item>
          </Surface>
        </Specimen>
        <Specimen label="checkbox-item" forced>
          <Surface className="w-48">
            <Choice checked>Loop playback</Choice>
            <Choice>Metronome</Choice>
          </Surface>
        </Specimen>
        <Specimen label="radio-item" forced>
          <Surface className="w-48">
            {formats.map((format) => (
              <Choice key={format} checked={format === "FLAC"}>
                {format}
              </Choice>
            ))}
          </Surface>
        </Specimen>
        <Specimen label="label" forced>
          <Surface className="w-48">
            <Label>Night drive</Label>
            <Item icon={<PencilIcon aria-hidden="true" />} keys="R">
              Rename
            </Item>
          </Surface>
        </Specimen>
        <Specimen label="separator" forced>
          <Surface className="w-48">
            <Item icon={<PencilIcon aria-hidden="true" />} keys="R">
              Rename
            </Item>
            <Separator />
            <Item icon={<CopyIcon aria-hidden="true" />} keys="⌘D">
              Duplicate
            </Item>
          </Surface>
        </Specimen>
        <Specimen label="inset" forced>
          <Surface className="w-48">
            <Item icon={<PencilIcon aria-hidden="true" />} keys="R">
              Rename
            </Item>
            <Item inset keys="⌘D">
              Duplicate
            </Item>
          </Surface>
        </Specimen>
      </SpecimenRow>
      <SpecimenRow
        title="Rows"
        description="The highlighted row takes the accent; a destructive row paints its label and icon in destructive, and takes its own tint."
      >
        <AnnotatedRows
          tileClassName={content}
          rowsClassName="w-48"
          rows={[
            { label: "default", node: <DeleteItem /> },
            {
              label: "default · highlighted",
              node: <DeleteItem highlighted />,
            },
            { label: "disabled", node: <DeleteItem disabled /> },
            {
              label: "destructive",
              node: <DeleteItem variant="destructive" />,
            },
            {
              label: "destructive · highlighted",
              node: <DeleteItem variant="destructive" highlighted />,
            },
          ]}
        />
      </SpecimenRow>
    </SpecimenSheet>
  );
}

/** The demo's menu, frozen open under its pressed trigger. */
export function OpenDropdownMenu() {
  return (
    <div className="flex flex-col items-start gap-1">
      <Button variant="outline" aria-expanded="true">
        <TriggerLabel />
      </Button>
      <Surface className="w-52">
        <Label>Night drive</Label>
        <Item icon={<PencilIcon aria-hidden="true" />} keys="R">
          Rename
        </Item>
        <Item icon={<CopyIcon aria-hidden="true" />} keys="⌘D">
          Duplicate
        </Item>
        <SubTrigger />
        <Separator />
        <Choice checked>
          <RepeatIcon aria-hidden="true" />
          Loop playback
        </Choice>
        <Separator />
        <DeleteItem variant="destructive" />
      </Surface>
    </div>
  );
}
