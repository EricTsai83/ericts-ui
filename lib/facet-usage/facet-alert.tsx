import { CircleAlert } from "lucide-react";
import { Alert, AlertAction, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";

export function ExportFailed() {
  return (
    <Alert variant="destructive" className="max-w-md has-data-[slot=alert-action]:pr-3.5">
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
}
