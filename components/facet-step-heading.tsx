import { cn } from "@/lib/utils";

/**
 * The head of a numbered install step on a Facet page, the same on the home
 * page's Install section and a component's manual install: the step's
 * crimson mono numeral, two digits, beside its title in Tektur semibold at
 * 16px, on one baseline. The numeral stays readable to assistive tech: a
 * list styled without markers may not announce its count.
 */
export function FacetStepHeading({
  number,
  title,
  className,
}: {
  number: number;
  title: string;
  className?: string;
}) {
  return (
    <div className={cn("flex items-baseline gap-3", className)}>
      <span className="font-mono text-xs tracking-[0.2em] text-primary">
        {String(number).padStart(2, "0")}
      </span>
      <h3 className="text-base font-semibold">{title}</h3>
    </div>
  );
}
