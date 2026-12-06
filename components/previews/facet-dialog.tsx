"use client";

import { FacetButton } from "@/registry/facet/ui/facet-button";
import {
  FacetDialog,
  FacetDialogClose,
  FacetDialogContent,
  FacetDialogDescription,
  FacetDialogFooter,
  FacetDialogHeader,
  FacetDialogTitle,
  FacetDialogTrigger,
} from "@/registry/facet/ui/facet-dialog";
import { FacetInput } from "@/registry/facet/ui/facet-input";

export default function Preview() {
  return (
    <FacetDialog>
      <FacetDialogTrigger render={<FacetButton variant="outline" />}>
        Rename take
      </FacetDialogTrigger>
      <FacetDialogContent>
        <FacetDialogHeader>
          <FacetDialogTitle>Rename take</FacetDialogTitle>
          <FacetDialogDescription>
            The new name shows everywhere this take is used.
          </FacetDialogDescription>
        </FacetDialogHeader>
        <label className="grid gap-1.5 text-sm font-medium">
          Name
          <FacetInput defaultValue="Night drive" />
        </label>
        <FacetDialogFooter>
          <FacetDialogClose render={<FacetButton variant="ghost" />}>
            Cancel
          </FacetDialogClose>
          <FacetDialogClose render={<FacetButton />}>Save</FacetDialogClose>
        </FacetDialogFooter>
      </FacetDialogContent>
    </FacetDialog>
  );
}
