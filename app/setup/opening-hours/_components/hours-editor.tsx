import { type Ref, useState } from "react";
import { Button } from "@/components/ui/button";
import { CheckMark } from "@/components/ui/check-mark";
import { FieldError } from "@/components/ui/field-error";
import { dayNames, type Hours, usualHours } from "./hours";
import { TimeRange } from "./time-range";

export function HoursEditor({
  ref,
  days,
  hours,
  onSave,
  onCancel,
}: {
  ref: Ref<HTMLFormElement>;
  days: number[];
  hours: Hours | null;
  onSave: (days: number[], hours: Hours) => void;
  onCancel: () => void;
}) {
  const [checked, setChecked] = useState(days);
  const [times, setTimes] = useState(hours ?? usualHours);
  const [error, setError] = useState("");
  const closing = days.some((day) => !checked.includes(day));

  return (
    <form
      ref={ref}
      aria-label="Edit opening hours"
      onSubmit={(event) => {
        event.preventDefault();
        if (!checked.length) setError("Choose at least one day.");
        else if (times.open === times.close) setError("Closing time must differ from opening time.");
        else onSave(checked, times);
      }}
      onChange={() => setError("")}
      onKeyDown={(event) => event.key === "Escape" && onCancel()}
      className="rounded-3xl border border-line/80 bg-cream/50 p-5"
    >
      <div className="flex flex-wrap items-start justify-between gap-4">
        <fieldset className="grid min-w-0 grid-cols-[repeat(4,auto)] gap-x-6 gap-y-3.5 max-sm:grid-cols-[repeat(3,auto)]">
          <legend className="sr-only">Days</legend>
          {dayNames.map((name, day) => (
            <label
              key={name}
              className="group relative flex cursor-pointer items-center gap-2 rounded-sm text-sm/[22px] font-medium outline-offset-2 outline-brand has-focus-visible:outline-2"
            >
              <input
                type="checkbox"
                aria-label={name}
                checked={checked.includes(day)}
                onChange={(event) =>
                  setChecked(event.target.checked ? [...checked, day] : checked.filter((d) => d !== day))
                }
                className="sr-only"
              />
              <CheckMark small emptyClassName="size-4 border border-outline" />
              {name.slice(0, 3)}
            </label>
          ))}
        </fieldset>
        <TimeRange value={times} onChange={setTimes} />
      </div>
      <FieldError className="text-xs/4 font-medium not-empty:mt-3">{error}</FieldError>
      {closing && !error && (
        <p className="mt-3 text-xs/4 font-medium text-muted">Days you untick here will be marked closed.</p>
      )}
      <div className="mt-6.5 flex items-center gap-6">
        <Button type="submit" variant="success">
          Save
        </Button>
        <Button variant="link" onClick={onCancel}>
          Cancel
        </Button>
      </div>
    </form>
  );
}
