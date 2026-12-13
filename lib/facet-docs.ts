/**
 * The API section of each Facet component page; its Usage example is a file
 * of its own, `lib/facet-usage/<item>.tsx`. A Facet component installs over
 * shadcn's file and keeps its exports, so the usage imports from
 * `@/components/ui/*`, exactly as code that already uses the shadcn one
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
    "Default lies flat and fills when on; outline stands as a raised key and stays pressed down when on.",
};

const toggleSize: FacetApiProp = {
  name: "size",
  type: '"default" | "sm" | "lg"',
  default: '"default"',
  description: "28, 32 or 36px tall; facets about an eighth of that.",
};

export const facetDocs: Record<string, FacetDoc> = {
  "facet-button": {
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
              "Default is a tray of raised keys, the chosen one pressed down; line is a flat rail.",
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
