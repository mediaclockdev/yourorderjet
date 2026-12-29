import { type Ref, useState } from "react";
import { Button } from "@/components/ui/button";
import { FieldError } from "@/components/ui/field-error";
import { Icon } from "@/components/ui/icon";
import { SelectField } from "@/components/ui/select-field";
import { NOT_BLANK, TextField } from "@/components/ui/text-field";
import { YesNo } from "@/components/ui/yes-no";
import { formatPeriod } from "./hours";
import { type Draft, events, findClash, OTHER, serviceNames, type SpecialDay, toSpecialDay } from "./special-day";
import { TimeRange } from "./time-range";

export function SpecialDayForm({
  ref,
  draft,
  onChange,
  existing,
  onAdd,
  onCancel,
}: {
  ref: Ref<HTMLFormElement>;
  draft: Draft;
  onChange: (draft: Draft) => void;
  existing: SpecialDay[];
  onAdd: (day: SpecialDay) => void;
  onCancel: () => void;
}) {
  const [error, setError] = useState("");

  function update(changes: Partial<Draft>) {
    setError("");
    onChange({ ...draft, ...changes });
  }

  return (
    <form
      ref={ref}
      aria-label="Add special day"
      onSubmit={(event) => {
        event.preventDefault();
        const day = toSpecialDay(draft);
        const clash = findClash(day, existing);
        if (clash) {
          setError(
            `${clash.name} already covers ${formatPeriod(clash.start, clash.end)} for ${clash.service.toLowerCase()}. Delete it first or choose other dates.`,
          );
        } else if (day.hours && day.hours.open === day.hours.close) {
          setError("Closing time must differ from opening time.");
        } else onAdd(day);
      }}
      className="mt-4 rounded-3xl border border-line/80 bg-sand/40 p-4"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-4">
          <SelectField
            label="Holiday or event name"
            variant="box"
            name="event"
            required
            placeholder="Choose an event"
            options={events}
            value={draft.event}
            onChange={(event) => update({ event: event.target.value })}
          />
          {draft.event === OTHER && (
            <TextField
              label="Event name"
              variant="box"
              name="custom-name"
              required
              pattern={NOT_BLANK}
              title="Enter the event name"
              maxLength={40}
              autoComplete="off"
              value={draft.customName}
              onChange={(event) => update({ customName: event.target.value })}
            />
          )}
          <SelectField
            label="Affected services"
            variant="box"
            name="service"
            options={serviceNames}
            value={draft.service}
            onChange={(event) => update({ service: event.target.value })}
          />
        </div>

        <div className="space-y-4">
          <fieldset className="min-w-0">
            <legend className="text-xs/4 font-medium tracking-[0.2px]">Date or period</legend>
            <div className="mt-1.5 flex flex-wrap items-center gap-2 text-xs/4 font-medium">
              <TextField
                label="First day"
                hideLabel
                variant="box"
                type="date"
                name="start"
                required
                value={draft.start}
                onChange={({ target: { value } }) =>
                  update({ start: value, end: !draft.end || draft.end < value ? value : draft.end })
                }
                className="min-w-36 flex-1 sm:min-w-32"
                inputClassName="mt-0! px-2.5! font-mono sm:text-xs!"
              />
              to
              <TextField
                label="Last day"
                hideLabel
                variant="box"
                type="date"
                name="end"
                required
                min={draft.start}
                value={draft.end}
                onChange={(event) => update({ end: event.target.value })}
                className="min-w-36 flex-1 sm:min-w-32"
                inputClassName="mt-0! px-2.5! font-mono sm:text-xs!"
              />
            </div>
          </fieldset>
          <fieldset className="min-w-0">
            <legend className="text-xs/4 font-medium tracking-[0.2px]">Status</legend>
            <div className="mt-1.5 flex">
              <YesNo
                name="status"
                size="md"
                labels={["Opened", "Closed"]}
                value={draft.opened}
                onChange={(opened) => update({ opened })}
              />
            </div>
          </fieldset>
          {draft.opened && <TimeRange value={draft.hours} onChange={(hours) => update({ hours })} />}
        </div>
      </div>

      {draft.showNotes && (
        <TextField
          label="Notes"
          variant="box"
          name="notes"
          maxLength={120}
          autoComplete="off"
          autoFocus
          value={draft.notes}
          onChange={(event) => update({ notes: event.target.value })}
          className="mt-4"
        />
      )}
      <FieldError className="text-xs/4 font-medium not-empty:mt-4">{error}</FieldError>

      <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
        {!draft.showNotes && (
          <button
            type="button"
            onClick={() => update({ showNotes: true })}
            className="tap flex items-center gap-1.5 text-xs/4 font-medium tracking-[0.2px] text-brand hover:underline"
          >
            <Icon name="notes" height={16} />
            Add notes
          </button>
        )}
        <div className="ml-auto flex items-center gap-6 max-sm:gap-4">
          <Button variant="link" onClick={onCancel}>
            Cancel
          </Button>
          <Button type="submit" className="px-4 text-xs/5 font-medium">
            <Icon name="plus" height={16} />
            Add special day
          </Button>
        </div>
      </div>
    </form>
  );
}
