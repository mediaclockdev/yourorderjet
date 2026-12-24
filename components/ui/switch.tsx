/** An on/off setting: the label sits on the left, the switch on the right. */
export function Switch({
  label,
  checked,
  onChange,
  hideLabel = false,
}: {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  hideLabel?: boolean;
}) {
  return (
    <label className="relative flex cursor-pointer items-center justify-between gap-4 text-sm/[22px] font-medium">
      <span className={hideLabel ? "sr-only" : ""}>{label}</span>
      <input
        type="checkbox"
        role="switch"
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
        className="peer sr-only"
      />
      <span
        aria-hidden
        className="h-6 w-11 shrink-0 rounded-full border border-line bg-track p-0.5 outline-offset-2 outline-brand transition-colors peer-checked:border-leaf peer-checked:bg-leaf peer-checked:*:translate-x-5 peer-focus-visible:outline-2 motion-reduce:transition-none"
      >
        <span className="block size-[18px] rounded-full bg-white shadow-xs transition-transform motion-reduce:transition-none" />
      </span>
    </label>
  );
}
