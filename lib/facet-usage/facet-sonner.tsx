import { toast } from "sonner";
import { Toaster } from "@/components/ui/sonner";

// app/layout.tsx: mount once.
<Toaster />;

// Anywhere:
toast.success("Night drive.flac exported", {
  description: "24.6 MB, sent to the mix.",
  action: { label: "Undo", onClick: () => {} },
});
