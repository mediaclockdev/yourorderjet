import { Fragment, type Ref, useRef, useState, useSyncExternalStore } from "react";
import { flushSync } from "react-dom";
import { Icon } from "@/components/ui/icon";
import { useStepState, useTimezone } from "../../use-step-state";
import { formatDays, formatHours, groupDays, type Hours, type Schedule, usualHours } from "./hours";
import { HoursEditor } from "./hours-editor";

const everyDay: Schedule = Array(7).fill(usualHours);
const noSubscription = () => () => {};

// Changes with daylight saving, so it is read in the browser and left out of the prerendered page.
function useZoneAbbreviation(timeZone: string) {
  return useSyncExternalStore(
    noSubscription,
    () =>
      new Intl.DateTimeFormat("en-AU", { timeZone, timeZoneName: "short" })
        .formatToParts()
        .find((part) => part.type === "timeZoneName")?.value ?? "",
    () => "",
  );
}

/** `editorRef` is set while a row is being edited. */
export function WeeklyHours({ editorRef }: { editorRef: Ref<HTMLFormElement> }) {
  const [schedule, setSchedule] = useStepState("hours.schedule", everyDay);
  const [timezone] = useTimezone();
  const abbreviation = useZoneAbbreviation(timezone);
  // The first day of the row being edited.
  const [editing, setEditing] = useState<number | null>(0);
  const list = useRef<HTMLDivElement>(null);

  function close(day: number) {
    flushSync(() => setEditing(null));
    list.current?.querySelector<HTMLElement>(`[data-days~="${day}"]`)?.focus();
  }

  function save(row: number[], days: number[], hours: Hours) {
    setSchedule(
      schedule.map((current, day) => (days.includes(day) ? hours : row.includes(day) ? null : current)),
    );
    close(row[0]);
  }

  return (
    <section aria-labelledby="weekly-hours">
      <div className="flex flex-wrap items-center justify-between gap-x-4">
        <h2 id="weekly-hours" className="text-base/6 font-semibold">
          Opening hours
        </h2>
        <p className="text-xs/4 font-medium tracking-[0.2px] text-muted">
          {timezone}
          {abbreviation && ` (${abbreviation})`}
        </p>
      </div>
      <div ref={list} className="mt-3 space-y-3">
        {groupDays(schedule).map(({ days, hours }) => {
          const open = editing === days[0];
          return (
            <Fragment key={days.join()}>
              <div className="flex items-center justify-between gap-3 rounded-3xl border border-line/50 bg-sand/40 px-4 py-2.5">
                <div className="flex min-w-0 flex-1 flex-wrap justify-between gap-x-4 text-sm/[22px] font-medium">
                  <p>{formatDays(days)}:</p>
                  <p className="font-mono">{formatHours(hours)}</p>
                </div>
                <button
                  type="button"
                  aria-label={`Edit hours for ${formatDays(days)}`}
                  aria-expanded={open}
                  data-days={days.join(" ")}
                  onClick={() => setEditing(open ? null : days[0])}
                  className="grid size-8 shrink-0 place-items-center rounded-full hover:bg-brand-soft"
                >
                  <Icon name="edit" height={16} />
                </button>
              </div>
              {open && (
                <HoursEditor
                  ref={editorRef}
                  days={days}
                  hours={hours}
                  onSave={(checked, times) => save(days, checked, times)}
                  onCancel={() => close(days[0])}
                />
              )}
            </Fragment>
          );
        })}
      </div>
    </section>
  );
}
