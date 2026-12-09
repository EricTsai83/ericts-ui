import type { ComponentType } from "react";

import AlertSpecimens from "@/components/facet-specimens/alert";
import BadgeSpecimens from "@/components/facet-specimens/badge";
import ButtonSpecimens from "@/components/facet-specimens/button";
import CardSpecimens from "@/components/facet-specimens/card";
import CheckboxSpecimens from "@/components/facet-specimens/checkbox";
import DialogSpecimens from "@/components/facet-specimens/dialog";
import DropdownMenuSpecimens from "@/components/facet-specimens/dropdown-menu";
import InputSpecimens from "@/components/facet-specimens/input";
import KbdSpecimens from "@/components/facet-specimens/kbd";
import PopoverSpecimens from "@/components/facet-specimens/popover";
import RadioGroupSpecimens from "@/components/facet-specimens/radio-group";
import SelectSpecimens from "@/components/facet-specimens/select";
import SeparatorSpecimens from "@/components/facet-specimens/separator";
import SonnerSpecimens from "@/components/facet-specimens/sonner";
import SwitchSpecimens from "@/components/facet-specimens/switch";
import TabsSpecimens from "@/components/facet-specimens/tabs";
import TextareaSpecimens from "@/components/facet-specimens/textarea";
import ToggleSpecimens from "@/components/facet-specimens/toggle";
import ToggleGroupSpecimens from "@/components/facet-specimens/toggle-group";
import TooltipSpecimens from "@/components/facet-specimens/tooltip";

/**
 * The specimen sheet for each Facet item, keyed by registry name. The item
 * page renders the sheet between the demo and the pager; an item without an
 * entry has none.
 */
export const facetSpecimens: Partial<Record<string, ComponentType>> = {
  "facet-alert": AlertSpecimens,
  "facet-badge": BadgeSpecimens,
  "facet-button": ButtonSpecimens,
  "facet-card": CardSpecimens,
  "facet-checkbox": CheckboxSpecimens,
  "facet-dialog": DialogSpecimens,
  "facet-dropdown-menu": DropdownMenuSpecimens,
  "facet-input": InputSpecimens,
  "facet-kbd": KbdSpecimens,
  "facet-popover": PopoverSpecimens,
  "facet-radio-group": RadioGroupSpecimens,
  "facet-select": SelectSpecimens,
  "facet-separator": SeparatorSpecimens,
  "facet-sonner": SonnerSpecimens,
  "facet-switch": SwitchSpecimens,
  "facet-tabs": TabsSpecimens,
  "facet-textarea": TextareaSpecimens,
  "facet-toggle": ToggleSpecimens,
  "facet-toggle-group": ToggleGroupSpecimens,
  "facet-tooltip": TooltipSpecimens,
};
