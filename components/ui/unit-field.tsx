import { type ComponentProps, useId } from "react";

/** A whole number with its unit, on one row with the label. */
export function UnitField({
  label,
  unit,
  onChange,
  ...props
}: Omit<ComponentProps<"input">, "id" | "onChange"> & {
  label: string;
  unit: string;
  onChange: (value: string) => void;
}) {
  const id = useId();
  return (
    <div className="flex items-center justify-between gap-4">
      <label htmlFor={id} className="text-sm/[22px] font-medium">
        {label}
      </label>
      <div className="flex h-10 w-44 shrink-0 overflow-hidden rounded-2xl border border-line bg-white outline-offset-2 outline-brand has-focus-visible:outline-2 max-sm:w-32">
        <input
          id={id}
          type="number"
          inputMode="numeric"
          required
          aria-describedby={`${id}-unit`}
          onChange={(event) => onChange(event.target.value)}
          className="min-w-0 flex-1 appearance-none pl-3 font-mono text-sm/[22px] font-medium outline-none [-moz-appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none"
          {...props}
        />
        <span
          id={`${id}-unit`}
          className="grid min-w-16 place-items-center border-l border-line bg-sand px-3 text-xs/4 font-medium tracking-[0.2px] text-muted"
        >
          {unit}
        </span>
      </div>
    </div>
  );
}
