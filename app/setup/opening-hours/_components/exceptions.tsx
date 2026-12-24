import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import { Icon } from "@/components/ui/icon";
import { useStepState } from "../../use-step-state";
import { type Draft, emptyDraft, OTHER, sampleDays, sampleDraft, type SpecialDay } from "./special-day";
import { SpecialDayForm } from "./special-day-form";
import { SpecialDayItem } from "./special-day-item";

export function Exceptions() {
  const [days, setDays] = useStepState("hours.specialDays", sampleDays);
  // null while the form is closed
  const [draft, setDraft] = useStepState<Draft | null>("hours.draft", sampleDraft);
  const [removed, setRemoved] = useState<SpecialDay | null>(null);
  const [helpOpen, setHelpOpen] = useState(false);
  const form = useRef<HTMLFormElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const addButton = useRef<HTMLButtonElement>(null);

  function openForm(next: Draft) {
    flushSync(() => setDraft(next));
    form.current?.querySelector("select")?.focus();
  }

  function closeForm() {
    flushSync(() => setDraft(null));
    addButton.current?.focus();
  }

  function pauseServices() {
    const now = new Date();
    const today = [now.getFullYear(), now.getMonth() + 1, now.getDate()]
      .map((part) => String(part).padStart(2, "0"))
      .join("-");
    openForm({ ...emptyDraft, event: OTHER, customName: "Services paused", start: today, end: today });
  }

  const add = (day: SpecialDay) =>
    setDays([...days, day].sort((a, b) => a.start.localeCompare(b.start)));

  return (
    <section aria-labelledby="exceptions" className="mt-6 border-t border-line/50 pt-5">
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <div className="flex items-center gap-1">
          <h2 id="exceptions" ref={heading} tabIndex={-1} className="text-base/6 font-semibold">
            Exceptions
          </h2>
          <button
            type="button"
            aria-label="About exceptions"
            aria-expanded={helpOpen}
            aria-controls="exceptions-help"
            onClick={() => setHelpOpen(!helpOpen)}
            className="grid size-6 place-items-center rounded-full"
          >
            <Icon name="info" height={16} />
          </button>
        </div>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm/[22px] font-medium">
          <button
            ref={addButton}
            type="button"
            onClick={() => openForm(draft ?? emptyDraft)}
            className="flex items-center gap-1.5 text-brand hover:underline"
          >
            <Icon name="add-circle" height={16} />
            Add special day / holiday
          </button>
          <span aria-hidden className="h-4 w-px bg-line max-sm:hidden" />
          <button
            type="button"
            onClick={pauseServices}
            className="flex items-center gap-1.5 text-muted hover:underline"
          >
            <Icon name="pause" height={16} />
            Pause services
          </button>
        </div>
      </div>
      <p id="exceptions-help" hidden={!helpOpen} className="mt-2 text-sm/[22px] text-muted">
        Exceptions replace your usual opening hours on the dates you choose.
      </p>

      {draft && (
        <SpecialDayForm
          ref={form}
          draft={draft}
          onChange={setDraft}
          existing={days}
          onAdd={(day) => {
            add(day);
            setRemoved(null);
            closeForm();
          }}
          onCancel={closeForm}
        />
      )}

      <p role="status" className="flex items-center gap-2 text-sm/[22px] font-medium text-muted not-empty:mt-4">
        {removed && (
          <>
            {removed.name} deleted.
            <button
              type="button"
              onClick={() => {
                add(removed);
                setRemoved(null);
                heading.current?.focus();
              }}
              className="text-brand underline underline-offset-2"
            >
              Undo
            </button>
          </>
        )}
      </p>
      {days.length > 0 && (
        <ul className="mt-4 space-y-3">
          {days.map((day) => (
            <SpecialDayItem
              key={`${day.name} ${day.start} ${day.service}`}
              day={day}
              onDelete={() => {
                setDays(days.filter((other) => other !== day));
                setRemoved(day);
                // The delete button is about to disappear; keep keyboard focus nearby.
                heading.current?.focus();
              }}
            />
          ))}
        </ul>
      )}
    </section>
  );
}
