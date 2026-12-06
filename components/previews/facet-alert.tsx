import { CircleAlert, Info } from "lucide-react";

import {
  FacetAlert,
  FacetAlertDescription,
  FacetAlertTitle,
} from "@/registry/facet/ui/facet-alert";

export default function Preview() {
  return (
    <div className="grid w-full max-w-md gap-3">
      <FacetAlert>
        <Info aria-hidden="true" />
        <FacetAlertTitle>Autosave is on</FacetAlertTitle>
        <FacetAlertDescription>
          Every take is saved the moment you stop recording.
        </FacetAlertDescription>
      </FacetAlert>
      <FacetAlert variant="destructive">
        <CircleAlert aria-hidden="true" />
        <FacetAlertTitle>Export failed</FacetAlertTitle>
        <FacetAlertDescription>
          The disk is full. Free up 2.4 GB and try again.
        </FacetAlertDescription>
      </FacetAlert>
    </div>
  );
}
