"use client";

import type { ReactNode } from "react";
import {
  CheckIcon,
  ChevronDownIcon,
  ChevronRightIcon,
  CopyIcon,
  DownloadIcon,
  EllipsisIcon,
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
  "bevel-popup relative not-dark:[--bevel-panel-face:var(--popover)] min-w-32 [--bevel:var(--bevel-sm)] overflow-x-hidden overflow-y-auto rounded-none bg-popover p-1 text-popover-foreground shadow-md dark:shadow-lg outline-none";
const label =
  "px-1.5 py-1 font-mono text-xs tracking-[0.06em] text-muted-foreground uppercase data-inset:pl-7";
const item =
  "group/dropdown-menu-item relative flex cursor-default items-center gap-1.5 rounded-none px-1.5 py-1 text-sm outline-hidden select-none focus:bg-accent focus:text-accent-foreground not-data-[variant=destructive]:focus:**:text-accent-foreground data-disabled:pointer-events-none data-disabled:text-foreground/40 data-disabled:**:text-foreground/40 data-inset:pl-7 data-[variant=destructive]:text-destructive data-[variant=destructive]:focus:bg-(--bevel-destructive-highlight) data-[variant=destructive]:focus:text-destructive [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 data-[variant=destructive]:*:[svg]:text-destructive";
const highlightedDefault =
  "bg-accent text-accent-foreground **:text-accent-foreground";
const highlightedDestructive =
  "bg-(--bevel-destructive-highlight) text-destructive";
const highlightedDestructiveShortcut =
  "group-data-[variant=destructive]/dropdown-menu-item:text-destructive group-data-[variant=destructive]/dropdown-menu-item:group-focus/dropdown-menu-item:text-destructive";
const subTrigger =
  "flex cursor-default items-center gap-1.5 rounded-none px-1.5 py-1 text-sm outline-hidden select-none focus:bg-accent focus:text-accent-foreground not-data-[variant=destructive]:focus:**:text-accent-foreground data-inset:pl-7 data-open:bg-accent data-open:text-accent-foreground data-popup-open:bg-accent data-popup-open:text-accent-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4";
const choiceItem =
  "relative flex cursor-default items-center gap-1.5 rounded-none py-1 pr-8 pl-1.5 text-sm outline-hidden select-none focus:bg-accent focus:text-accent-foreground focus:**:text-accent-foreground data-disabled:pointer-events-none data-disabled:text-foreground/40 data-disabled:**:text-foreground/40 data-inset:pl-7 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4";
const choiceIndicator =
  "pointer-events-none absolute right-2 flex items-center justify-center";
const separator =
  "pointer-events-none mx-[calc(var(--bevel,0px)+0.125rem)] my-1 h-0.5 bevel-groove [--bevel-groove-lip:60%]";
const shortcut =
  "ml-auto text-xs tracking-widest text-muted-foreground group-focus/dropdown-menu-item:text-accent-foreground group-data-[variant=destructive]/dropdown-menu-item:text-destructive group-data-[variant=destructive]/dropdown-menu-item:group-focus/dropdown-menu-item:text-destructive";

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
          className={cn(
            shortcut,
            highlighted &&
              (variant === "destructive"
                ? highlightedDestructiveShortcut
                : "text-accent-foreground"),
          )}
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

/**
 * The Items row's fragments hang from its top line, each at least two rows
 * tall, so a one-row fragment doesn't leave the sheet's tops ragged.
 */
const itemsSurface = "w-48";

export default function DropdownMenuSpecimens() {
  return (
    <SpecimenSheet columns={3}>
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
          {/* The sub-trigger in its menu, between the rows the open menu
              sets around it, so it reads as a row rather than a button; its
              submenu opens beside it where the live one does: anchored to
              the row's end, so 4px over the menu's edge (the menu's
              padding), and 3px above the row's top (its alignOffset of -3),
              which is the tile's 4px padding and one 28px row down, less
              3px. */}
          <div className="flex items-start">
            <Surface className="w-44">
              <Item icon={<CopyIcon aria-hidden="true" />} keys="⌘D">
                Duplicate
              </Item>
              <SubTrigger open />
              <Separator />
              <Choice checked>
                <RepeatIcon aria-hidden="true" />
                Loop playback
              </Choice>
            </Surface>
            <Surface className="-ms-1 mt-[calc(2rem-3px)] w-auto min-w-[96px]">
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
          <Surface className={itemsSurface}>
            <Item icon={<PencilIcon aria-hidden="true" />} keys="R">
              Rename
            </Item>
          </Surface>
        </Specimen>
        <Specimen label="checkbox-item" forced>
          <Surface className={itemsSurface}>
            <Choice checked>Loop playback</Choice>
            <Choice>Metronome</Choice>
          </Surface>
        </Specimen>
        <Specimen label="radio-item" forced>
          <Surface className={itemsSurface}>
            {formats.map((format) => (
              <Choice key={format} checked={format === "FLAC"}>
                {format}
              </Choice>
            ))}
          </Surface>
        </Specimen>
        <Specimen label="label" forced>
          <Surface className={itemsSurface}>
            <Label>Night drive</Label>
            <Item icon={<PencilIcon aria-hidden="true" />} keys="R">
              Rename
            </Item>
          </Surface>
        </Specimen>
        <Specimen label="separator" forced>
          <Surface className={itemsSurface}>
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
          <Surface className={itemsSurface}>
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
        compact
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

/** The takes on the live demo's card, in its order. */
const takes = [
  { name: "Take 7", length: "3:42" },
  { name: "Take 6", length: "3:39" },
  { name: "Take 5", length: "0:48" },
];

/**
 * The demo's menu, frozen open under its pressed trigger. On the sheet it
 * hangs from a "Take options" button; on the index (`trigger="row"`) from
 * the ellipsis key of a 352px Take 7 row, the live card's first row. Beside the live demo, `trigger="icon"`
 * sets it in the demo's own scene: the same three-take card, the first
 * take's 36px ellipsis key pressed at its row's end, and the menu dropped
 * 4px under that key, lined up with its end and laid over the rows below,
 * with Loop playback off as the live menu opens. The reference then reads as
 * the same menu opened on the same card. Its rows give only each take's
 * length, as the live card's do, so their text ends well clear of the
 * menu's start and the menu reads as laid over the card rather than cutting
 * a row short.
 */
export function OpenDropdownMenu({
  trigger = "button",
  label = "Night drive",
}: {
  trigger?: "button" | "icon" | "row";
  label?: string;
}) {
  const menu = (
    <Surface className={trigger === "row" ? "w-64" : "w-52"}>
      <Label>{trigger === "button" ? label : takes[0].name}</Label>
      <Item icon={<PencilIcon aria-hidden="true" />} keys="R">
        Rename
      </Item>
      <Item icon={<CopyIcon aria-hidden="true" />} keys="⌘D">
        Duplicate
      </Item>
      <SubTrigger />
      <Separator />
      <Choice checked={trigger === "button"}>
        <RepeatIcon aria-hidden="true" />
        Loop playback
      </Choice>
      <Separator />
      <DeleteItem variant="destructive" />
    </Surface>
  );

  if (trigger === "row") {
    // The index cell's scene: the live demo's card cut to its first row,
    // as wide as the cell's 352px measure, the Take 7 key pressed at its
    // end and the 256px menu hung 4px under the key's box, its end on the
    // key's end. The menu hangs below the card, so the row is a fragment
    // of the card the live menu opens from.
    return (
      <div className="flex w-full max-w-[22rem] flex-col items-end gap-1">
        <div className="bevel-panel relative flex w-full items-center gap-3 bg-card p-2 ps-4 text-sm [--bevel:var(--bevel-sm)] not-dark:[--bevel-panel-face:var(--card)]">
          <span className="font-medium">{takes[0].name}</span>
          <span className="font-mono text-muted-foreground tabular-nums">
            {takes[0].length}
          </span>
          <span className="ms-auto">
            <Button variant="ghost" size="icon-lg" aria-expanded="true">
              <EllipsisIcon aria-hidden="true" className="size-4.5" />
            </Button>
          </span>
        </div>
        <div className="me-2">{menu}</div>
      </div>
    );
  }

  if (trigger === "icon") {
    // The card and the menu share one grid cell, so the menu lies over the
    // card yet still counts toward the scene's height. Its top is the card's
    // 8px padding, the first row's 4px, its 36px key and the 4px offset; its
    // end is the card's 8px padding, where the row's key ends. Both are the
    // key at rest, not as the press draws it, as the live menu is placed.
    return (
      <div className="grid w-full max-w-sm">
        <ul className="bevel-panel relative col-start-1 row-start-1 grid self-start bg-card p-2 text-sm [--bevel:var(--bevel-sm)] not-dark:[--bevel-panel-face:var(--card)]">
          {takes.map((take, index) => (
            <li key={take.name} className="flex items-center gap-3 py-1 ps-2">
              <span className="font-medium">{take.name}</span>
              <span className="font-mono text-muted-foreground tabular-nums">
                {take.length}
              </span>
              <span className="ms-auto">
                <Button
                  variant="ghost"
                  size="icon-lg"
                  aria-expanded={index === 0 ? "true" : undefined}
                >
                  <EllipsisIcon aria-hidden="true" className="size-4.5" />
                </Button>
              </span>
            </li>
          ))}
        </ul>
        <div className="relative col-start-1 row-start-1 me-2 justify-self-end pt-13">
          {menu}
        </div>
      </div>
    );
  }

  // The menu starts on the trigger's edge and hangs 4px under its box, the
  // key at rest, as the live menu is placed; the pressed key alone is drawn
  // smaller.
  return (
    <div className="flex flex-col items-start gap-1">
      <Button variant="outline" aria-expanded="true">
        <TriggerLabel />
      </Button>
      {menu}
    </div>
  );
}
