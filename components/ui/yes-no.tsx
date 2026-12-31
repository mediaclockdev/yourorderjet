const sizes = {
  sm: { group: "rounded-2xl border-line/60", option: "px-4 py-1.5" },
  md: { group: "rounded-full border-line", option: "px-5 py-2" },
};

/** Put it in a fieldset whose legend asks the question. */
export function YesNo({
  name,
  value,
  onChange,
  required,
  size = "sm",
  labels = ["Yes", "No"],
}: {
  name: string;
  /** Leave undefined until it is answered. */
  value?: boolean;
  onChange: (value: boolean) => void;
  required?: boolean;
  size?: keyof typeof sizes;
  labels?: [string, string];
}) {
  return (
    <div
      className={`flex shrink-0 overflow-hidden border text-sm/5 font-medium text-muted outline-offset-2 outline-brand has-focus-visible:outline-2 ${sizes[size].group}`}
    >
      {[true, false].map((option) => (
        <label
          key={String(option)}
          className={`relative cursor-pointer not-first:border-l not-first:border-line/60 has-checked:bg-leaf has-checked:text-white ${sizes[size].option}`}
        >
          <input
            type="radio"
            name={name}
            required={required}
            value={option ? "yes" : "no"}
            checked={value === option}
            onChange={() => onChange(option)}
            className="sr-only"
          />
          {labels[option ? 0 : 1]}
        </label>
      ))}
    </div>
  );
}
