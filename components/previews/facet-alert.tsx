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
    <Alert variant="destructive" className="max-w-md">
      <CircleAlert aria-hidden="true" />
      <AlertTitle>Export failed</AlertTitle>
      <AlertDescription>
        Night drive.wav needs 41.2 MB and the scratch disk has 12 MB left.
      </AlertDescription>
      <AlertAction>
        <Button size="xs" variant="outline">
          Free up space
        </Button>
      </AlertAction>
    </Alert>
  );
}
