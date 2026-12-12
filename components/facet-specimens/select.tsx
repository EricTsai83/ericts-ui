import type { ComponentProps, CSSProperties, ReactNode } from "react";
import { CheckIcon, ChevronDownIcon } from "lucide-react";

import { cn } from "@/lib/utils";
import {
  AnnotatedRows,
  Specimen,
  SpecimenRow,
  SpecimenSheet,
} from "@/components/facet-specimens/specimen";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "@/registry/facet/ui/select";

const rates = [
  { value: "44.1", label: "44.1\u00a0kHz" },
  { value: "48", label: "48\u00a0kHz" },
  { value: "96", label: "96\u00a0kHz" },
];

/*
 * Facet Select's recipes, frozen in place: the classes of its trigger and
 * list parts, with the popup's positioning and enter/exit motion left out.
 * The parts' own data attributes (`data-popup-open`, `data-highlighted`,
 * `data-disabled`) turn on their styles.
 */
const trigger =
  "bevel relative flex w-fit items-center justify-between gap-1.5 rounded-none bg-card py-2 pr-2 pl-2.5 text-sm whitespace-nowrap text-card-foreground transition-[color,background-color,border-color,outline-color,box-shadow] duration-100 ease-out outline-none select-none not-dark:[--bevel-face:var(--card)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring focus-visible:outline-solid aria-invalid:outline-2 aria-invalid:outline-offset-1 aria-invalid:outline-destructive aria-invalid:outline-solid aria-invalid:focus-visible:outline-offset-2 aria-invalid:focus-visible:outline-ring data-placeholder:text-muted-foreground data-disabled:pointer-events-none data-disabled:bevel-disabled data-disabled:*:data-[slot=select-icon]:text-current data-popup-open:bevel-pressed data-popup-open:*:data-[slot=select-icon]:rotate-180 data-[size=default]:h-8 data-[size=default]:[--bevel:var(--bevel-sm)] data-[size=sm]:h-7 data-[size=sm]:[--bevel:var(--bevel-xs)] *:data-[slot=select-value]:line-clamp-1 *:data-[slot=select-value]:flex *:data-[slot=select-value]:items-center *:data-[slot=select-value]:gap-1.5 motion-reduce:transition-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4";
const content =
  "bevel-popup relative not-dark:[--bevel-panel-face:var(--popover)] isolate min-w-36 [--bevel:var(--bevel-sm)] overflow-x-hidden overflow-y-auto rounded-none bg-popover text-popover-foreground shadow-md dark:shadow-lg";
const group = "scroll-my-1 p-1";
const label =
  "px-1.5 py-1 font-mono text-xs tracking-[0.06em] text-muted-foreground uppercase";
const item =
  "relative flex w-full cursor-default items-center gap-1.5 rounded-none py-1.5 pr-8 pl-1.5 text-sm outline-hidden select-none focus:bg-accent focus:text-accent-foreground data-disabled:pointer-events-none data-disabled:text-foreground/40 data-disabled:**:text-foreground/40 data-highlighted:bg-accent data-highlighted:text-accent-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 *:[span]:last:flex *:[span]:last:items-center *:[span]:last:gap-2";
const separator =
  "pointer-events-none mx-[calc(var(--bevel,0px)+0.125rem)] my-1 h-0.5 bevel-groove [--bevel-groove-lip:60%]";

function RateSelect({
  defaultValue = "48",
  disabled,
  ...props
}: ComponentProps<typeof SelectTrigger> & { defaultValue?: string | null }) {
  return (
    <Select items={rates} defaultValue={defaultValue} disabled={disabled}>
      <SelectTrigger aria-label="Sample rate" {...props}>
        <SelectValue placeholder="Sample rate" />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>Sample rate</SelectLabel>
          {rates.slice(0, 2).map((rate) => (
            <SelectItem key={rate.value} value={rate.value}>
              {rate.label}
            </SelectItem>
          ))}
        </SelectGroup>
        <SelectSeparator />
        <SelectGroup>
          <SelectLabel>High resolution</SelectLabel>
          <SelectItem value={rates[2].value}>{rates[2].label}</SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}

/** A trigger frozen open: it stays pressed back, like a pressed Button. */
function OpenTrigger({
  children = "48\u00a0kHz",
  className,
  style,
}: {
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <div
      data-slot="select-trigger"
      data-size="default"
      data-popup-open=""
      className={cn(trigger, "w-44", className)}
      style={style}
    >
      <span data-slot="select-value" className="flex flex-1 text-left">
        {children}
      </span>
      <ChevronDownIcon
        data-slot="select-icon"
        aria-hidden="true"
        className="pointer-events-none size-4 text-muted-foreground transition-transform duration-150 ease-out motion-reduce:transition-none"
      />
    </div>
  );
}

function List({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <div data-slot="select-content" className={cn(content, className)}>
      {children}
    </div>
  );
}

function Item({
  selected = false,
  highlighted = false,
  disabled = false,
  children,
}: {
  selected?: boolean;
  highlighted?: boolean;
  disabled?: boolean;
  children: ReactNode;
}) {
  return (
    <div
      data-slot="select-item"
      data-highlighted={highlighted ? "" : undefined}
      data-disabled={disabled ? "" : undefined}
      className={item}
    >
      <span className="flex flex-1 shrink-0 gap-2 whitespace-nowrap">
        {children}
      </span>
      {selected ? (
        <span className="pointer-events-none absolute right-2 flex size-4 items-center justify-center text-current">
          <CheckIcon aria-hidden="true" strokeWidth={2.5} />
        </span>
      ) : null}
    </div>
  );
}

/**
 * How far the chosen row's centre sits into the rate list: the group's 4px,
 * the label's 24px, a 32px row and half the next. Opened over its trigger,
 * the list rises by this less half the 32px trigger, so the 48 kHz row lies
 * on the value.
 */
const chosenRowCentre = "4.75rem";

/**
 * The list as it opens: the chosen rate checked and highlighted.
 * `marksTrigger`, for the list opened over its trigger, names the covered
 * trigger's place the way a row list names its rows: a leader line out
 * from the 48 kHz row to a mono note, rather than a dashed box, which
 * marks a hit area elsewhere on these pages. `leaderClassName` lets a
 * scene drop the note where its column has no room for it.
 */
function RateList({
  marksTrigger = false,
  className,
  leaderClassName,
}: {
  marksTrigger?: boolean;
  className?: string;
  leaderClassName?: string;
}) {
  const list = (
    <List className={className}>
      <div className={group}>
        <div className={label}>Sample rate</div>
        <Item>44.1&nbsp;kHz</Item>
        <Item selected highlighted>
          48&nbsp;kHz
        </Item>
      </div>
      <div className={separator} />
      <div className={group}>
        <div className={label}>High resolution</div>
        <Item>96&nbsp;kHz</Item>
      </div>
    </List>
  );
  if (!marksTrigger) return list;
  return (
    <div className="flex items-start">
      {list}
      <div
        className={cn(
          "flex h-5 -translate-y-1/2 items-center gap-2 ps-2",
          leaderClassName,
        )}
        style={{ marginTop: chosenRowCentre }}
      >
        {/* Half the caption's ink, as the row lists' leaders are. */}
        <span aria-hidden="true" className="h-px w-6 bg-muted-foreground/50" />
        <span className="font-mono text-[0.8125rem] tracking-[0.01em] whitespace-nowrap text-muted-foreground lowercase">
          trigger&apos;s place
        </span>
      </div>
    </div>
  );
}

/**
 * The index's list: bit depth rather than the sample rate the Select page
 * and the home hero show, so the index cell is a scene of its own. The same
 * two groups over a groove, the chosen depth under the pointer.
 */
function BitDepthList({ className }: { className?: string }) {
  return (
    <List className={cn("w-44", className)}>
      <div className={group}>
        <div className={label}>Integer</div>
        <Item>16-bit</Item>
        <Item selected highlighted>
          24-bit
        </Item>
      </div>
      <div className={separator} />
      <div className={group}>
        <div className={label}>Floating point</div>
        <Item>32-bit float</Item>
      </div>
    </List>
  );
}

export default function SelectSpecimens() {
  return (
    <SpecimenSheet>
      <SpecimenRow
        title="Trigger"
        description="A card-faced keycap that stays pressed back while its list is open."
      >
        <Specimen label="placeholder">
          <RateSelect defaultValue={null} className="w-44" />
        </Specimen>
        <Specimen label="rest">
          <RateSelect className="w-44" />
        </Specimen>
        <Specimen label="open" forced>
          <OpenTrigger />
        </Specimen>
      </SpecimenRow>
      <SpecimenRow
        title="Focus & availability"
        description="Focus rings the tile 2px off its edge; disabled powers the key off; invalid rings it in destructive."
      >
        <Specimen label="focus-visible" forced>
          <RateSelect className="w-44 outline-2 outline-offset-2 outline-ring outline-solid" />
        </Specimen>
        <Specimen label="disabled">
          <RateSelect disabled className="w-44" />
        </Specimen>
        <Specimen label="aria-invalid">
          <RateSelect aria-invalid="true" className="w-44" />
        </Specimen>
      </SpecimenRow>
      <SpecimenRow
        title="Sizes"
        align="end"
        description="Small takes the narrowest facets, one step thinner than a Button its height."
      >
        {/* One width, 176px, on one floor: the two differ only in height
            and facet, so the 4px step and the thinner facets read at the
            top edge, where nothing else differs. */}
        <Specimen label="sm · 28px">
          <RateSelect size="sm" className="w-44" />
        </Specimen>
        <Specimen label="default · 32px">
          <RateSelect className="w-44" />
        </Specimen>
      </SpecimenRow>
      <SpecimenRow
        title="List"
        className="[--specimen-gap:3rem]"
        description="It opens over the trigger, the chosen option laid on the value; off that, it drops 4px below."
      >
        {/* Both from the one 176px trigger, each list as wide as the
            trigger at rest, so the two lists are one width and each
            starts on its column line, as the live list does. */}
        <Specimen captionTop label="over trigger" forced>
          <RateList marksTrigger className="w-44" />
        </Specimen>
        {/* Lined up by where the trigger is, not by top edge: dropped
            as far as the chosen row sits into the list beside it less
            half the 32px trigger, so its value and the 48 kHz row laid
            over the other trigger share one line. Stacked on a phone, the
            two no longer sit side by side, so nothing is dropped. */}
        <Specimen captionTop label="below trigger" forced>
          <div className="sm:pt-[calc(4.75rem-1rem)]">
            <FrozenSelect width="w44" />
          </div>
        </Specimen>
      </SpecimenRow>
      <SpecimenRow
        title="Items"
        description="The highlighted option takes the accent; the chosen one carries a check."
        compact
      >
        <AnnotatedRows
          tileClassName={content}
          rowsClassName="w-44"
          rows={[
            { label: "rest", node: <Item>32&nbsp;kHz</Item> },
            {
              label: "highlighted",
              node: <Item highlighted>44.1&nbsp;kHz</Item>,
            },
            { label: "selected", node: <Item selected>48&nbsp;kHz</Item> },
            {
              label: "selected · highlighted",
              node: (
                <Item selected highlighted>
                  88.2&nbsp;kHz
                </Item>
              ),
            },
            { label: "disabled", node: <Item disabled>192&nbsp;kHz</Item> },
          ]}
        />
      </SpecimenRow>
    </SpecimenSheet>
  );
}

/** The two trigger widths; a list is as wide as its trigger at rest. */
const triggerWidth = { w44: "w-44", w52: "w-52" } as const;

/**
 * The rate select frozen open, its list placed from the trigger at rest, as
 * the live list is, while the trigger alone draws the press: as wide as the
 * trigger and starting on its edge, the column line, rather than on the
 * smaller pressed key. Dropped (`over` off), the list hangs 4px below the
 * trigger; over it, as Select opens by default, it rises so the 48 kHz row
 * lies on the value, out of the flow, over whatever sits above the trigger,
 * and a leader out from that row marks the trigger's place it hides.
 */
function FrozenSelect({
  width,
  over = false,
}: {
  width: keyof typeof triggerWidth;
  over?: boolean;
}) {
  if (over) {
    return (
      <div className={cn("relative flex justify-center", triggerWidth[width])}>
        <OpenTrigger className={triggerWidth[width]} />
        {/* The list hides the trigger, and starts on the column line
            over the label; the leader out from the 48 kHz row names the
            trigger's place under it, as the List plate does. The 208px
            list and its 159px leader take 367px; the leader may run into
            the stage's 40px inset but stops 16px or more short of its
            edge, so it shows from a 344px column and is left out where it
            would run off the stage. */}
        <div
          className="absolute start-0 w-max"
          style={{ top: `calc(1rem - ${chosenRowCentre})` }}
        >
          <RateList
            marksTrigger
            className={triggerWidth[width]}
            leaderClassName="hidden @min-[21.5rem]:flex"
          />
        </div>
      </div>
    );
  }
  return (
    <div
      className={cn("flex flex-col items-center gap-1", triggerWidth[width])}
    >
      <OpenTrigger className={triggerWidth[width]} />
      <RateList className={triggerWidth[width]} />
    </div>
  );
}

/**
 * The Select page's lead scene: the field label, the take's readout under
 * it, and the 208px trigger. The live half and the frozen half set the same
 * scene, so they differ only in being live; frozen, the list opens over
 * the trigger as the live one does, covering the label and readout above.
 * `trigger` is the live trigger; without it the scene is frozen open. Its
 * 12px top padding is the room the list rises past the label, and its 80px
 * bottom padding the room the 170px list hangs under the trigger, so both
 * halves start and end on one line and the list never leaves its stage.
 */
export function SelectScene({
  labelId,
  readout,
  trigger,
}: {
  labelId?: string;
  readout: string;
  trigger?: ReactNode;
}) {
  return (
    <div
      className={cn(
        "flex flex-col items-start gap-1.5 pt-3 pb-20 text-sm",
        // Frozen, the scene spans its column, so the list's leader can
        // measure the room beside it.
        !trigger && "@container w-full",
      )}
    >
      <span id={labelId} className="font-medium">
        Sample rate
      </span>
      <span className="font-mono text-xs whitespace-nowrap text-muted-foreground tabular-nums">
        {readout}
      </span>
      {trigger ?? <FrozenSelect width="w52" over />}
    </div>
  );
}

/**
 * A bit-depth Select frozen open, for the index cell: frozen the same way as
 * `FrozenSelect` over its trigger, as Select opens by default and as the
 * page's lead reference shows it, over a scene of its own. It is a settings
 * row inside the cell's 352px measure, set bare on the stage as the Radio
 * Group beside it is: the field's label as wide as its words, the 176px
 * trigger 12px after it, so the open list reads as the label's rather than
 * hanging a column away from it (a 96px label column left ~50px between the
 * words and the tile), label and list centred on the stage as one group,
 * and the list over the trigger, as wide and
 * on its edges, the chosen 24-bit row laid on the value. The list holds the
 * flow, so the stage pads 32px above and below the list itself; the
 * trigger lies under it, as far down as the chosen row's centre sits into
 * the list less half the 32px trigger, and the label sits level with it.
 */
export function OpenBitDepthSelect() {
  const triggerTop = `calc(${chosenRowCentre} - 1rem)`;

  return (
    <div className="flex w-full max-w-[22rem] items-start justify-center gap-3 text-sm">
      <span
        className="flex h-8 shrink-0 items-center font-medium whitespace-nowrap"
        style={{ marginTop: triggerTop }}
      >
        Bit depth
      </span>
      <div className="relative w-44">
        <OpenTrigger className="absolute inset-x-0" style={{ top: triggerTop }}>
          24-bit
        </OpenTrigger>
        <BitDepthList />
      </div>
    </div>
  );
}
