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
    usage: `import { Button } from "@/components/ui/button";

export function BounceActions() {
  return (
    <div className="flex gap-2">
      <Button variant="ghost">Discard</Button>
      <Button variant="outline">Preview</Button>
      <Button>Export</Button>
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

export function StemToggle() {
  return (
    <label className="flex items-center gap-2 text-sm">
      <Checkbox defaultChecked />
      Vocals
    </label>
  );
}`,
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

export function TakeName() {
  return (
    <label className="grid gap-1.5 text-sm font-medium">
      Take name
      <Input defaultValue="Night drive" />
    </label>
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
    <RadioGroup defaultValue="flac">
      <label className="flex items-center gap-2 text-sm">
        <RadioGroupItem value="wav" /> WAV
      </label>
      <label className="flex items-center gap-2 text-sm">
        <RadioGroupItem value="flac" /> FLAC
      </label>
    </RadioGroup>
  );
}`,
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
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export function SampleRate() {
  return (
    <Select defaultValue="48">
      <SelectTrigger className="w-44">
        <SelectValue />
      </SelectTrigger>
      <SelectContent alignItemWithTrigger={false}>
        <SelectItem value="44.1">44.1 kHz</SelectItem>
        <SelectItem value="48">48 kHz</SelectItem>
      </SelectContent>
    </Select>
  );
}`,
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

export function MonitorSwitch() {
  return (
    <label className="flex items-center gap-3 text-sm">
      <Switch defaultChecked />
      Input monitoring
    </label>
  );
}`,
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
    <label className="grid gap-1.5 text-sm font-medium">
      Note for the mix
      <Textarea placeholder="Bring the vocal up in the chorus." />
    </label>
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
    usage: `import { Repeat } from "lucide-react";

import { Toggle } from "@/components/ui/toggle";

export function LoopToggle() {
  return (
    <Toggle variant="outline" aria-label="Loop">
      <Repeat />
      Loop
    </Toggle>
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
    <ToggleGroup variant="outline" spacing={0} defaultValue={["1/16"]}>
      <ToggleGroupItem value="1/8">1/8</ToggleGroupItem>
      <ToggleGroupItem value="1/16">1/16</ToggleGroupItem>
      <ToggleGroupItem value="1/32">1/32</ToggleGroupItem>
    </ToggleGroup>
  );
}`,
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
    usage: `import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export function SessionTabs() {
  return (
    <Tabs defaultValue="takes">
      <TabsList>
        <TabsTrigger value="takes">Takes</TabsTrigger>
        <TabsTrigger value="mix">Mix</TabsTrigger>
      </TabsList>
      <TabsContent value="takes">Take 7 · 3:42</TabsContent>
      <TabsContent value="mix">Mix bus</TabsContent>
    </Tabs>
  );
}`,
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
    usage: `import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function RenameTake() {
  return (
    <Dialog>
      <DialogTrigger render={<Button variant="outline" />}>Rename</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Rename take</DialogTitle>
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
    usage: `import { EllipsisIcon } from "lucide-react";

import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";

export function TakeMenu() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={<Button variant="ghost" size="icon-sm" aria-label="Options for Take 7" />}
      >
        <EllipsisIcon />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-52">
        <DropdownMenuLabel>Take 7</DropdownMenuLabel>
        <DropdownMenuItem>Rename</DropdownMenuItem>
        <DropdownMenuSub>
          <DropdownMenuSubTrigger>Export as</DropdownMenuSubTrigger>
          <DropdownMenuSubContent>
            <DropdownMenuItem>WAV</DropdownMenuItem>
            <DropdownMenuItem>FLAC</DropdownMenuItem>
          </DropdownMenuSubContent>
        </DropdownMenuSub>
        <DropdownMenuSeparator />
        <DropdownMenuCheckboxItem>Loop playback</DropdownMenuCheckboxItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive">Delete take</DropdownMenuItem>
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
    usage: `import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function ShareTake() {
  return (
    <Popover>
      <PopoverTrigger render={<Button variant="outline" />}>Share</PopoverTrigger>
      <PopoverContent align="end">
        <PopoverHeader>
          <PopoverTitle>Share “Night drive”</PopoverTitle>
          <PopoverDescription>Anyone with the link can listen.</PopoverDescription>
        </PopoverHeader>
        <div className="flex gap-2">
          <Input readOnly value="studio.fm/s/night-drive" aria-label="Share link" />
          <Button className="shrink-0">Copy</Button>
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
    usage: `import { BookmarkIcon } from "lucide-react";

import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Button } from "@/components/ui/button";
import { Kbd } from "@/components/ui/kbd";

export function SaveHint() {
  return (
    <Tooltip>
      <TooltipTrigger render={<Button variant="outline" size="icon" aria-label="Save take" />}>
        <BookmarkIcon />
      </TooltipTrigger>
      <TooltipContent className="flex items-center gap-2">
        Save take
        <Kbd>S</Kbd>
      </TooltipContent>
    </Tooltip>
  );
}`,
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

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

export function ExportFailed() {
  return (
    <Alert variant="destructive">
      <CircleAlert />
      <AlertTitle>Export failed</AlertTitle>
      <AlertDescription>The scratch disk has 12 MB left.</AlertDescription>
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
    usage: `import { Badge } from "@/components/ui/badge";

export function TakeStatus() {
  return (
    <div className="flex gap-2">
      <Badge>Keeper</Badge>
      <Badge variant="secondary">Draft</Badge>
      <Badge variant="destructive">Clipped</Badge>
    </div>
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

export function UndoShortcut() {
  return (
    <KbdGroup>
      <Kbd>⌘</Kbd>
      <Kbd>Z</Kbd>
    </KbdGroup>
  );
}`,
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
    usage: `import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export function SessionCard() {
  return (
    <Card className="w-72">
      <CardHeader>
        <CardTitle>Night drive</CardTitle>
        <CardDescription>12 takes · edited 2 hours ago</CardDescription>
      </CardHeader>
      <CardContent>92 BPM · F minor</CardContent>
    </Card>
  );
}`,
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
    <div className="flex h-4 items-center gap-3 text-sm">
      92 BPM
      <Separator orientation="vertical" />
      F minor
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
