import { Icon } from "@/components/ui/icon";
import { MenuLink } from "./menu";
import type { Step } from "./steps";

export function StepItem({
  step,
  number,
  active,
  done,
  bullet,
  className,
}: {
  step: Step;
  number?: number;
  active: boolean;
  done: boolean;
  bullet: boolean;
  className: string;
}) {
  if (!step.slug) return <li className="px-3 py-2 font-medium text-muted">{step.label}</li>;

  return (
    <li>
      <MenuLink
        href={`/setup/${step.slug}`}
        aria-current={active ? "step" : undefined}
        className={`flex items-center gap-2.5 rounded-2xl px-3 py-2 ${className} ${
          active ? "bg-brand-soft/60 text-brand" : ""
        }`}
      >
        {bullet && (
          <span
            className={`size-2 shrink-0 rounded-full ${
              active ? "bg-brand" : done ? "bg-leaf" : "border border-outline"
            }`}
          />
        )}
        <span className="flex-1">
          {number && <>{number}. </>}
          {step.label}
          {done && <span className="sr-only"> (completed)</span>}
        </span>
        {(active || done) && <Icon name={active ? "arrow-right" : "check-circle"} />}
      </MenuLink>
    </li>
  );
}
