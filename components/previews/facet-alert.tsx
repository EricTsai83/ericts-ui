"use client";

import { CircleAlert } from "lucide-react";

import {
  Alert,
  AlertAction,
  AlertDescription,
  AlertTitle,
} from "@/registry/facet/ui/alert";
import { Button } from "@/registry/facet/ui/button";

export default function Preview() {
  return (
    // The action sits under the text it answers rather than in the corner,
    // so the description runs the tile's full width instead of wrapping
    // short of a corner button.
    <Alert
      variant="destructive"
      className="max-w-md has-data-[slot=alert-action]:pr-3.5"
    >
      <CircleAlert aria-hidden="true" />
      <AlertTitle>Export failed</AlertTitle>
      <AlertDescription>
        Night drive.wav needs 41.2&nbsp;MB and the scratch disk has 12&nbsp;MB
        left.
      </AlertDescription>
      <AlertAction className="static col-start-2 mt-2.5">
        <Button size="xs" variant="outline">
          Free up space
        </Button>
      </AlertAction>
    </Alert>
  );
}
