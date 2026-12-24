import { CheckMark } from "@/components/ui/check-mark";
import { FieldError } from "@/components/ui/field-error";

const options = ["Counter", "Curbside"];

export function HandoffOptions({
  selected,
  onChange,
  error,
}: {
  selected: string[];
  onChange: (selected: string[]) => void;
  error: string;
}) {
  return (
    <fieldset aria-describedby="handoff-error" className="min-w-0">
      <legend className="text-xs/4 font-medium tracking-[0.2px] text-muted">Handoff Options</legend>
      <div className="mt-1.5 grid grid-cols-2 gap-2.5">
        {options.map((option) => (
          <label
            key={option}
            className="group relative flex h-11 cursor-pointer items-center gap-1.5 rounded-full border border-line px-2.5 text-sm/[22px] font-medium outline-offset-2 outline-brand has-checked:bg-sand/40 has-focus-visible:outline-2"
          >
            <input
              type="checkbox"
              name="handoff"
              value={option}
              checked={selected.includes(option)}
              onChange={(event) =>
                onChange(event.target.checked ? [...selected, option] : selected.filter((o) => o !== option))
              }
              className="sr-only"
            />
            <CheckMark icon="check-brand" emptyClassName="m-0.5 size-4 border border-outline" />
            {option}
          </label>
        ))}
      </div>
      <FieldError id="handoff-error" className="text-xs/4 font-medium not-empty:mt-1.5">
        {error}
      </FieldError>
    </fieldset>
  );
}
