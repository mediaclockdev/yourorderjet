import { Icon } from "@/components/ui/icon";
import { formatPeriod } from "./hours";
import type { SpecialDay } from "./special-day";

const badge = "rounded-full px-2.5 py-0.5 text-xs/4 font-medium tracking-[0.2px]";

export function SpecialDayItem({ day, onDelete }: { day: SpecialDay; onDelete: () => void }) {
  return (
    <li className="flex items-center justify-between gap-3 rounded-3xl border border-line/50 px-4 py-3">
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <h3 className="min-w-0 text-sm/[22px] font-medium wrap-break-word">{day.name}</h3>
          <p
            className={`${badge} ${day.hours ? "bg-leaf-soft font-mono text-leaf-ink" : "bg-alert-soft text-alert"}`}
          >
            {day.hours ? `Opened ${day.hours.open} – ${day.hours.close}` : "Closed"}
          </p>
          <p className={`${badge} bg-track text-muted`}>{day.service}</p>
        </div>
        <p className="mt-1 font-mono text-xs/4 font-medium wrap-break-word text-muted">
          {formatPeriod(day.start, day.end)}
          {day.notes && ` · ${day.notes}`}
        </p>
      </div>
      <button
        type="button"
        aria-label={`Delete ${day.name}, ${formatPeriod(day.start, day.end)}`}
        onClick={onDelete}
        className="grid size-8 shrink-0 place-items-center rounded-full hover:bg-brand-soft"
      >
        <Icon name="trash" height={16} />
      </button>
    </li>
  );
}
