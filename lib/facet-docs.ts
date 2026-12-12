/**
 * The Usage and API sections of each Facet component page. A Facet component
 * installs over shadcn's file and keeps its exports, so the usage imports
 * from `@/components/ui/*`, exactly as code that already uses the shadcn one
 * does. The API lists only what the file itself adds: its variants and
 * sizes, and the props it gives a default or reads. Every part also takes
 * the props of the Base UI primitive it wraps.
 */
export type FacetApiProp = {
  name: string;
  type: string;
  default?: string;
  /** Prose; a prop, value or variable inside it goes in backticks, set as code. */
  description: string;
};

export type FacetApiPart = {
  part: string;
  /** The Base UI primitive whose props the part also takes. */
  primitive?: string;
  props: FacetApiProp[];
};

export type FacetDoc = {
  usage: string;
  api: FacetApiPart[];
};

const align = (fallback: string): FacetApiProp => ({
  name: "align",
  type: '"start" | "center" | "end"',
  default: fallback,
  description: "Where the popup lines up along the trigger.",
});

const side = (fallback: string): FacetApiProp => ({
  name: "side",
  type: '"top" | "right" | "bottom" | "left"',
  default: fallback,
  description: "Which side of the trigger the popup opens on.",
});

const sideOffset = (fallback: string): FacetApiProp => ({
  name: "sideOffset",
  type: "number",
  default: fallback,
  description: "Gap between the trigger and the popup, in px.",
});

// A part's own facet width: one step of the scale, or "per size" for a
// part whose sizes each cut their own.
const bevel = (fallback: string): FacetApiProp => ({
  name: "bevel",
  type: '"none" | "xs" | "sm" | "md" | "lg"',
  default: fallback === "per size" ? fallback : `"${fallback}"`,
  description:
    "Facet width from the theme's 2 to 5px scale; any other width goes in `[--bevel:…]`.",
});

const pressProps: FacetApiProp[] = [
  {
    name: "ledge",
    type: "number | string",
    default: "0",
    description:
      "Height of the side the tile stands on, in px or any CSS length; the theme's `--bevel-depth`.",
  },
  {
    name: "pressScale",
    type: "number",
    default: "0.94",
    description:
      "How far a press takes the tile back; 1 keeps it in place. The theme's `--bevel-press-scale`.",
  },
];

const toggleVariant: FacetApiProp = {
  name: "variant",
  type: '"default" | "outline"',
  default: '"default"',
  description:
    "Default lies flat and fills when on; outline stands as a raised key and locks in as a well.",
};

const toggleSize: FacetApiProp = {
  name: "size",
  type: '"default" | "sm" | "lg"',
  default: '"default"',
  description: "28, 32 or 36px tall; facets about an eighth of that.",
};

export const facetDocs: Record<string, FacetDoc> = {
  "facet-button": {
    usage: `import { Download } from "lucide-react";

import { Button } from "@/components/ui/button";

export function BounceActions() {
  return (
    <div className="flex w-full max-w-sm flex-wrap items-center gap-2">
      <Button variant="ghost">Discard</Button>
      <Button variant="outline" className="ms-auto">
        Preview
      </Button>
      <Button>
        <Download data-icon="inline-start" />
        Export
      </Button>
    </div>
  );
}`,
    api: [
      {
        part: "Button",
        primitive: "Button",
        props: [
          {
            name: "variant",
            type: '"default" | "secondary" | "outline" | "ghost" | "destructive" | "link"',
            default: '"default"',
            description:
              "Default is the crimson action; destructive the vermilion warning.",
          },
          {
            name: "size",
            type: '"default" | "xs" | "sm" | "lg" | "icon" | "icon-xs" | "icon-sm" | "icon-lg"',
            default: '"default"',
            description:
              "24 to 36px tall; facets about an eighth of that, 2 to 5px.",
          },
          {
            name: "aria-invalid",
            type: "boolean",
            description:
              "Rings the tile in destructive, and any ledge it stands on.",
          },
          bevel("per size"),
          ...pressProps,
        ],
      },
    ],
  },
  "facet-checkbox": {
    usage: `import { Checkbox } from "@/components/ui/checkbox";

export function StemPicker() {
  return (
    <div
      role="group"
      aria-label="Stems to export"
      className="grid w-full max-w-xs gap-3 text-sm"
    >
      {stems.map((stem) => (
        <label key={stem.label} className="flex items-center gap-2.5">
          <Checkbox defaultChecked={stem.checked} />
          <span className="font-medium">{stem.label}</span>
          <span className="ms-auto font-mono text-muted-foreground tabular-nums">
            {stem.size}
          </span>
        </label>
      ))}
    </div>
  );
}

const stems = [
  { label: "Vocals", size: "18.4 MB", checked: true },
  { label: "Guitar", size: "21.7 MB", checked: false },
  { label: "Bass", size: "12.9 MB", checked: false },
  { label: "Drums", size: "34.0 MB", checked: true },
];`,
    api: [
      {
        part: "Checkbox",
        primitive: "Checkbox.Root",
        props: [
          {
            name: "checked",
            type: "boolean",
            description: "Controlled state; pair with `onCheckedChange`.",
          },
          {
            name: "indeterminate",
            type: "boolean",
            default: "false",
            description: "Shows a dash, for a parent of mixed children.",
          },
          {
            name: "aria-invalid",
            type: "boolean",
            description: "Rings the well in destructive.",
          },
          bevel("xs"),
        ],
      },
    ],
  },
  "facet-input": {
    usage: `import { Input } from "@/components/ui/input";

export function TakeFields() {
  return (
    <div className="grid w-full max-w-sm gap-3 text-sm sm:grid-cols-[minmax(0,1fr)_7rem]">
      <label className="grid gap-1.5 font-medium">
        Take name
        <Input defaultValue="Night drive" />
      </label>
      <label className="grid gap-1.5 font-medium">
        Take
        <Input
          type="number"
          min={1}
          defaultValue={7}
          className="font-mono tabular-nums"
        />
      </label>
      <label className="grid gap-1.5 font-medium sm:col-span-2">
        Folder
        <Input defaultValue="Bounces / Night drive" />
      </label>
    </div>
  );
}`,
    api: [
      {
        part: "Input",
        primitive: "Input",
        props: [
          {
            name: "type",
            type: "string",
            description: "Passed to the native input.",
          },
          {
            name: "aria-invalid",
            type: "boolean",
            description: "Rings the well in destructive.",
          },
          bevel("sm"),
        ],
      },
    ],
  },
  "facet-radio-group": {
    usage: `import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

export function FormatChoice() {
  return (
    <div className="grid w-full max-w-xs gap-3 text-sm">
      <span id="format-label" className="font-medium">
        Export “Night drive” as
      </span>
      <RadioGroup
        defaultValue="flac"
        aria-labelledby="format-label"
        className="gap-3"
      >
        {formats.map((format) => (
          <label key={format.value} className="flex items-center gap-2.5">
            <RadioGroupItem value={format.value} />
            <span className="font-medium">{format.label}</span>
            <span className="text-muted-foreground">{format.detail}</span>
            <span className="ms-auto font-mono text-muted-foreground tabular-nums">
              {format.size}
            </span>
          </label>
        ))}
      </RadioGroup>
    </div>
  );
}

const formats = [
  { value: "wav", label: "WAV", detail: "Lossless", size: "41.2 MB" },
  {
    value: "flac",
    label: "FLAC",
    detail: "Lossless, compressed",
    size: "24.6 MB",
  },
  { value: "mp3", label: "MP3", detail: "320 kbps", size: "8.4 MB" },
  { value: "opus", label: "OPUS", detail: "160 kbps", size: "4.2 MB" },
];`,
    api: [
      {
        part: "RadioGroup",
        primitive: "RadioGroup",
        props: [
          {
            name: "value",
            type: "string",
            description: "Controlled value; pair with `onValueChange`.",
          },
        ],
      },
      {
        part: "RadioGroupItem",
        primitive: "Radio.Root",
        props: [
          {
            name: "value",
            type: "string",
            description: "The value the group takes when this is chosen.",
          },
          bevel("xs"),
        ],
      },
    ],
  },
  "facet-select": {
    usage: `import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export function SampleRate() {
  return (
    <Select items={rates} defaultValue="48">
      <SelectTrigger className="w-44" aria-label="Sample rate">
        <SelectValue />
      </SelectTrigger>
      <SelectContent alignItemWithTrigger={false}>
        <SelectGroup>
          <SelectLabel>Sample rate</SelectLabel>
          <SelectItem value="44.1">44.1 kHz</SelectItem>
          <SelectItem value="48">48 kHz</SelectItem>
        </SelectGroup>
        <SelectSeparator />
        <SelectGroup>
          <SelectLabel>High resolution</SelectLabel>
          <SelectItem value="96">96 kHz</SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}

const rates = [
  { value: "44.1", label: "44.1 kHz" },
  { value: "48", label: "48 kHz" },
  { value: "96", label: "96 kHz" },
];`,
    api: [
      {
        part: "SelectTrigger",
        primitive: "Select.Trigger",
        props: [
          {
            name: "size",
            type: '"default" | "sm"',
            default: '"default"',
            description: "32 or 28px tall.",
          },
          bevel("per size"),
          ...pressProps,
        ],
      },
      {
        part: "SelectContent",
        primitive: "Select.Popup",
        props: [
          {
            name: "alignItemWithTrigger",
            type: "boolean",
            default: "true",
            description:
              "Opens over the trigger with the chosen item on it; `false` opens below.",
          },
          side('"bottom"'),
          sideOffset("4"),
          align('"center"'),
          bevel("sm"),
        ],
      },
    ],
  },
  "facet-switch": {
    usage: `import { Switch } from "@/components/ui/switch";

export function MicSettings() {
  return (
    <div className="grid w-full max-w-xs gap-3 text-sm">
      {settings.map((setting) => (
        <label key={setting.label} className="flex items-center gap-2">
          {setting.label}
          {setting.detail ? (
            <span className="font-mono text-muted-foreground tabular-nums">
              {setting.detail}
            </span>
          ) : null}
          <Switch defaultChecked={setting.checked} className="ms-auto" />
        </label>
      ))}
    </div>
  );
}

const settings = [
  { label: "Input monitoring", checked: true },
  { label: "Phantom power", detail: "48 V", checked: true },
  { label: "Low cut", detail: "80 Hz", checked: false },
];`,
    api: [
      {
        part: "Switch",
        primitive: "Switch.Root",
        props: [
          {
            name: "size",
            type: '"default" | "sm"',
            default: '"default"',
            description: "The track's size; `sm` for dense rows.",
          },
          {
            name: "checked",
            type: "boolean",
            description: "Controlled state; pair with `onCheckedChange`.",
          },
          bevel("xs"),
        ],
      },
    ],
  },
  "facet-textarea": {
    usage: `import { Textarea } from "@/components/ui/textarea";

export function MixNote() {
  return (
    <div className="grid w-full max-w-sm gap-1.5 text-sm">
      <label htmlFor="mix-note" className="font-medium">
        Note for the mix
      </label>
      <Textarea
        id="mix-note"
        defaultValue="Bring the vocal up in the second chorus."
        maxLength={140}
        aria-describedby="mix-note-hint"
      />
      <p id="mix-note-hint" className="text-xs text-muted-foreground">
        Pinned to 1:12 in Take 7 for Maya and Theo.
      </p>
    </div>
  );
}`,
    api: [
      {
        part: "Textarea",
        props: [
          {
            name: "aria-invalid",
            type: "boolean",
            description: "Rings the well in destructive.",
          },
          bevel("sm"),
        ],
      },
    ],
  },
  "facet-toggle": {
    usage: `import { Headphones, Metronome, Repeat } from "lucide-react";

import { Toggle } from "@/components/ui/toggle";

export function TransportToggles() {
  return (
    <div
      role="group"
      aria-label="Transport"
      className="flex items-center gap-2"
    >
      <Toggle variant="outline" defaultPressed>
        <Repeat data-icon="inline-start" />
        Loop
      </Toggle>
      <Toggle variant="outline">
        <Metronome data-icon="inline-start" />
        Click
      </Toggle>
      <Toggle variant="outline">
        <Headphones data-icon="inline-start" />
        Monitor
      </Toggle>
    </div>
  );
}`,
    api: [
      {
        part: "Toggle",
        primitive: "Toggle",
        props: [
          toggleVariant,
          toggleSize,
          {
            name: "pressed",
            type: "boolean",
            description: "Controlled state; pair with `onPressedChange`.",
          },
          bevel("per size"),
          ...pressProps,
        ],
      },
    ],
  },
  "facet-toggle-group": {
    usage: `import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

export function GridSnap() {
  return (
    <div className="grid w-full max-w-xs gap-1.5 text-sm">
      <span id="snap-label" className="font-medium">
        Snap to grid
      </span>
      <ToggleGroup
        variant="outline"
        spacing={0}
        defaultValue={["1/16"]}
        aria-labelledby="snap-label"
        className="w-full"
      >
        {grids.map((grid) => (
          <ToggleGroupItem key={grid} value={grid} className="flex-1">
            {grid}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
    </div>
  );
}

const grids = ["1/4", "1/8", "1/16", "1/32"];`,
    api: [
      {
        part: "ToggleGroup",
        primitive: "ToggleGroup",
        props: [
          toggleVariant,
          toggleSize,
          {
            name: "spacing",
            type: "number",
            default: "2",
            description:
              "Gap between items; 0 sets them as interlocked keys in a tray.",
          },
          {
            name: "orientation",
            type: '"horizontal" | "vertical"',
            default: '"horizontal"',
            description: "The axis the items run along.",
          },
          {
            name: "multiple",
            type: "boolean",
            default: "false",
            description: "Lets more than one item stay pressed.",
          },
          bevel("xs"),
        ],
      },
      {
        part: "ToggleGroupItem",
        primitive: "Toggle",
        props: [
          {
            name: "value",
            type: "string",
            description: "The value the group holds while this is pressed.",
          },
          bevel("per size"),
          ...pressProps,
        ],
      },
    ],
  },
  "facet-tabs": {
    usage: `import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export function SessionTabs() {
  return (
    <Card className="w-full max-w-xs gap-3">
      <CardHeader>
        <CardTitle>Night drive</CardTitle>
        <CardDescription>Session · 3 takes</CardDescription>
      </CardHeader>
      <Tabs defaultValue="takes" className="gap-3">
        <TabsList aria-label="Night drive" className="mx-4 w-auto">
          <TabsTrigger value="takes">Takes</TabsTrigger>
          <TabsTrigger value="mix">Mix</TabsTrigger>
          <TabsTrigger value="notes">Notes</TabsTrigger>
        </TabsList>
        <CardContent className="h-19">
          <TabsContent value="takes">
            <ul className="grid gap-2">
              {takes.map((take) => (
                <li key={take.name} className="flex justify-between gap-4">
                  <span className="font-medium">{take.name}</span>
                  <span className="font-mono text-muted-foreground tabular-nums">
                    {take.length}
                  </span>
                </li>
              ))}
            </ul>
          </TabsContent>
          <TabsContent value="mix">
            <dl className="grid gap-2">
              {mix.map(([term, value]) => (
                <div key={term} className="flex justify-between gap-4">
                  <dt className="text-muted-foreground">{term}</dt>
                  <dd className="font-mono tabular-nums">{value}</dd>
                </div>
              ))}
            </dl>
          </TabsContent>
          <TabsContent value="notes" className="text-muted-foreground">
            Bring the vocal up in the second chorus and leave the room mics dry.
            — Maya
          </TabsContent>
        </CardContent>
      </Tabs>
    </Card>
  );
}

const takes = [
  { name: "Take 7", length: "3:42" },
  { name: "Take 6", length: "3:39" },
  { name: "Take 5", length: "0:48" },
];

const mix = [
  ["Loudness", "-14 LUFS"],
  ["Peak", "-1.0 dBTP"],
  ["Bounced", "2h ago"],
];`,
    api: [
      {
        part: "Tabs",
        primitive: "Tabs.Root",
        props: [
          {
            name: "orientation",
            type: '"horizontal" | "vertical"',
            default: '"horizontal"',
            description: "Lays the list out in a row or a column.",
          },
        ],
      },
      {
        part: "TabsList",
        primitive: "Tabs.List",
        props: [
          {
            name: "variant",
            type: '"default" | "line"',
            default: '"default"',
            description:
              "Default is a sunk track with a raised tab; line is a flat rail.",
          },
          {
            name: "activateOnFocus",
            type: "boolean",
            default: "true",
            description: "Arrow keys select a tab as they move to it.",
          },
          bevel("xs"),
        ],
      },
    ],
  },
  "facet-dialog": {
    usage: `import { Button } from "@/components/ui/button";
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
    <Dialog>
      <DialogTrigger render={<Button variant="outline" size="sm" />}>
        Rename
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Rename take</DialogTitle>
          <DialogDescription>
            The new name shows everywhere this take is used.
          </DialogDescription>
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
  );
}`,
    api: [
      {
        part: "DialogContent",
        primitive: "Dialog.Popup",
        props: [
          {
            name: "showCloseButton",
            type: "boolean",
            default: "true",
            description: "Sets a ghost close button in the corner.",
          },
          bevel("md"),
        ],
      },
      {
        part: "DialogFooter",
        props: [
          {
            name: "showCloseButton",
            type: "boolean",
            default: "false",
            description: "Adds an outline Close button to the tray.",
          },
        ],
      },
    ],
  },
  "facet-dropdown-menu": {
    usage: `import {
  CopyIcon,
  DownloadIcon,
  EllipsisIcon,
  PencilIcon,
  RepeatIcon,
  TrashIcon,
} from "lucide-react";

import { Button } from "@/components/ui/button";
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
} from "@/components/ui/dropdown-menu";

export function TakeMenu() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            variant="ghost"
            size="icon-lg"
            aria-label="Options for Take 7"
          />
        }
      >
        <EllipsisIcon className="size-4.5" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-52">
        <DropdownMenuGroup>
          <DropdownMenuLabel>Take 7</DropdownMenuLabel>
          <DropdownMenuItem>
            <PencilIcon />
            Rename
            <DropdownMenuShortcut>R</DropdownMenuShortcut>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <CopyIcon />
            Duplicate
            <DropdownMenuShortcut>⌘D</DropdownMenuShortcut>
          </DropdownMenuItem>
          <DropdownMenuSub>
            <DropdownMenuSubTrigger>
              <DownloadIcon />
              Export as
            </DropdownMenuSubTrigger>
            <DropdownMenuSubContent>
              <DropdownMenuRadioGroup defaultValue="flac">
                <DropdownMenuRadioItem value="wav">WAV</DropdownMenuRadioItem>
                <DropdownMenuRadioItem value="flac">FLAC</DropdownMenuRadioItem>
                <DropdownMenuRadioItem value="mp3">MP3</DropdownMenuRadioItem>
              </DropdownMenuRadioGroup>
            </DropdownMenuSubContent>
          </DropdownMenuSub>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuCheckboxItem>
          <RepeatIcon />
          Loop playback
        </DropdownMenuCheckboxItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive">
          <TrashIcon />
          Delete take
          <DropdownMenuShortcut>⌫</DropdownMenuShortcut>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}`,
    api: [
      {
        part: "DropdownMenuContent",
        primitive: "Menu.Popup",
        props: [
          align('"start"'),
          side('"bottom"'),
          sideOffset("4"),
          bevel("sm"),
        ],
      },
      {
        part: "DropdownMenuItem",
        primitive: "Menu.Item",
        props: [
          {
            name: "variant",
            type: '"default" | "destructive"',
            default: '"default"',
            description:
              "`destructive` sets the label and icon in destructive.",
          },
          {
            name: "inset",
            type: "boolean",
            description: "Indents the label to line up with checked rows.",
          },
        ],
      },
    ],
  },
  "facet-popover": {
    usage: `import { Share2Icon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover";

export function ShareTake() {
  return (
    <Popover>
      <PopoverTrigger render={<Button variant="outline" />}>
        <Share2Icon data-icon="inline-start" />
        Share
      </PopoverTrigger>
      <PopoverContent align="end">
        <PopoverHeader>
          <PopoverTitle>Share “Night drive”</PopoverTitle>
          <PopoverDescription>
            Anyone with the link can listen to the latest mix.
          </PopoverDescription>
        </PopoverHeader>
        <div className="flex gap-2">
          <Input
            readOnly
            value="studio.fm/s/night-drive"
            aria-label="Share link"
          />
          <Button className="w-18 shrink-0">Copy</Button>
        </div>
      </PopoverContent>
    </Popover>
  );
}`,
    api: [
      {
        part: "PopoverContent",
        primitive: "Popover.Popup",
        props: [
          align('"center"'),
          side('"bottom"'),
          sideOffset("6"),
          bevel("sm"),
        ],
      },
    ],
  },
  "facet-sonner": {
    usage: `// app/layout.tsx: mount once.
import { Toaster } from "@/components/ui/sonner";

// Anywhere:
import { toast } from "sonner";

toast.success("Night drive.flac exported", {
  description: "24.6 MB, sent to the mix.",
  action: { label: "Undo", onClick: () => {} },
});`,
    api: [
      {
        part: "Toaster",
        props: [
          {
            name: "toastOptions",
            type: "ToasterProps['toastOptions']",
            description:
              "Merged over Facet's `classNames`, so a part can be restyled alone.",
          },
          bevel("sm"),
        ],
      },
    ],
  },
  "facet-tooltip": {
    usage: `import { CircleIcon, PlayIcon, SkipBackIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Kbd } from "@/components/ui/kbd";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

export function TransportKeys() {
  return (
    <div className="flex items-center gap-2">
      {controls.map(
        ({ label, shortcut, icon: Icon, primary, iconClassName }) => (
          <Tooltip key={label}>
            <TooltipTrigger
              render={
                <Button
                  variant={primary ? "default" : "outline"}
                  size="icon"
                  aria-label={label}
                />
              }
            >
              <Icon className={iconClassName} />
            </TooltipTrigger>
            <TooltipContent className="flex items-center gap-2">
              {label}
              <Kbd>{shortcut}</Kbd>
            </TooltipContent>
          </Tooltip>
        ),
      )}
    </div>
  );
}

const controls = [
  { label: "Back to start", shortcut: "Home", icon: SkipBackIcon },
  { label: "Play", shortcut: "Space", icon: PlayIcon, primary: true },
  {
    label: "Record",
    shortcut: "R",
    icon: CircleIcon,
    iconClassName: "size-3 fill-current",
  },
];`,
    api: [
      {
        part: "TooltipProvider",
        primitive: "Tooltip.Provider",
        props: [
          {
            name: "delay",
            type: "number",
            default: "300",
            description: "How long a hover waits before opening, in ms.",
          },
        ],
      },
      {
        part: "TooltipContent",
        primitive: "Tooltip.Popup",
        props: [side('"top"'), sideOffset("6"), align('"center"'), bevel("xs")],
      },
    ],
  },
  "facet-alert": {
    usage: `import { CircleAlert } from "lucide-react";

import {
  Alert,
  AlertAction,
  AlertDescription,
  AlertTitle,
} from "@/components/ui/alert";
import { Button } from "@/components/ui/button";

export function ExportFailed() {
  return (
    <Alert
      variant="destructive"
      className="max-w-md has-data-[slot=alert-action]:pr-3.5"
    >
      <CircleAlert />
      <AlertTitle>Export failed</AlertTitle>
      <AlertDescription>
        Night drive.wav needs 41.2 MB and the scratch disk has 12 MB left.
      </AlertDescription>
      <AlertAction className="static col-start-2 mt-2.5">
        <Button size="xs" variant="outline">
          Free up space
        </Button>
      </AlertAction>
    </Alert>
  );
}`,
    api: [
      {
        part: "Alert",
        props: [
          {
            name: "variant",
            type: '"default" | "destructive"',
            default: '"default"',
            description:
              "Destructive colors the title and icon, never the body text.",
          },
          bevel("sm"),
        ],
      },
    ],
  },
  "facet-badge": {
    usage: `import { CircleCheck } from "lucide-react";

import { Badge } from "@/components/ui/badge";

export function TakeStatus() {
  return (
    <ul className="grid grid-cols-[auto_auto_auto] items-center gap-x-5 gap-y-3 text-sm">
      <li className="col-span-3 grid grid-cols-subgrid items-center">
        <span className="font-medium">Take 7</span>
        <span className="font-mono text-muted-foreground tabular-nums">
          3:42
        </span>
        <Badge className="justify-self-end">
          <CircleCheck data-icon="inline-start" />
          Keeper
        </Badge>
      </li>
      <li className="col-span-3 grid grid-cols-subgrid items-center">
        <span className="font-medium">Take 6</span>
        <span className="font-mono text-muted-foreground tabular-nums">
          3:39
        </span>
        <Badge variant="secondary" className="justify-self-end">
          Draft
        </Badge>
      </li>
      <li className="col-span-3 grid grid-cols-subgrid items-center">
        <span className="font-medium">Take 5</span>
        <span className="font-mono text-muted-foreground tabular-nums">
          0:48
        </span>
        <Badge variant="destructive" className="justify-self-end">
          Clipped
        </Badge>
      </li>
    </ul>
  );
}`,
    api: [
      {
        part: "Badge",
        primitive: "useRender",
        props: [
          {
            name: "variant",
            type: '"default" | "secondary" | "destructive" | "outline" | "ghost" | "link"',
            default: '"default"',
            description: "Solid variants stand on the narrow facets.",
          },
          {
            name: "render",
            type: "ReactElement",
            description: "Renders as another element, such as a link.",
          },
          bevel("xs"),
        ],
      },
    ],
  },
  "facet-kbd": {
    usage: `import { Kbd, KbdGroup } from "@/components/ui/kbd";

export function ShortcutList() {
  return (
    <dl className="grid w-full max-w-60 gap-2.5 text-sm">
      {shortcuts.map((shortcut) => (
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
  );
}

const shortcuts = [
  { label: "Play / stop", keys: ["Space"] },
  { label: "Record", keys: ["R"] },
  { label: "Loop selection", keys: ["L"] },
  { label: "Undo take", keys: ["⌘", "Z"] },
];`,
    api: [
      {
        part: "Kbd",
        props: [
          {
            name: "children",
            type: "ReactNode",
            description: "A key name, a symbol or an icon.",
          },
          bevel("xs"),
        ],
      },
      {
        part: "KbdGroup",
        props: [
          {
            name: "children",
            type: "ReactNode",
            description: "Keys pressed together, set side by side.",
          },
        ],
      },
    ],
  },
  "facet-card": {
    usage: `import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export function SessionCard() {
  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>Night drive</CardTitle>
        <CardDescription>12 takes · edited 2 hours ago</CardDescription>
        <CardAction>
          <Badge variant="secondary">Mixing</Badge>
        </CardAction>
      </CardHeader>
      <CardContent>
        <dl className="grid grid-cols-3 gap-2">
          {details.map(([term, value]) => (
            <div key={term} className="grid gap-0.5">
              <dt className="text-xs text-muted-foreground">{term}</dt>
              <dd className="font-mono tabular-nums">{value}</dd>
            </div>
          ))}
        </dl>
      </CardContent>
      <CardFooter className="justify-between gap-4">
        <p className="font-mono text-xs text-muted-foreground">
          Last bounce · 2h ago
        </p>
        <Button size="sm">Open session</Button>
      </CardFooter>
    </Card>
  );
}

const details = [
  ["Tempo", "92 BPM"],
  ["Key", "F minor"],
  ["Rate", "48 kHz"],
];`,
    api: [
      {
        part: "Card",
        props: [
          {
            name: "size",
            type: '"default" | "sm"',
            default: '"default"',
            description: "`sm` tightens the gaps and padding.",
          },
          bevel("sm"),
        ],
      },
    ],
  },
  "facet-separator": {
    usage: `import { Separator } from "@/components/ui/separator";

export function TakeMeta() {
  return (
    <div className="grid w-full max-w-xs gap-4 text-sm">
      <div className="grid gap-1">
        <p className="font-medium">Night drive</p>
        <p className="text-muted-foreground">Take 7 · recorded by Maya</p>
      </div>
      <Separator />
      <div className="flex h-5 items-center gap-4 font-mono text-muted-foreground tabular-nums">
        <span>92 BPM</span>
        <Separator orientation="vertical" />
        <span>F minor</span>
        <Separator orientation="vertical" />
        <span>48 kHz</span>
      </div>
    </div>
  );
}`,
    api: [
      {
        part: "Separator",
        primitive: "Separator",
        props: [
          {
            name: "orientation",
            type: '"horizontal" | "vertical"',
            default: '"horizontal"',
            description: "The direction the groove runs.",
          },
        ],
      },
    ],
  },
};
