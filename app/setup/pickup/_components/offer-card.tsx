import { CheckMark } from "@/components/ui/check-mark";
import { Icon } from "@/components/ui/icon";

/** One answer in a radio group, drawn as a large card. */
export function OfferCard({
  name,
  value,
  checked,
  onSelect,
  icon,
  iconClassName,
  title,
  description,
}: {
  name: string;
  value: string;
  checked: boolean;
  onSelect: () => void;
  icon: string;
  iconClassName: string;
  title: string;
  description: string;
}) {
  const id = `${name}-${value}`;
  return (
    <label className="group relative cursor-pointer rounded-2xl border border-line/50 bg-white p-6 outline-offset-2 outline-brand has-checked:border-brand has-checked:inset-ring has-checked:inset-ring-brand has-focus-visible:outline-2 md:min-h-56">
      <input
        type="radio"
        name={name}
        value={value}
        checked={checked}
        onChange={onSelect}
        aria-labelledby={`${id}-title`}
        aria-describedby={`${id}-description`}
        className="sr-only"
      />
      <span className="flex items-start justify-between">
        <span className={`grid size-12 place-items-center rounded-full ${iconClassName}`}>
          <Icon name={icon} width={24} height={24} />
        </span>
        <CheckMark icon="check-brand" emptyClassName="size-6 border-2 border-line" />
      </span>
      <span id={`${id}-title`} className="mt-4 block font-display text-xl/7 font-bold">{title}</span>
      <span id={`${id}-description`} className="mt-1 block max-w-90 text-sm/[22px] text-muted">
        {description}
      </span>
    </label>
  );
}
