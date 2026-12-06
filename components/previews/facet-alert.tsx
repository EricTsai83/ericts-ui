import { CircleAlert, Info } from "lucide-react";

import { Alert, AlertDescription, AlertTitle } from "@/registry/facet/ui/alert";

export default function Preview() {
  return (
    <div className="grid w-full max-w-md gap-3">
      <Alert>
        <Info aria-hidden="true" />
        <AlertTitle>Autosave is on</AlertTitle>
        <AlertDescription>
          Every take is saved the moment you stop recording.
        </AlertDescription>
      </Alert>
      <Alert variant="destructive">
        <CircleAlert aria-hidden="true" />
        <AlertTitle>Export failed</AlertTitle>
        <AlertDescription>
          The disk is full. Free up 2.4 GB and try again.
        </AlertDescription>
      </Alert>
    </div>
  );
}
