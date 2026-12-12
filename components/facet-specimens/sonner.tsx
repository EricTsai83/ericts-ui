import type { ReactNode } from "react";
import {
  CircleCheckIcon,
  InfoIcon,
  Loader2Icon,
  OctagonXIcon,
  TriangleAlertIcon,
} from "lucide-react";

import { cn } from "@/lib/utils";
import {
  Specimen,
  SpecimenRow,
  SpecimenSheet,
} from "@/components/facet-specimens/specimen";
import { buttonVariants } from "@/registry/facet/ui/button";

/*
 * Facet Toaster's toast recipe, frozen in place: the `toastOptions`
 * classNames of each part, laid out as Sonner lays them. Sonner sizes a
 * toast from its `--width` (356px); here it is fixed at the nearest step,
 * since there is no toaster to set it, and capped by the viewport so a phone's
 * plate (page gutter, border and padding: 82px in all) holds it, as Sonner
 * narrows a toast to the screen. A plate sizes its parts by their min-content,
 * so a percentage cap would not hold.
 */
const classNames = {
  toast:
    "bevel-popup relative not-dark:[--bevel-panel-face:var(--popover)] flex w-[min(22rem,calc(100vw-5.125rem))] [--bevel:var(--bevel-sm)] items-start gap-2.5 rounded-none bg-popover p-3.5 font-sans text-sm text-popover-foreground shadow-md dark:shadow-lg",
  content: "flex flex-1 flex-col gap-0.5",
  title: "font-medium",
  description:
    "leading-normal font-stretch-[92%] text-pretty text-muted-foreground",
  icon: "mt-0.5 flex size-4 shrink-0 items-center justify-center",
  actionButton: cn(buttonVariants({ size: "xs" }), "self-center"),
  cancelButton: cn(
    buttonVariants({ variant: "ghost", size: "xs" }),
    "self-center",
  ),
};

/** The icons Facet Toaster sets for each toast type. */
const icons = {
  success: <CircleCheckIcon className="size-4" />,
  info: <InfoIcon className="size-4" />,
  warning: <TriangleAlertIcon className="size-4" />,
  error: <OctagonXIcon className="size-4 text-destructive" />,
  loading: (
    <Loader2Icon className="size-4 animate-spin motion-reduce:animate-none" />
  ),
};

function Toast({
  icon,
  title,
  description,
  action,
  cancel,
}: {
  icon?: ReactNode;
  title: string;
  description?: string;
  action?: string;
  cancel?: string;
}) {
  return (
    <div data-slot="toast" className={classNames.toast}>
      {icon ? <div className={classNames.icon}>{icon}</div> : null}
      <div className={classNames.content}>
        <div className={classNames.title}>{title}</div>
        {description ? (
          <div className={classNames.description}>{description}</div>
        ) : null}
      </div>
      {cancel ? (
        <button type="button" className={classNames.cancelButton}>
          {cancel}
        </button>
      ) : null}
      {action ? (
        <button type="button" className={classNames.actionButton}>
          {action}
        </button>
      ) : null}
    </div>
  );
}

export default function SonnerSpecimens() {
  return (
    <SpecimenSheet columns={2}>
      <SpecimenRow
        title="Types"
        description="A raised tile with a drop shadow; an error marks only its icon, like Facet Alert."
      >
        <Specimen label="default" forced>
          <Toast title="Take renamed" description="Night drive 2" />
        </Specimen>
        <Specimen label="success" forced>
          <Toast
            icon={icons.success}
            title="Night drive.flac exported"
            description="24.6&nbsp;MB, sent to the mix."
          />
        </Specimen>
        <Specimen label="info" forced>
          <Toast
            icon={icons.info}
            title="Autosave is on"
            description="Every take is saved when you stop."
          />
        </Specimen>
        <Specimen label="warning" forced>
          <Toast
            icon={icons.warning}
            title="Input is clipping"
            description="Lower the gain on channel 1."
          />
        </Specimen>
        <Specimen label="error" forced>
          <Toast
            icon={icons.error}
            title="Export failed"
            description="The disk is full. Free up 2.4&nbsp;GB and try again."
          />
        </Specimen>
        <Specimen label="loading" forced>
          <Toast icon={icons.loading} title="Exporting Night drive.flac" />
        </Specimen>
      </SpecimenRow>
      <SpecimenRow
        title="Actions"
        description="Actions are extra-small Facet Buttons: solid for the action, ghost for cancel."
      >
        <Specimen label="action" forced>
          <Toast
            icon={icons.success}
            title="Night drive.flac exported"
            description="24.6&nbsp;MB, sent to the mix."
            action="Undo"
          />
        </Specimen>
        <Specimen label="cancel" forced>
          <Toast
            icon={icons.success}
            title="Night drive.flac exported"
            description="24.6&nbsp;MB, sent to the mix."
            cancel="Dismiss"
          />
        </Specimen>
        <Specimen label="action · cancel" forced>
          <Toast
            icon={icons.success}
            title="Night drive.flac exported"
            description="24.6&nbsp;MB, sent to the mix."
            cancel="Dismiss"
            action="Undo"
          />
        </Specimen>
      </SpecimenRow>
    </SpecimenSheet>
  );
}

/**
 * Three toasts as Sonner stacks them, the newest in front. The two behind
 * show only their upper edges, each a step smaller, so the stack reads as
 * tiles rather than as text cut off; their labels are hidden, as Sonner's
 * own collapsed stack hides them.
 */
export function OpenToasts() {
  const back =
    "absolute inset-x-0 origin-top [&_[data-slot=toast]>*]:invisible";

  return (
    <div className="relative pt-5">
      <div className={cn(back, "top-0 scale-[0.9]")}>
        <Toast title="Take renamed" description="Night drive 2" />
      </div>
      <div className={cn(back, "top-2.5 scale-[0.95]")}>
        <Toast title="Take renamed" description="Night drive 2" />
      </div>
      <div className="relative">
        <Toast
          icon={icons.success}
          title="Night drive.flac exported"
          description="24.6&nbsp;MB, sent to the mix."
        />
      </div>
    </div>
  );
}
