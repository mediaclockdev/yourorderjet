import { TextField } from "@/components/ui/text-field";
import type { Hours } from "./hours";

/** The browser's own clock button is hidden, as in the design; the times can be typed or stepped. */
const time = {
  type: "time",
  variant: "box",
  hideLabel: true,
  required: true,
  inputClassName: "mt-0! font-mono max-sm:px-2! [&::-webkit-calendar-picker-indicator]:hidden",
  className: "min-w-28 flex-1 sm:w-[123px] sm:flex-none",
} as const;

export function TimeRange({ value, onChange }: { value: Hours; onChange: (value: Hours) => void }) {
  return (
    <div className="flex items-center gap-2 max-sm:w-full max-sm:flex-wrap">
      <TextField
        {...time}
        label="Opens at"
        name="open"
        value={value.open}
        onChange={(event) => onChange({ ...value, open: event.target.value })}
      />
      <span aria-hidden>–</span>
      <TextField
        {...time}
        label="Closes at"
        name="close"
        value={value.close}
        onChange={(event) => onChange({ ...value, close: event.target.value })}
      />
    </div>
  );
}
