import { CheckMark } from "@/components/ui/check-mark";

export function ChoicePills({
  label,
  name,
  options,
  value,
  onChange,
}: {
  label: string;
  name: string;
  options: string[];
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <fieldset className="flex min-w-0 flex-wrap items-center justify-between gap-x-4 gap-y-2">
      {/* Floating stops the browser treating the legend specially, so it lays out as a flex item. */}
      <legend className="float-left text-sm/[22px] font-medium">{label}</legend>
      <div className="flex min-h-[38px] flex-wrap items-center gap-2">
        {options.map((option) => (
          <label
            key={option}
            className="group relative flex cursor-pointer items-center gap-1.5 rounded-full border border-line bg-white px-3 py-1.5 text-xs/4 font-medium tracking-[0.2px] text-muted outline-offset-2 outline-brand has-checked:border-leaf has-checked:bg-leaf-soft has-checked:py-2.5 has-checked:text-leaf-ink has-focus-visible:outline-2"
          >
            <input
              type="radio"
              name={name}
              value={option}
              checked={value === option}
              onChange={() => onChange(option)}
              className="sr-only"
            />
            <CheckMark small icon="check-dark" className="-my-1.5" emptyClassName="size-4 border border-line" />
            {option}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
