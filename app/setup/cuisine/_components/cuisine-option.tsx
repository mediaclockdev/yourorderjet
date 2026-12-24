import { CheckMark } from "@/components/ui/check-mark";
import { CuisinePhoto } from "./cuisine-photo";

export function CuisineOption({
  name,
  checked,
  onChange,
}: {
  name: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}) {
  return (
    <label className="group relative flex cursor-pointer flex-col overflow-hidden rounded-3xl border border-line/60 outline-offset-2 outline-brand has-checked:border-leaf has-focus-visible:outline-2">
      <input
        type="checkbox"
        className="sr-only"
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
      />
      <CuisinePhoto name={name} className="aspect-[2/1]" />
      <span className="flex flex-1 items-center gap-2.5 px-3.5 py-3">
        <CheckMark className="-my-1" />
        <span className="min-w-0 text-sm/[22px] font-medium wrap-break-word">{name}</span>
      </span>
    </label>
  );
}
