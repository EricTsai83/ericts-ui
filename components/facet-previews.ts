import type { ComponentType } from "react";

import FacetAlertPreview from "@/components/previews/facet-alert";
import FacetBadgePreview from "@/components/previews/facet-badge";
import FacetButtonPreview from "@/components/previews/facet-button";
import FacetCardPreview from "@/components/previews/facet-card";
import FacetCheckboxPreview from "@/components/previews/facet-checkbox";
import FacetDialogPreview from "@/components/previews/facet-dialog";
import FacetDropdownMenuPreview from "@/components/previews/facet-dropdown-menu";
import FacetInputPreview from "@/components/previews/facet-input";
import FacetKbdPreview from "@/components/previews/facet-kbd";
import FacetPopoverPreview from "@/components/previews/facet-popover";
import FacetRadioGroupPreview from "@/components/previews/facet-radio-group";
import FacetSelectPreview from "@/components/previews/facet-select";
import FacetSeparatorPreview from "@/components/previews/facet-separator";
import FacetSonnerPreview from "@/components/previews/facet-sonner";
import FacetSwitchPreview from "@/components/previews/facet-switch";
import FacetTabsPreview from "@/components/previews/facet-tabs";
import FacetTextareaPreview from "@/components/previews/facet-textarea";
import FacetTogglePreview from "@/components/previews/facet-toggle";
import FacetToggleGroupPreview from "@/components/previews/facet-toggle-group";
import FacetTooltipPreview from "@/components/previews/facet-tooltip";
import type { RegistryPreviewName } from "@/components/registry-preview-names";

type FacetPreviewName = Extract<RegistryPreviewName, `facet-${string}`>;

/**
 * Facet's live demos, imported statically for the section's server pages.
 *
 * `RegistryPreview` loads a demo with `next/dynamic`, so its code is fetched
 * only once the page that shows it renders in the browser: prefetching a page
 * never reaches it, and a navigation holds the old page on screen until that
 * chunk arrives. Rendered from the server, a demo is a client reference in
 * the page's RSC payload instead, so the in-view prefetch that already
 * fetches a Facet page fetches its demo with it, and the switch to it waits on
 * nothing. The fullscreen `/view` pages keep `RegistryPreview`, which serves
 * every style.
 *
 * Keyed by every `facet-*` preview name, so a Facet demo added to
 * `registry-preview-names.ts` fails to typecheck until it is listed here; an
 * item without a demo has no entry.
 */
export const facetPreviews: Partial<Record<string, ComponentType>> = {
  "facet-alert": FacetAlertPreview,
  "facet-badge": FacetBadgePreview,
  "facet-button": FacetButtonPreview,
  "facet-card": FacetCardPreview,
  "facet-checkbox": FacetCheckboxPreview,
  "facet-dialog": FacetDialogPreview,
  "facet-dropdown-menu": FacetDropdownMenuPreview,
  "facet-input": FacetInputPreview,
  "facet-kbd": FacetKbdPreview,
  "facet-popover": FacetPopoverPreview,
  "facet-radio-group": FacetRadioGroupPreview,
  "facet-select": FacetSelectPreview,
  "facet-separator": FacetSeparatorPreview,
  "facet-sonner": FacetSonnerPreview,
  "facet-switch": FacetSwitchPreview,
  "facet-tabs": FacetTabsPreview,
  "facet-textarea": FacetTextareaPreview,
  "facet-toggle": FacetTogglePreview,
  "facet-toggle-group": FacetToggleGroupPreview,
  "facet-tooltip": FacetTooltipPreview,
} satisfies Record<FacetPreviewName, ComponentType>;
